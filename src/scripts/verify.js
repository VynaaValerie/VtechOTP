import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import app from '../app.js';
import { LOCALES, PAGE_SLUGS, ID_CANONICAL_SLUGS, SITE } from '../config/site.js';
import { buildLocalePath } from '../i18n/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUBLIC_DIR = path.resolve(__dirname, '../../public');

const EMOJI_REGEX = /\p{Extended_Pictographic}/u;
const FORBIDDEN_LEAKS = ['smscode', 'simuru', 'pingotp', 'zakzz', 'mongodb+srv://', 'ghp_', 'anti-slop'];

async function run() {
  const server = app.listen(0);
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;
  const errors = [];
  let checkedRoutes = 0;

  async function fetchText(urlPath, opts = {}) {
    const res = await fetch(`${base}${urlPath}`, { redirect: 'manual', ...opts });
    const body = await res.text();
    return { status: res.status, headers: res.headers, body };
  }

  try {
    // 1. Verify all canonical HTML routes (6 locales x 10 slugs = 60 routes)
    const htmlRoutes = [];
    for (const loc of LOCALES) {
      for (const slug of PAGE_SLUGS) {
        htmlRoutes.push(buildLocalePath(loc.code, slug));
      }
    }

    const assetPaths = new Set();

    for (const route of htmlRoutes) {
      const { status, body } = await fetchText(route);
      checkedRoutes++;
      if (status !== 200) {
        errors.push(`Route ${route} returned HTTP ${status}`);
        continue;
      }

      if (EMOJI_REGEX.test(body)) {
        errors.push(`Emoji detected in rendered HTML on ${route}`);
      }

      const lower = body.toLowerCase();
      for (const leak of FORBIDDEN_LEAKS) {
        if (lower.includes(leak)) {
          errors.push(`Forbidden string "${leak}" leaked on ${route}`);
        }
      }

      if (route === '/ar' || route.startsWith('/ar/')) {
        if (!body.includes('<html lang="ar" dir="rtl">')) {
          errors.push(`Missing dir="rtl" on Arabic route ${route}`);
        }
      }

      const ldMatch = body.match(/<script id="vtechotp-jsonld" type="application\/ld\+json">([\s\S]*?)<\/script>/);
      if (!ldMatch) {
        errors.push(`Missing JSON-LD script on ${route}`);
      } else {
        try {
          const parsed = JSON.parse(ldMatch[1]);
          const types = (parsed['@graph'] || []).map((n) => n['@type']);
          for (const reqType of ['Organization', 'WebSite', 'MobileApplication', 'WebApplication', 'WebPage', 'BreadcrumbList']) {
            if (!types.includes(reqType)) {
              errors.push(`JSON-LD missing ${reqType} on ${route}`);
            }
          }
          if (!ldMatch[1].includes(SITE.playStorePackage)) {
            errors.push(`JSON-LD missing Play Store package ID on ${route}`);
          }
        } catch (err) {
          errors.push(`Invalid JSON-LD on ${route}: ${err.message}`);
        }
      }

      for (const loc of LOCALES) {
        if (!body.includes(`hreflang="${loc.hreflang}"`)) {
          errors.push(`Missing hreflang="${loc.hreflang}" on ${route}`);
        }
      }
      if (!body.includes('hreflang="x-default"')) {
        errors.push(`Missing hreflang="x-default" on ${route}`);
      }

      const srcMatches = body.matchAll(/(?:src|href)="(\/(?:assets|css|js)\/[^"?#]+)/g);
      for (const m of srcMatches) {
        assetPaths.add(m[1]);
      }
    }

    // 2. Verify Google Play Data Safety mandatory URLs return direct HTTP 200 with required compliance tokens
    const playComplianceRoutes = [
      {
        path: '/kebijakan-privasi',
        tokens: [SITE.brandName, SITE.playStorePackage, SITE.developerName, SITE.supportEmail, 'Hapus Akun', 'Retensi']
      },
      {
        path: '/pusat-bantuan',
        tokens: [SITE.brandName, SITE.playStorePackage, SITE.developerName, SITE.supportEmail, 'Hapus Sebagian Data', 'Hapus Akun']
      },
      {
        path: '/hapus-akun',
        tokens: [SITE.brandName, SITE.playStorePackage, SITE.developerName, SITE.supportEmail, 'Hapus Akun']
      },
      {
        path: '/delete-account',
        tokens: [SITE.brandName, SITE.playStorePackage, SITE.developerName, SITE.supportEmail, 'Delete Account']
      }
    ];

    for (const check of playComplianceRoutes) {
      const { status, body } = await fetchText(check.path);
      if (status !== 200) {
        errors.push(`Google Play compliance route ${check.path} returned HTTP ${status} (expected 200)`);
        continue;
      }
      for (const token of check.tokens) {
        if (!body.includes(token)) {
          errors.push(`Compliance route ${check.path} missing required token "${token}"`);
        }
      }
    }

    // 3. Verify 301 canonical redirects (zero duplicate canonical conflicts)
    const expectedRedirects = [
      ['/en', '/'],
      ['/en/api', '/api'],
      ['/en/help', '/help'],
      ['/privacy-policy', '/privacy'],
      ['/terms-of-service', '/terms'],
      ['/help-center', '/help'],
      ['/support', '/help'],
      ['/account-deletion', '/delete-account'],
      ['/data-deletion', '/delete-account'],
      ...Object.entries(ID_CANONICAL_SLUGS).map(([slug, target]) => [`/id/${slug}`, target])
    ];

    for (const [fromPath, expectedTo] of expectedRedirects) {
      const redir = await fetchText(fromPath);
      if (redir.status !== 301 || redir.headers.get('location') !== expectedTo) {
        errors.push(`Expected 301 ${fromPath} -> ${expectedTo}, got ${redir.status} -> ${redir.headers.get('location')}`);
      }
    }

    // 4. Verify all referenced static assets exist & return 200
    for (const asset of assetPaths) {
      const diskPath = path.join(PUBLIC_DIR, asset);
      if (!fs.existsSync(diskPath)) {
        errors.push(`Missing static asset on disk: ${asset}`);
      }
      const res = await fetch(`${base}${asset}`);
      if (res.status !== 200) {
        errors.push(`Static asset ${asset} returned HTTP ${res.status}`);
      }
    }

    // 5. Verify SEO / AIO / Play Store technical endpoints
    const techEndpoints = [
      { path: '/robots.txt', mustContain: ['OAI-SearchBot', 'PerplexityBot', 'ClaudeBot', 'Sitemap:', 'llms.txt'] },
      {
        path: '/sitemap.xml',
        mustContain: ['<urlset', 'xhtml:link', 'hreflang="ar"', 'hreflang="x-default"', '/kebijakan-privasi', '/pusat-bantuan', '/hapus-akun']
      },
      { path: '/llms.txt', mustContain: ['VTechOTP', SITE.playStorePackage, 'VTech Holdings Ltd.', '/kebijakan-privasi', '/pusat-bantuan'] },
      { path: '/llms-full.txt', mustContain: ['VTechOTP', SITE.apiBaseUrl, 'HMAC-SHA256', 'stockBalance', SITE.developerName] },
      { path: '/.well-known/assetlinks.json', mustContain: ['['] },
      { path: '/manifest.webmanifest', mustContain: [SITE.playStorePackage, 'VTechOTP'] },
      { path: '/healthz', mustContain: ['"ok":true'] }
    ];

    for (const ep of techEndpoints) {
      const { status, body } = await fetchText(ep.path);
      if (status !== 200) {
        errors.push(`Endpoint ${ep.path} returned HTTP ${status}`);
        continue;
      }
      if (EMOJI_REGEX.test(body)) {
        errors.push(`Emoji detected in ${ep.path}`);
      }
      for (const token of ep.mustContain) {
        if (!body.includes(token)) {
          errors.push(`Endpoint ${ep.path} missing expected token "${token}"`);
        }
      }
    }

    // 6. Verify 404 returns 404 + noindex + no homepage canonical/JSON-LD
    const res404 = await fetchText('/nonexistent-route-xyz');
    if (res404.status !== 404) {
      errors.push(`Expected 404 for unknown route, got ${res404.status}`);
    }
    if (!res404.body.includes('noindex, nofollow') || res404.body.includes('vtechotp-jsonld')) {
      errors.push('404 page must emit noindex and omit homepage JSON-LD');
    }

    if (errors.length > 0) {
      console.error('VERIFICATION FAILED:\n' + errors.map((e) => ` - ${e}`).join('\n'));
      process.exitCode = 1;
    } else {
      console.log(
        `ALL CHECKS PASSED: ${checkedRoutes} canonical HTML routes, ${playComplianceRoutes.length} Google Play Data Safety compliance checks, ${expectedRedirects.length} 301 canonical redirects, ${assetPaths.size} static assets, 7 SEO/AIO endpoints, 404 noindex, 0 emojis, 0 leaks, valid JSON-LD & RTL.`
      );
    }
  } finally {
    server.close();
  }
}

run();
