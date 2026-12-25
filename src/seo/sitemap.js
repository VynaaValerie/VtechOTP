import { SITE, LOCALES, PAGE_SLUGS } from '../config/site.js';
import { buildLocalePath } from '../i18n/index.js';

export function buildRobotsTxt(origin) {
  return `# VTechOTP Global Landing Page — Robots & AI Crawler Policy
# Full indexing enabled for Search Engines and AI Answer Engines (SEO + AIO / GEO)

User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Googlebot-Image
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: GPTBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: ${origin}/sitemap.xml
# AI Engine Index: ${origin}/llms.txt
# Complete AI Knowledge Base: ${origin}/llms-full.txt
`;
}

export function buildSitemapXml(origin) {
  const urls = [];

  for (const slug of PAGE_SLUGS) {
    let priority = '0.7';
    if (slug === '') priority = '1.0';
    else if (slug === 'api' || slug === 'reseller') priority = '0.9';
    else if (slug === 'help' || slug === 'security' || slug === 'about') priority = '0.8';
    const changefreq = slug === '' ? 'weekly' : 'monthly';

    for (const loc of LOCALES) {
      const locUrl = `${origin}${buildLocalePath(loc.code, slug)}`;
      const altLinks = LOCALES.map(
        (alt) => `    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${origin}${buildLocalePath(alt.code, slug)}" />`
      );
      altLinks.push(
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}${buildLocalePath('en', slug)}" />`
      );

      urls.push(`  <url>
    <loc>${locUrl}</loc>
    <lastmod>${SITE.lastUpdated}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
${altLinks.join('\n')}
  </url>`);
    }
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
}

export function buildAssetLinksJson() {
  if (!SITE.playAppSigningSha256) {
    return JSON.stringify([], null, 2);
  }
  return JSON.stringify(
    [
      {
        relation: ['delegate_permission/common.handle_all_urls'],
        target: {
          namespace: 'android_app',
          package_name: SITE.playStorePackage,
          sha256_cert_fingerprints: [SITE.playAppSigningSha256]
        }
      }
    ],
    null,
    2
  );
}

export function buildManifestJson() {
  return JSON.stringify(
    {
      name: SITE.fullName,
      short_name: SITE.brandName,
      description: 'Global Virtual Phone Numbers, Instant SMS OTP Verification, Developer REST API v1, and White-Label Reseller Platform.',
      start_url: '/',
      display: 'browser',
      background_color: '#050b1a',
      theme_color: SITE.themeColor,
      icons: [
        { src: '/assets/brand/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/assets/brand/icon-512.png', sizes: '512x512', type: 'image/png' }
      ],
      related_applications: [
        {
          platform: 'play',
          url: SITE.playStoreUrl,
          id: SITE.playStorePackage
        }
      ]
    },
    null,
    2
  );
}
