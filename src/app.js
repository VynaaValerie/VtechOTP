import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import compression from 'compression';
import { getOrigin, LOCALE_MAP, PAGE_SLUGS, ID_CANONICAL_SLUGS } from './config/site.js';
import { getLocale, getDictionary, detectPreferredLocale } from './i18n/index.js';
import { renderLayout } from './ui/layout.js';
import { renderHomeSections } from './ui/sections.js';
import {
  renderApiPage,
  renderResellerPage,
  renderPrivacyPage,
  renderTermsPage,
  renderHelpPage,
  renderDeleteAccountPage,
  renderSecurityPage,
  renderAboutPage,
  renderContactPage
} from './ui/pages.js';
import { buildLlmsTxt, buildLlmsFullTxt } from './seo/llms.js';
import {
  buildRobotsTxt,
  buildSitemapXml,
  buildAssetLinksJson,
  buildManifestJson
} from './seo/sitemap.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUBLIC_DIR = path.resolve(__dirname, '../public');

const SUBPAGE_SLUGS = PAGE_SLUGS.filter(Boolean);

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use(compression());

// Static files (local dev & fallback if not served directly by Vercel CDN)
app.use(
  express.static(PUBLIC_DIR, {
    maxAge: '30d',
    etag: true
  })
);

function setHtmlCache(res, origin) {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400');
  res.setHeader('Vary', 'Accept-Encoding');
  if (origin) {
    res.setHeader('Link', `<${origin}/llms.txt>; rel="alternate"; type="text/plain", <${origin}/sitemap.xml>; rel="sitemap"; type="application/xml"`);
  }
}

function sendPage(req, res, localeCode, slug = '') {
  const origin = getOrigin(req);
  const locale = getLocale(localeCode);
  const dict = getDictionary(locale.code);

  let contentHtml;
  switch (slug) {
    case 'api':
      contentHtml = renderApiPage({ locale, dict });
      break;
    case 'reseller':
      contentHtml = renderResellerPage({ locale, dict });
      break;
    case 'help':
      contentHtml = renderHelpPage({ locale, dict });
      break;
    case 'delete-account':
      contentHtml = renderDeleteAccountPage({ locale, dict });
      break;
    case 'security':
      contentHtml = renderSecurityPage({ locale, dict });
      break;
    case 'about':
      contentHtml = renderAboutPage({ locale, dict });
      break;
    case 'contact':
      contentHtml = renderContactPage({ locale, dict });
      break;
    case 'privacy':
      contentHtml = renderPrivacyPage({ locale, dict });
      break;
    case 'terms':
      contentHtml = renderTermsPage({ locale, dict });
      break;
    default:
      contentHtml = renderHomeSections({ locale, dict });
  }

  setHtmlCache(res, origin);
  res.status(200).send(renderLayout({ origin, locale, dict, slug, contentHtml }));
}

// ─── SEO, AIO/GEO & Play Store Technical Endpoints ───
app.get('/robots.txt', (req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400');
  res.send(buildRobotsTxt(getOrigin(req)));
});

app.get('/sitemap.xml', (req, res) => {
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400');
  res.send(buildSitemapXml(getOrigin(req)));
});

app.get('/llms.txt', (req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400');
  res.send(buildLlmsTxt(getOrigin(req)));
});

app.get('/llms-full.txt', (req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400');
  res.send(buildLlmsFullTxt(getOrigin(req)));
});

app.get('/.well-known/assetlinks.json', (_req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400');
  res.send(buildAssetLinksJson());
});

app.get('/manifest.webmanifest', (_req, res) => {
  res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400');
  res.send(buildManifestJson());
});

app.get('/healthz', (_req, res) => {
  res.json({ ok: true, service: 'vtechotp-landing', locales: Object.keys(LOCALE_MAP), pages: PAGE_SLUGS.length });
});

// ─── Root Route: Canonical English (zero-redirect crawlability) ───
app.get('/', (req, res) => {
  sendPage(req, res, 'en', '');
});

// ─── Direct HTTP 200 Native Indonesian Canonical Routes (Google Play Data Safety URLs) ───
for (const [slug, idPath] of Object.entries(ID_CANONICAL_SLUGS)) {
  app.get(idPath, (req, res) => sendPage(req, res, 'id', slug));
}

// Redirect legacy /id/:slug paths that have native top-level Indonesian canonicals
for (const [slug, idPath] of Object.entries(ID_CANONICAL_SLUGS)) {
  app.get(`/id/${slug}`, (_req, res) => res.redirect(301, idPath));
}

// Redirect /en and /en/:slug permanently to canonical English root paths
app.get('/en', (_req, res) => res.redirect(301, '/'));
app.get('/en/:slug', (req, res, next) => {
  const slug = String(req.params.slug || '').toLowerCase();
  if (!SUBPAGE_SLUGS.includes(slug)) return next();
  return res.redirect(301, `/${slug}`);
});

// Helpful permanent aliases for common policy/support URL conventions
const PERMANENT_ALIASES = {
  '/privacy-policy': '/privacy',
  '/terms-of-service': '/terms',
  '/help-center': '/help',
  '/support': '/help',
  '/account-deletion': '/delete-account',
  '/data-deletion': '/delete-account',
  '/hapus-data': '/hapus-akun',
  '/bantuan': '/pusat-bantuan',
  '/privasi': '/kebijakan-privasi'
};
for (const [fromPath, toPath] of Object.entries(PERMANENT_ALIASES)) {
  app.get(fromPath, (_req, res) => res.redirect(301, toPath));
}

// Optional auto-language redirect helper (/auto)
app.get('/auto', (req, res) => {
  const pref = detectPreferredLocale(req.headers['accept-language']);
  res.redirect(302, pref === 'en' ? '/' : `/${pref}`);
});

// Canonical English subpage routes
for (const slug of SUBPAGE_SLUGS) {
  app.get(`/${slug}`, (req, res) => sendPage(req, res, 'en', slug));
}

// ─── Localized Routes: /:lang and /:lang/:slug (non-English) ───
app.get('/:lang', (req, res, next) => {
  const lang = String(req.params.lang || '').toLowerCase();
  if (!LOCALE_MAP[lang] || lang === 'en') return next();
  return sendPage(req, res, lang, '');
});

app.get('/:lang/:slug', (req, res, next) => {
  const lang = String(req.params.lang || '').toLowerCase();
  const slug = String(req.params.slug || '').toLowerCase();
  if (!LOCALE_MAP[lang] || lang === 'en') return next();
  if (!SUBPAGE_SLUGS.includes(slug)) return next();
  return sendPage(req, res, lang, slug);
});

// ─── Clean 404 Fallback (noindex, no homepage canonical/JSON-LD) ───
app.use((req, res) => {
  const origin = getOrigin(req);
  const locale = getLocale('en');
  const dict = getDictionary('en');
  const contentHtml = `<section class="subpage-hero">
    <div class="container">
      <p class="eyebrow-text">404</p>
      <h1 class="subpage-title">Page not found</h1>
      <p class="subpage-desc">The requested URL does not exist on this VTechOTP portal. Use the shortcuts below to return home or visit the Help Center.</p>
      <div class="hero-actions mt-6">
        <a href="/" class="btn btn-primary">Return to Homepage</a>
        <a href="/help" class="btn btn-secondary">Open Help Center</a>
        <a href="/pusat-bantuan" class="btn btn-secondary">Pusat Bantuan (ID)</a>
      </div>
    </div>
  </section>`;
  res.status(404);
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.send(renderLayout({ origin, locale, dict, slug: '', contentHtml, isNotFound: true }));
});

export default app;
