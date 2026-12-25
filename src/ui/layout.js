import { SITE, LOCALES } from '../config/site.js';
import { buildLocalePath, buildAlternates } from '../i18n/index.js';
import { buildJsonLd } from '../seo/jsonld.js';
import { ICONS } from './icons.js';

export function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderLayout({ origin, locale, dict, slug = '', contentHtml, isNotFound = false }) {
  const metaObj = isNotFound
    ? { title: `404 — ${SITE.brandName}`, description: 'Page not found.' }
    : (dict.meta[slug || 'home'] || dict.meta.home);
  const canonicalUrl = `${origin}${buildLocalePath(locale.code, slug)}`;
  const alternates = isNotFound ? [] : buildAlternates(origin, slug);
  const ogImage = `${origin}${SITE.ogImagePath}`;
  const jsonLd = isNotFound ? '' : buildJsonLd({ origin, locale, dict, slug });
  const isRtl = locale.dir === 'rtl';

  const fontUrl = isRtl
    ? 'https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800&family=JetBrains+Mono:wght@500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap'
    : 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap';

  const homeHref = buildLocalePath(locale.code, '');
  const apiHref = buildLocalePath(locale.code, 'api');
  const resellerHref = buildLocalePath(locale.code, 'reseller');
  const helpHref = buildLocalePath(locale.code, 'help');
  const deleteAccountHref = buildLocalePath(locale.code, 'delete-account');
  const securityHref = buildLocalePath(locale.code, 'security');
  const aboutHref = buildLocalePath(locale.code, 'about');
  const contactHref = buildLocalePath(locale.code, 'contact');
  const privacyHref = buildLocalePath(locale.code, 'privacy');
  const termsHref = buildLocalePath(locale.code, 'terms');

  const navItems = [
    { href: slug ? `${homeHref}#platform` : '#platform', label: dict.nav.features, active: false },
    { href: apiHref, label: dict.nav.api, active: slug === 'api' },
    { href: resellerHref, label: dict.nav.reseller, active: slug === 'reseller' },
    { href: securityHref, label: dict.nav.security || 'Security', active: slug === 'security' },
    { href: helpHref, label: dict.nav.help || 'Help', active: slug === 'help' || slug === 'delete-account' }
  ];

  const langMenuItems = LOCALES.map((l) => {
    const href = buildLocalePath(l.code, slug);
    const active = l.code === locale.code;
    return `<a href="${href}" class="lang-option${active ? ' is-active' : ''}" hreflang="${l.hreflang}" lang="${l.code}">
      <span class="lang-code">${l.label}</span>
      <span class="lang-name">${escapeHtml(l.nativeName)}</span>
      ${active ? `<span class="lang-check">${ICONS.check}</span>` : ''}
    </a>`;
  }).join('');

  return `<!DOCTYPE html>
<html lang="${locale.code}" dir="${locale.dir}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(metaObj.title)}</title>
  <meta name="description" content="${escapeHtml(metaObj.description)}">
  ${metaObj.keywords ? `<meta name="keywords" content="${escapeHtml(metaObj.keywords)}">` : ''}
  <meta name="robots" content="${isNotFound ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'}">
  ${isNotFound ? '' : '<meta name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">'}
  <meta name="author" content="${SITE.developerName}">
  <meta name="publisher" content="${SITE.brandName}">
  <meta name="copyright" content="${SITE.brandName}">
  <meta name="application-name" content="${SITE.brandName}">
  <meta name="apple-mobile-web-app-title" content="${SITE.brandName}">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
  <meta name="google-play-app" content="app-id=${SITE.playStorePackage}">
  <meta name="rating" content="general">
  <meta name="distribution" content="global">
  <meta name="coverage" content="Worldwide">
  <meta name="revisit-after" content="3 days">
  <meta name="theme-color" content="#060d1f">
  <meta name="color-scheme" content="dark">
  <meta name="format-detection" content="telephone=no">
  ${process.env.GOOGLE_SITE_VERIFICATION ? `<meta name="google-site-verification" content="${escapeHtml(process.env.GOOGLE_SITE_VERIFICATION)}">` : ''}
  ${process.env.BING_SITE_VERIFICATION ? `<meta name="msvalidate.01" content="${escapeHtml(process.env.BING_SITE_VERIFICATION)}">` : ''}
  ${process.env.YANDEX_VERIFICATION ? `<meta name="yandex-verification" content="${escapeHtml(process.env.YANDEX_VERIFICATION)}">` : ''}

  ${isNotFound ? '' : `<link rel="canonical" href="${escapeHtml(canonicalUrl)}">`}
  ${alternates.map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${escapeHtml(a.href)}">`).join('\n  ')}
  <link rel="alternate" href="android-app://${SITE.playStorePackage}/https/vtechotp.web.id/">
  <link rel="alternate" type="text/plain" title="VTechOTP AI Documentation (llms.txt)" href="${escapeHtml(origin)}/llms.txt">
  <link rel="sitemap" type="application/xml" title="Sitemap" href="${escapeHtml(origin)}/sitemap.xml">

  <link rel="preload" as="image" href="/assets/bg/hero-mobile.jpg" media="(max-width: 767px)" fetchpriority="high">
  <link rel="preload" as="image" href="/assets/bg/hero-desktop.jpg" media="(min-width: 768px)" fetchpriority="high">
  ${!slug && !isNotFound ? '<link rel="preload" as="image" href="/assets/app/vtechotp-android-order.png" fetchpriority="high">' : ''}

  <link rel="icon" type="image/png" sizes="16x16" href="/assets/brand/favicon-16.png">
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/brand/favicon-32.png">
  <link rel="icon" type="image/png" sizes="192x192" href="/assets/brand/icon-192.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/brand/apple-touch-icon.png">
  <link rel="manifest" href="/manifest.webmanifest">
  <link rel="image_src" href="${escapeHtml(ogImage)}">
  <meta name="thumbnail" content="${escapeHtml(ogImage)}">

  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${SITE.brandName}">
  <meta property="og:locale" content="${locale.ogLocale}">
  ${LOCALES.filter((l) => l.code !== locale.code)
    .map((l) => `<meta property="og:locale:alternate" content="${l.ogLocale}">`)
    .join('\n  ')}
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta property="og:title" content="${escapeHtml(metaObj.title)}">
  <meta property="og:description" content="${escapeHtml(metaObj.description)}">
  <meta property="og:image" content="${escapeHtml(ogImage)}">
  <meta property="og:image:secure_url" content="${escapeHtml(ogImage)}">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1344">
  <meta property="og:image:height" content="756">
  <meta property="og:image:alt" content="${escapeHtml(metaObj.title)}">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:url" content="${escapeHtml(canonicalUrl)}">
  <meta name="twitter:title" content="${escapeHtml(metaObj.title)}">
  <meta name="twitter:description" content="${escapeHtml(metaObj.description)}">
  <meta name="twitter:image" content="${escapeHtml(ogImage)}">
  <meta name="twitter:image:alt" content="${escapeHtml(metaObj.title)}">
  <meta name="twitter:app:name:googleplay" content="${SITE.brandName}">
  <meta name="twitter:app:id:googleplay" content="${SITE.playStorePackage}">
  <meta name="twitter:app:url:googleplay" content="${SITE.playStoreUrl}">

  <meta property="al:android:package" content="${SITE.playStorePackage}">
  <meta property="al:android:app_name" content="${SITE.brandName}">
  <meta property="al:android:url" content="${SITE.webAppUrl}/">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="${fontUrl}" rel="stylesheet">
  <link rel="stylesheet" href="/css/main.css?v=6">

  ${jsonLd ? `<script id="vtechotp-jsonld" type="application/ld+json">${jsonLd}</script>` : ''}
