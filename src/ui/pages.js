import { SITE } from '../config/site.js';
import { buildLocalePath } from '../i18n/index.js';
import { escapeHtml } from './layout.js';
import { ICONS } from './icons.js';

export function renderApiPage({ locale, dict }) {
  const homeHref = buildLocalePath(locale.code, '');
  const endpoints = [
    { method: 'GET', path: '/balance', desc: 'Retrieve Coin balance, profile, and account status.' },
    { method: 'GET', path: '/catalog/countries', desc: 'List 200+ supported countries for OTP Server V1.' },
    { method: 'GET', path: '/catalog/services', desc: 'List 500+ target platforms and service identifiers.' },
    { method: 'POST', path: '/orders/create', desc: 'Order a virtual number with optional max_price & Idempotency-Key.' },
    { method: 'GET', path: '/orders/:id', desc: 'Check live order status and parsed SMS messages array.' },
    { method: 'POST', path: '/orders/:id/cancel', desc: 'Cancel an unreceived order after cooldown for 100% atomic refund.' },
    { method: 'POST', path: '/orders/:id/resend', desc: 'Request an additional SMS code on an active line.' },
    { method: 'POST', path: '/otp/v2/order', desc: 'Create fast-route orders on Server V2 (also /otp/v3/* and /otp/v4/*).' },
    { method: 'POST', path: '/email-rent/create', desc: 'Rent a disposable email address for automated OTP & activation links.' },
    { method: 'POST', path: '/deposits/create', desc: 'Generate automated QRIS, SeaBank, or Bank VA deposit invoices.' },
    { method: 'PATCH', path: '/webhook', desc: 'Configure HTTPS webhook URL & secret for HMAC-SHA256 delivery.' }
  ];

  return `
  <section class="subpage-hero">
    <div class="container">
      <a href="${homeHref}" class="back-link">${ICONS.arrowRight}<span>${escapeHtml(dict.subpages.backHome)}</span></a>
      <p class="eyebrow-text">${escapeHtml(dict.apiShowcase.eyebrow)}</p>
      <h1 class="subpage-title">${escapeHtml(dict.subpages.apiHeroTitle)}</h1>
      <p class="subpage-desc">${escapeHtml(dict.subpages.apiHeroDesc)}</p>
      <div class="hero-actions mt-6">
        <a href="${SITE.apiDocsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-lg">
          <span>${escapeHtml(dict.apiShowcase.ctaPrimary)}</span>
          ${ICONS.arrowUpRight}
        </a>
        <a href="${SITE.starterKitUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-lg">
          ${ICONS.terminal}
          <span>${escapeHtml(dict.apiShowcase.ctaSecondary)}</span>
        </a>
      </div>
    </div>
  </section>

  <section class="section section-tinted">
    <div class="container">
      <div class="api-meta-cards">
        ${dict.apiShowcase.highlights
          .map(
            (h) => `<div class="spec-card">
              <div class="spec-card-label">${escapeHtml(h.label)}</div>
              <div class="spec-card-val bidi-ltr">${escapeHtml(h.value)}</div>
            </div>`
          )
          .join('')}
      </div>

      <div class="section-header mt-12">
        <h2 class="section-title">${escapeHtml(dict.subpages.apiEndpointsTitle)}</h2>
      </div>

      <div class="table-wrap">
        <table class="compare-table">
          <thead>
            <tr>
              <th>Method</th>
              <th>Endpoint (${SITE.apiBaseUrl})</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            ${endpoints
              .map(
                (ep) => `<tr>
                  <td><span class="http-badge is-${ep.method.toLowerCase()} bidi-ltr">${ep.method}</span></td>
                  <td class="mono-cell bidi-ltr">${escapeHtml(ep.path)}</td>
                  <td>${escapeHtml(ep.desc)}</td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </div>
  </section>`;
}

export function renderResellerPage({ locale, dict }) {
  const homeHref = buildLocalePath(locale.code, '');
  const tiers = [
    { name: 'Pemula', volume: 'Rp 0', cut: '0%', note: 'Standard reseller catalog pricing' },
    { name: 'Bronze', volume: 'Rp 100,000', cut: '25%', note: '25% markup cut across servers' },
    { name: 'Silver', volume: 'Rp 200,000', cut: '45%', note: '45% markup cut across servers' },
    { name: 'Gold', volume: 'Rp 300,000', cut: '65%', note: '65% markup cut across servers' },
    { name: 'Platinum', volume: 'Rp 500,000', cut: '85%', note: '85% markup cut across servers' },
    { name: 'Partner Harga Asli', volume: 'Rp 1,000,000', cut: '100%', note: '0% VTechOTP markup — provider base cost' }
  ];

  return `
  <section class="subpage-hero">
    <div class="container">
      <a href="${homeHref}" class="back-link">${ICONS.arrowRight}<span>${escapeHtml(dict.subpages.backHome)}</span></a>
      <p class="eyebrow-text">${escapeHtml(dict.resellerSection.eyebrow)}</p>
      <h1 class="subpage-title">${escapeHtml(dict.subpages.resellerHeroTitle)}</h1>
      <p class="subpage-desc">${escapeHtml(dict.subpages.resellerHeroDesc)}</p>
      <div class="hero-actions mt-6">
        <a href="${SITE.webAppUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-lg">
          <span>${escapeHtml(dict.nav.login)}</span>
          ${ICONS.arrowRight}
        </a>
        <a href="${SITE.whatsappSupportUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-lg">
          ${ICONS.whatsapp}
          <span>WhatsApp Admin</span>
        </a>
      </div>
    </div>
  </section>

  <section class="section section-tinted">
    <div class="container">
      <div class="plans-grid plans-grid-wide">
        ${dict.resellerSection.plans
          .map(
            (plan, idx) => `<div class="plan-card${idx === 1 ? ' is-featured' : ''}">
              <div class="plan-top">
                <div class="plan-name-row">
                  <h2 class="plan-name">${escapeHtml(plan.name)}</h2>
                  ${plan.badge ? `<span class="plan-badge">${escapeHtml(plan.badge)}</span>` : ''}
                </div>
                <div class="plan-price-row">
                  <span class="plan-price bidi-ltr">${escapeHtml(plan.price)}</span>
                  <span class="plan-period">${escapeHtml(plan.period)}</span>
                </div>
                <p class="plan-note">${escapeHtml(plan.note)}</p>
              </div>
              <ul class="check-list plan-features">
                ${plan.features
                  .map((f) => `<li><span class="check-icon">${ICONS.check}</span><span>${escapeHtml(f)}</span></li>`)
                  .join('')}
              </ul>
              <a href="${SITE.webAppUrl}" target="_blank" rel="noopener noreferrer" class="btn ${idx === 1 ? 'btn-primary' : 'btn-secondary'} btn-full">
                <span>${escapeHtml(dict.nav.login)}</span>
                ${ICONS.arrowRight}
              </a>
            </div>`
          )
          .join('')}
      </div>

      <div class="section-header mt-12">
        <h2 class="section-title">${escapeHtml(dict.subpages.resellerTiersTitle)}</h2>
        <p class="section-subtitle">${escapeHtml(dict.resellerSection.wholesaleDesc)}</p>
      </div>

      <div class="table-wrap">
        <table class="compare-table">
          <thead>
            <tr>
              <th>Tier</th>
              <th>Cumulative Restok (stockBalance)</th>
              <th class="col-highlight">Markup Cut</th>
              <th>Benefit</th>
            </tr>
          </thead>
          <tbody>
            ${tiers
              .map(
                (t) => `<tr>
                  <th scope="row">${escapeHtml(t.name)}</th>
                  <td class="bidi-ltr">${escapeHtml(t.volume)}</td>
                  <td class="col-highlight bidi-ltr"><strong>${escapeHtml(t.cut)}</strong></td>
                  <td>${escapeHtml(t.note)}</td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </div>
  </section>`;
}

export function renderPrivacyPage({ locale, dict }) {
  const homeHref = buildLocalePath(locale.code, '');
  const sections = [
    {
      h: '1. Data We Collect',
      p: 'VTechOTP collects only the minimum operational information required to deliver virtual OTP services: account email/username, authentication credentials or Google Sign-In identifiers, transaction and deposit ledger records, and security logs (IP address, device/app session metadata) used for anti-abuse protection.'
    },
    {
      h: '2. Minimal SMS & Email OTP Retention',
      p: 'Inbound verification SMS and disposable email payloads are processed strictly to deliver codes to the active order owner. Retention is kept minimal for operational debugging and fraud-prevention auditability.'
    },
    {
      h: '3. Transport Encryption & Security Controls',
      p: 'All traffic across vtechotp.web.id, the Google Play Android application (id.biz.vtech.otp), and Developer REST API v1 is encrypted via HTTPS/TLS. Webhook payloads are authenticated using HMAC-SHA256 signatures.'
    },
    {
      h: '4. No Sale of Personal Data',
      p: 'VTechOTP never sells, rents, or brokers user personal information or message payloads to third-party advertisers or data brokers.'
    },
    {
      h: '5. Reseller Data Isolation',
      p: 'White-label reseller storefronts operate on an isolated multi-tenant database separated from VTechOTP primary user accounts and order collections.'
    },
    {
      h: '6. Self-Service Account Deletion & Contact',
      p: `Users may permanently delete their account directly via Profile -> Delete Account inside the Web or Android application, or contact our security desk at ${SITE.supportEmail}.`
    }
  ];

  return `
  <section class="subpage-hero">
    <div class="container">
      <a href="${homeHref}" class="back-link">${ICONS.arrowRight}<span>${escapeHtml(dict.subpages.backHome)}</span></a>
      <h1 class="subpage-title">${escapeHtml(dict.subpages.privacyTitle)}</h1>
      <p class="subpage-desc">${escapeHtml(dict.subpages.privacyLead)}</p>
      <p class="legal-date">${escapeHtml(dict.footer.updated)}: ${SITE.lastUpdated}</p>
    </div>
  </section>
  <section class="section section-tinted">
    <div class="container">
      <div class="legal-stack">
        ${sections
          .map((s) => `<article class="legal-card"><h2>${escapeHtml(s.h)}</h2><p>${escapeHtml(s.p)}</p></article>`)
          .join('')}
      </div>
    </div>
  </section>`;
}

export function renderTermsPage({ locale, dict }) {
  const homeHref = buildLocalePath(locale.code, '');
  const sections = [
    {
      h: '1. Nature of Temporary Cloud Virtual Numbers',
      p: 'VTechOTP supplies temporary cloud virtual phone numbers and disposable email inboxes designed for legitimate verification, developer QA automation, and privacy protection. Numbers are non-permanent and are not physical SIM cards.'
    },
    {
      h: '2. 100% Atomic Auto-Refund Guarantee',
      p: 'You pay only when an OTP code is delivered. If no SMS arrives within the 15–20 minute active session window, or if you cancel an unreceived order after the brief server anti-spam cooldown (2–5 minutes), 100% of the order amount is refunded atomically to your account balance. Orders that successfully receive a verification code are final and non-refundable.'
    },
    {
      h: '3. Account Coin Balance & Reseller Profit Rules',
      p: 'Regular user Coin balance (1 Coin = 1 IDR) is non-withdrawable, designated solely for platform transactions, and does not expire while the account remains active. Independent reseller store profits are eligible for E-Wallet withdrawal under the Reseller Program terms.'
    },
    {
      h: '4. Zero-Tolerance Prohibited Activities',
      p: 'VTechOTP strictly prohibits fraud, phishing, identity theft, account takeover, hacking, spam, illegal lending, online gambling, money laundering, or any unlawful activity. Accounts violating this policy face immediate permanent termination, and relevant audit logs may be disclosed to law enforcement authorities upon lawful request.'
    },
    {
      h: '5. Independent Platform & Trademark Notice',
      p: 'VTechOTP (Google Play package id.biz.vtech.otp) is an independent software platform and is not affiliated with, endorsed by, or sponsored by VTech Holdings Ltd., WhatsApp, Telegram, Google, Meta, or any third-party service listed for verification.'
    }
  ];

  return `
  <section class="subpage-hero">
    <div class="container">
      <a href="${homeHref}" class="back-link">${ICONS.arrowRight}<span>${escapeHtml(dict.subpages.backHome)}</span></a>
      <h1 class="subpage-title">${escapeHtml(dict.subpages.termsTitle)}</h1>
      <p class="subpage-desc">${escapeHtml(dict.subpages.termsLead)}</p>
      <p class="legal-date">${escapeHtml(dict.footer.updated)}: ${SITE.lastUpdated}</p>
    </div>
  </section>
  <section class="section section-tinted">
    <div class="container">
      <div class="legal-stack">
        ${sections
          .map((s) => `<article class="legal-card"><h2>${escapeHtml(s.h)}</h2><p>${escapeHtml(s.p)}</p></article>`)
          .join('')}
      </div>
    </div>
  </section>`;
}