</head>
<body>
  <div class="page-scenic-bg" aria-hidden="true"></div>
  <div class="page-scenic-scrim" aria-hidden="true"></div>
  <a href="#main-content" class="skip-link">${escapeHtml(dict.nav.skipToContent)}</a>

  <header class="site-header">
    <div class="container">
      <nav class="nav-pill" aria-label="Primary Navigation">
        <a href="${homeHref}" class="brand-mark" aria-label="${SITE.brandName}">
          <img src="/assets/brand/logo.png" alt="${SITE.brandName}" width="32" height="32" class="brand-logo">
          <span class="brand-name">${SITE.brandName}</span>
        </a>

        <div class="nav-links">
          ${navItems
            .map(
              (item) =>
                `<a href="${item.href}" class="nav-link${item.active ? ' is-active' : ''}">${escapeHtml(item.label)}</a>`
            )
            .join('')}
        </div>

        <div class="nav-actions">
          <div class="lang-switcher" data-lang-switcher>
            <button type="button" class="lang-trigger" aria-expanded="false" aria-label="Language">
              ${ICONS.globe}
              <span>${locale.label}</span>
              ${ICONS.chevronDown}
            </button>
            <div class="lang-dropdown">
              ${langMenuItems}
            </div>
          </div>

          <a href="${SITE.webAppUrl}" target="_blank" rel="noopener noreferrer" class="nav-text-btn">${escapeHtml(dict.nav.login)}</a>
          <a href="${SITE.playStoreUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
            ${ICONS.playStore}
            <span>${escapeHtml(dict.nav.cta)}</span>
          </a>
        </div>

        <div class="nav-mobile-controls">
          <div class="lang-switcher" data-lang-switcher>
            <button type="button" class="lang-trigger" aria-expanded="false" aria-label="Language">
              ${ICONS.globe}
              <span>${locale.label}</span>
            </button>
            <div class="lang-dropdown">
              ${langMenuItems}
            </div>
          </div>
          <button type="button" class="mobile-menu-btn" data-mobile-toggle aria-expanded="false" aria-controls="mobile-drawer" aria-label="Toggle Menu">
            <span class="icon-open">${ICONS.menu}</span>
            <span class="icon-close">${ICONS.close}</span>
          </button>
        </div>
      </nav>
    </div>

    <div id="mobile-drawer" class="mobile-drawer" hidden>
      <div class="container">
        <div class="mobile-drawer-panel">
          <div class="mobile-nav-list">
            ${navItems
              .map(
                (item) =>
                  `<a href="${item.href}" class="mobile-nav-link${item.active ? ' is-active' : ''}">${escapeHtml(item.label)}</a>`
              )
              .join('')}
          </div>
          <div class="mobile-cta-stack">
            <a href="${SITE.webAppUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-full">${escapeHtml(dict.nav.login)}</a>
            <a href="${SITE.playStoreUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-full">
              ${ICONS.playStore}
              <span>${escapeHtml(dict.nav.cta)}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </header>

  <main id="main-content" class="site-main">
    ${contentHtml}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand-col">
          <a href="${homeHref}" class="brand-mark brand-mark-dark">
            <img src="/assets/brand/logo.png" alt="${SITE.brandName}" width="32" height="32" class="brand-logo" loading="lazy">
            <span class="brand-name">${SITE.brandName}</span>
          </a>
          <p class="footer-tagline">${escapeHtml(dict.footer.tagline)}</p>
          <p class="footer-disambig">${escapeHtml(dict.footer.disambiguation)}</p>
          <div class="footer-lang-pills" aria-label="Languages">
            ${LOCALES.map(
              (l) =>
                `<a href="${buildLocalePath(l.code, slug)}" class="footer-lang-pill${l.code === locale.code ? ' is-active' : ''}" hreflang="${l.hreflang}" lang="${l.code}">${l.label}</a>`
            ).join('')}
          </div>
        </div>

        <div class="footer-col">
          <h3 class="footer-heading">${escapeHtml(dict.footer.colProduct)}</h3>
          <ul class="footer-links">
            <li><a href="${SITE.webAppUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict.footer.links.webApp)}</a></li>
            <li><a href="${SITE.playStoreUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict.footer.links.playStore)}</a></li>
            <li><a href="${SITE.telegramBotUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict.footer.links.telegramBot)}</a></li>
            <li><a href="${aboutHref}">${escapeHtml(dict.footer.links.aboutPage)}</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3 class="footer-heading">${escapeHtml(dict.footer.colDevelopers)}</h3>
          <ul class="footer-links">
            <li><a href="${apiHref}">${escapeHtml(dict.footer.links.apiPage)}</a></li>
            <li><a href="${SITE.apiDocsUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict.footer.links.apiDocs)}</a></li>
            <li><a href="${resellerHref}">${escapeHtml(dict.footer.links.resellerPage)}</a></li>
            <li><a href="/llms.txt">${escapeHtml(dict.footer.links.llmsTxt)}</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3 class="footer-heading">${escapeHtml(dict.footer.colEcosystem)}</h3>
          <ul class="footer-links">
            <li><a href="${helpHref}">${escapeHtml(dict.footer.links.helpPage)}</a></li>
            <li><a href="${contactHref}">${escapeHtml(dict.footer.links.contactPage)}</a></li>
            <li><a href="${SITE.telegramChannelUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict.footer.links.channel)}</a></li>
            <li><a href="${SITE.whatsappSupportUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict.footer.links.whatsapp)}</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3 class="footer-heading">${escapeHtml(dict.footer.colLegal)}</h3>
          <ul class="footer-links">
            <li><a href="${privacyHref}">${escapeHtml(dict.footer.links.privacy)}</a></li>
            <li><a href="${deleteAccountHref}">${escapeHtml(dict.footer.links.deleteAccount)}</a></li>
            <li><a href="${securityHref}">${escapeHtml(dict.footer.links.securityPage)}</a></li>
            <li><a href="${termsHref}">${escapeHtml(dict.footer.links.terms)}</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="footer-copy">&copy; ${new Date().getUTCFullYear()} ${escapeHtml(dict.footer.copyright)}</p>
        <p class="footer-meta">
          <span>${escapeHtml(dict.footer.updated)}: <time datetime="${SITE.lastUpdated}">${SITE.lastUpdated}</time></span>
          <span class="footer-sep" aria-hidden="true">/</span>
          <span class="bidi-ltr">Google Play: ${SITE.playStorePackage}</span>
        </p>
      </div>
    </div>
  </footer>

  <script src="/js/main.js?v=4" defer></script>
</body>
</html>`;
}
