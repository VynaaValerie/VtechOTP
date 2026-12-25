import { SITE } from '../config/site.js';
import { buildLocalePath } from '../i18n/index.js';
import { escapeHtml } from './layout.js';
import { ICONS } from './icons.js';
import { getTrustContent } from './content/trustContent.js';

function renderPublisherContextCard({ badge, note, c, extraActionHtml = '' }) {
  return `<aside class="context-card" aria-label="${escapeHtml(badge)}">
    <div class="context-card-top">
      <div class="context-brand">
        <img src="/assets/brand/logo.png" alt="${SITE.brandName}" width="40" height="40" class="context-logo">
        <div>
          <div class="context-brand-name">${SITE.brandName}</div>
          <div class="context-brand-pkg bidi-ltr">${SITE.playStorePackage}</div>
        </div>
      </div>
      <span class="context-badge">${escapeHtml(badge)}</span>
    </div>
    <p class="context-note">${escapeHtml(note)}</p>
    <dl class="context-meta-list">
      <div class="context-meta-row">
        <dt>${escapeHtml(c.developerLabel)}</dt>
        <dd class="bidi-ltr">${escapeHtml(SITE.developerName)}</dd>
      </div>
      <div class="context-meta-row">
        <dt>${escapeHtml(c.emailLabel)}</dt>
        <dd><a href="mailto:${SITE.supportEmail}" class="context-link bidi-ltr">${SITE.supportEmail}</a></dd>
      </div>
      <div class="context-meta-row">
        <dt>${escapeHtml(c.updatedLabel)}</dt>
        <dd class="bidi-ltr"><time datetime="${SITE.lastUpdated}">${SITE.lastUpdated}</time></dd>
      </div>
    </dl>
    ${extraActionHtml ? `<div class="context-actions">${extraActionHtml}</div>` : ''}
  </aside>`;
}

function renderDocToc(items = [], heading = 'On This Page') {
  return `<aside class="doc-toc" aria-label="${escapeHtml(heading)}">
    <div class="doc-toc-inner">
      <p class="doc-toc-heading">${escapeHtml(heading)}</p>
      <nav class="doc-toc-nav">
        ${items
          .map(
            (item, idx) =>
              `<a href="#${escapeHtml(item.id)}" class="doc-toc-link${idx === 0 ? ' is-active' : ''}" data-toc-link>${escapeHtml(item.label)}</a>`
          )
          .join('')}
      </nav>
    </div>
  </aside>`;
}

function renderDocCallout(callout) {
  if (!callout) return '';
  const toneClass = callout.tone === 'warn' ? 'is-warn' : callout.tone === 'emerald' ? 'is-emerald' : 'is-info';
  const icon = callout.tone === 'warn' ? ICONS.alertTriangle : ICONS.shieldCheck;
  return `<div class="notice-callout ${toneClass}">
    <span class="notice-callout-icon">${icon}</span>
    <div>
      <div class="notice-callout-title">${escapeHtml(callout.title)}</div>
      <p class="notice-callout-body">${escapeHtml(callout.body)}</p>
    </div>
  </div>`;
}

function renderInAppSteps(del, sectionId = 'hapus-akun') {
  return `<section id="${escapeHtml(sectionId)}" class="doc-section">
    <div class="doc-section-head">
      <h2 class="doc-h2">${escapeHtml(del.inAppTitle)}</h2>
      <p class="doc-lead">${escapeHtml(del.inAppDesc)}</p>
    </div>
    <ol class="timeline-steps">
      ${del.inAppSteps
        .map(
          (step, idx) => `<li class="timeline-step">
            <span class="timeline-num bidi-ltr">0${idx + 1}</span>
            <div class="timeline-body">
              <h3 class="timeline-title">${escapeHtml(step.title)}</h3>
              <p class="timeline-desc">${escapeHtml(step.desc)}</p>
            </div>
          </li>`
        )
        .join('')}
    </ol>
  </section>`;
}

function renderRetentionTable(del, sectionId = 'retensi-data', headingOverride = '') {
  return `<section id="${escapeHtml(sectionId)}" class="doc-section">
    <div class="doc-section-head">
      <h2 class="doc-h2">${escapeHtml(headingOverride || del.retentionTitle)}</h2>
      <p class="doc-lead">${escapeHtml(del.retentionDesc)}</p>
    </div>
    <div class="table-wrap">
      <table class="compare-table retention-table">
        <thead>
          <tr>
            ${del.retentionColumns.map((col, idx) => `<th scope="col" class="${idx === 1 ? 'col-highlight' : ''}">${escapeHtml(col)}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${del.retentionRows
            .map(
              (row) => `<tr>
                <th scope="row">${escapeHtml(row[0])}</th>
                <td class="col-highlight">${escapeHtml(row[1])}</td>
                <td>${escapeHtml(row[2])}</td>
              </tr>`
            )
            .join('')}
        </tbody>
      </table>
    </div>
  </section>`;
}

function renderDeletionComposer({ del, defaultMode = 'data', sectionId = 'hapus-data' }) {
  const initialHeader = defaultMode === 'account' ? del.templateHeaderAccount : del.templateHeaderData;
  const initialSubject = defaultMode === 'account' ? del.subjectAccount : del.subjectData;
  const initialScopesText = del.scopes
    .filter((s) => s.checked)
    .map((s) => `- ${s.label}`)
    .join('\n');

  const initialBody =
    defaultMode === 'account'
      ? `${initialHeader}\n\nAplikasi: ${SITE.brandName} (${SITE.playStorePackage})\nPengembang: ${SITE.developerName}\nAkun / Email Terdaftar: ${del.defaultAccountPlaceholder}\nJenis Permohonan: ${del.modeAccountLabel}`
      : `${initialHeader}\n\nAplikasi: ${SITE.brandName} (${SITE.playStorePackage})\nPengembang: ${SITE.developerName}\nAkun / Email Terdaftar: ${del.defaultAccountPlaceholder}\nJenis Permohonan: ${del.modeDataLabel}\nCakupan Data:\n${initialScopesText}`;

  const defaultMailto = `mailto:${SITE.supportEmail}?subject=${encodeURIComponent(initialSubject)}&body=${encodeURIComponent(initialBody)}`;
  const defaultWa = `${SITE.whatsappSupportUrl}?text=${encodeURIComponent(initialBody)}`;

  return `<section id="${escapeHtml(sectionId)}" class="doc-section">
    <div
      class="deletion-composer"
      data-deletion-composer
      data-default-mode="${escapeHtml(defaultMode)}"
      data-support-email="${escapeHtml(SITE.supportEmail)}"
      data-wa-base="${escapeHtml(SITE.whatsappSupportUrl)}"
      data-app-name="${escapeHtml(SITE.brandName)}"
      data-pkg="${escapeHtml(SITE.playStorePackage)}"
      data-dev="${escapeHtml(SITE.developerName)}"
      data-subject-data="${escapeHtml(del.subjectData)}"
      data-subject-account="${escapeHtml(del.subjectAccount)}"
      data-header-data="${escapeHtml(del.templateHeaderData)}"
      data-header-account="${escapeHtml(del.templateHeaderAccount)}"
      data-label-data="${escapeHtml(del.modeDataLabel)}"
      data-label-account="${escapeHtml(del.modeAccountLabel)}"
      data-placeholder-account="${escapeHtml(del.defaultAccountPlaceholder)}"
    >
      <div class="composer-head">
        <p class="eyebrow-text">${escapeHtml(del.composerEyebrow)}</p>
        <h2 class="doc-h2">${escapeHtml(del.composerTitle)}</h2>
        <p class="doc-lead">${escapeHtml(del.composerDesc)}</p>
      </div>

      <div class="composer-mode-switch" role="tablist" aria-label="Deletion Mode">
        <button
          type="button"
          class="composer-mode-btn${defaultMode === 'data' ? ' is-active' : ''}"
          role="tab"
          aria-selected="${defaultMode === 'data' ? 'true' : 'false'}"
          data-del-mode="data"
        >
          ${ICONS.trash}
          <span>${escapeHtml(del.modeDataLabel)}</span>
        </button>
        <button
          type="button"
          class="composer-mode-btn${defaultMode === 'account' ? ' is-active' : ''}"
          role="tab"
          aria-selected="${defaultMode === 'account' ? 'true' : 'false'}"
          data-del-mode="account"
        >
          ${ICONS.userX}
          <span>${escapeHtml(del.modeAccountLabel)}</span>
        </button>
      </div>

      <p class="composer-hint" data-del-hint-data${defaultMode === 'account' ? ' hidden' : ''}>${escapeHtml(del.modeDataHint)}</p>
      <p class="composer-hint is-warn" data-del-hint-account${defaultMode === 'data' ? ' hidden' : ''}>${escapeHtml(del.modeAccountHint)}</p>

      <fieldset class="composer-scopes" data-del-scopes${defaultMode === 'account' ? ' hidden' : ''}>
        <legend class="composer-field-label">${escapeHtml(del.scopeLegend)}</legend>
        <div class="scope-grid">
          ${del.scopes
            .map(
              (sc) => `<label class="scope-check">
                <input type="checkbox" value="${escapeHtml(sc.label)}" data-del-scope${sc.checked ? ' checked' : ''}>
                <span>${escapeHtml(sc.label)}</span>
              </label>`
            )
            .join('')}
        </div>
      </fieldset>

      <div class="composer-inputs">
        <div class="composer-field">
          <label for="del-account-input" class="composer-field-label">${escapeHtml(del.emailFieldLabel)}</label>
          <input
            id="del-account-input"
            type="text"
            class="composer-input"
            placeholder="${escapeHtml(del.emailPlaceholder)}"
            autocomplete="email"
            data-del-account
          >
        </div>
        <div class="composer-field">
          <label for="del-note-input" class="composer-field-label">${escapeHtml(del.noteFieldLabel)}</label>
          <input
            id="del-note-input"
            type="text"
            class="composer-input"
            placeholder="${escapeHtml(del.notePlaceholder)}"
            data-del-note
          >
        </div>
      </div>

      <div class="composer-preview-wrap">
        <div class="composer-preview-bar">
          <span class="composer-preview-label">${escapeHtml(del.previewLabel)}</span>
          <button
            type="button"
            class="code-copy-btn"
            data-del-copy
            data-label-default="${escapeHtml(del.copyBtn)}"
            data-label-copied="${escapeHtml(del.copiedBtn)}"
          >
            ${ICONS.copy}
            <span>${escapeHtml(del.copyBtn)}</span>
          </button>
        </div>
        <pre class="composer-preview" data-del-preview>${escapeHtml(initialBody)}</pre>
      </div>

      <div class="composer-actions">
        <a href="${escapeHtml(defaultMailto)}" class="btn btn-primary" data-del-email-link>
          ${ICONS.mail}
          <span>${escapeHtml(del.sendEmailBtn)}</span>
        </a>
        <a href="${escapeHtml(defaultWa)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" data-del-wa-link>
          ${ICONS.whatsapp}
          <span>${escapeHtml(del.sendWaBtn)}</span>
        </a>
      </div>

      <p class="composer-sla">
        ${ICONS.clock}
        <span>${escapeHtml(del.slaNote)}</span>
      </p>
    </div>
  </section>`;
}

export function renderApiPage({ locale, dict }) {
  const homeHref = buildLocalePath(locale.code, '');
  const securityHref = buildLocalePath(locale.code, 'security');
  const helpHref = buildLocalePath(locale.code, 'help');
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

      <div class="subpage-crosslinks mt-12">
        <a href="${securityHref}" class="crosslink-pill">
          ${ICONS.shieldCheck}
          <span>${escapeHtml(dict.footer.links.securityPage)}</span>
          ${ICONS.arrowRight}
        </a>
        <a href="${helpHref}" class="crosslink-pill">
          ${ICONS.helpCircle}
          <span>${escapeHtml(dict.footer.links.helpPage)}</span>
          ${ICONS.arrowRight}
        </a>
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

function pickLocalizedHero(locale, dict, slug, fallbackTitle, fallbackDesc) {
  if (locale.code === 'id' || locale.code === 'en') {
    return { title: fallbackTitle, desc: fallbackDesc };
  }
  const meta = dict.meta?.[slug];
  if (!meta) return { title: fallbackTitle, desc: fallbackDesc };
  return {
    title: meta.title.split('—')[0].trim(),
    desc: meta.description
  };
}

export function renderPrivacyPage({ locale, dict }) {
  const homeHref = buildLocalePath(locale.code, '');
  const helpHref = buildLocalePath(locale.code, 'help');
  const deleteHref = buildLocalePath(locale.code, 'delete-account');
  const securityHref = buildLocalePath(locale.code, 'security');
  const trust = getTrustContent(locale.code);
  const p = trust.privacy;
  const c = trust.common;
  const del = trust.deletionShared;
  const hero = pickLocalizedHero(locale, dict, 'privacy', p.heroTitle, p.heroDesc);
  const deletionSectionId = locale.code === 'id' ? 'hapus-akun' : 'account-deletion';
  const retentionSectionId = locale.code === 'id' ? 'retensi-data' : 'retention';
  const retentionHeading =
    locale.code === 'id'
      ? `6. ${del.retentionTitle}`
      : `6. ${del.retentionTitle}`;

  return `
  <section class="subpage-hero">
    <div class="container">
      <div class="subpage-hero-grid">
        <div class="subpage-hero-copy">
          <a href="${homeHref}" class="back-link">${ICONS.arrowRight}<span>${escapeHtml(dict.subpages.backHome)}</span></a>
          <p class="eyebrow-text">${escapeHtml(p.eyebrow)}</p>
          <h1 class="subpage-title">${escapeHtml(hero.title)}</h1>
          <p class="subpage-desc">${escapeHtml(hero.desc)}</p>
          <div class="hero-actions mt-6">
            <a href="#${deletionSectionId}" class="btn btn-primary">
              ${ICONS.userX}
              <span>${escapeHtml(c.openDeletionPortal)}</span>
            </a>
            <a href="${helpHref}" class="btn btn-secondary">
              ${ICONS.helpCircle}
              <span>${escapeHtml(c.openHelpCenter)}</span>
            </a>
          </div>
        </div>
        ${renderPublisherContextCard({
          badge: p.contextBadge,
          note: p.contextNote,
          c,
          extraActionHtml: `<a href="${deleteHref}" class="btn btn-secondary btn-full btn-sm">
            ${ICONS.trash}
            <span>${escapeHtml(c.openDeletionPortal)}</span>
          </a>`
        })}
      </div>
    </div>
  </section>

  <section class="section section-tinted">
    <div class="container">
      <div class="doc-layout">
        ${renderDocToc(p.toc, c.tocHeading)}

        <div class="doc-main">
          ${p.sections
            .map(
              (sec) => `<article id="${escapeHtml(sec.id)}" class="doc-card">
                <h2 class="doc-h2">${escapeHtml(sec.heading)}</h2>
                ${sec.paragraphs.map((para) => `<p class="doc-p">${escapeHtml(para)}</p>`).join('')}
                ${
                  sec.bullets
                    ? `<ul class="check-list doc-bullets">
                        ${sec.bullets
                          .map((b) => `<li><span class="check-icon">${ICONS.check}</span><span>${escapeHtml(b)}</span></li>`)
                          .join('')}
                      </ul>`
                    : ''
                }
                ${renderDocCallout(sec.callout)}
              </article>`
            )
            .join('')}

          <article id="${deletionSectionId}" class="doc-card is-accent">
            <h2 class="doc-h2">${escapeHtml(p.deletionHeading)}</h2>
            <p class="doc-p">${escapeHtml(p.deletionIntro)}</p>

            <div class="doc-subsection">
              <h3 class="doc-h3">${escapeHtml(del.inAppTitle)}</h3>
              <ol class="timeline-steps mt-4">
                ${del.inAppSteps
                  .map(
                    (step, idx) => `<li class="timeline-step">
                      <span class="timeline-num bidi-ltr">0${idx + 1}</span>
                      <div class="timeline-body">
                        <h4 class="timeline-title">${escapeHtml(step.title)}</h4>
                        <p class="timeline-desc">${escapeHtml(step.desc)}</p>
                      </div>
                    </li>`
                  )
                  .join('')}
              </ol>
            </div>

            <div class="doc-action-strip">
              <a href="${deleteHref}" class="btn btn-primary">
                ${ICONS.userX}
                <span>${escapeHtml(c.openDeletionPortal)}</span>
              </a>
              <a href="${helpHref}#hapus-data" class="btn btn-secondary">
                ${ICONS.trash}
                <span>${escapeHtml(del.modeDataLabel)}</span>
              </a>
            </div>
          </article>

          ${renderRetentionTable(del, retentionSectionId, retentionHeading)}

          <article id="${escapeHtml(p.contactSection.id)}" class="doc-card">
            <h2 class="doc-h2">${escapeHtml(p.contactSection.heading)}</h2>
            ${p.contactSection.paragraphs.map((para) => `<p class="doc-p">${escapeHtml(para)}</p>`).join('')}
            <div class="subpage-crosslinks mt-6">
              <a href="mailto:${SITE.supportEmail}" class="crosslink-pill">
                ${ICONS.mail}
                <span class="bidi-ltr">${SITE.supportEmail}</span>
                ${ICONS.arrowUpRight}
              </a>
              <a href="${securityHref}" class="crosslink-pill">
                ${ICONS.shieldCheck}
                <span>${escapeHtml(c.openSecurity)}</span>
                ${ICONS.arrowRight}
              </a>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>`;
}

export function renderHelpPage({ locale, dict }) {
  const homeHref = buildLocalePath(locale.code, '');
  const privacyHref = buildLocalePath(locale.code, 'privacy');
  const deleteHref = buildLocalePath(locale.code, 'delete-account');
  const contactHref = buildLocalePath(locale.code, 'contact');
  const trust = getTrustContent(locale.code);
  const h = trust.help;
  const c = trust.common;
  const del = trust.deletionShared;
  const hero = pickLocalizedHero(locale, dict, 'help', h.heroTitle, h.heroDesc);

  return `
  <section class="subpage-hero">
    <div class="container">
      <div class="subpage-hero-grid">
        <div class="subpage-hero-copy">
          <a href="${homeHref}" class="back-link">${ICONS.arrowRight}<span>${escapeHtml(dict.subpages.backHome)}</span></a>
          <p class="eyebrow-text">${escapeHtml(h.eyebrow)}</p>
          <h1 class="subpage-title">${escapeHtml(hero.title)}</h1>
          <p class="subpage-desc">${escapeHtml(hero.desc)}</p>
          <div class="hero-actions mt-6">
            <a href="#hapus-data" class="btn btn-primary">
              ${ICONS.trash}
              <span>${escapeHtml(del.modeDataLabel)}</span>
            </a>
            <a href="${privacyHref}" class="btn btn-secondary">
              ${ICONS.fileText}
              <span>${escapeHtml(c.openPrivacy)}</span>
            </a>
          </div>
        </div>
        ${renderPublisherContextCard({
          badge: h.contextBadge,
          note: h.contextNote,
          c,
          extraActionHtml: `<a href="${deleteHref}" class="btn btn-secondary btn-full btn-sm">
            ${ICONS.userX}
            <span>${escapeHtml(c.openDeletionPortal)}</span>
          </a>`
        })}
      </div>

      <div class="help-quick-grid mt-12">
        ${h.quickCards
          .map(
            (card) => `<a href="${escapeHtml(card.href)}" class="help-quick-card">
              <span class="help-quick-icon">${ICONS[card.icon] || ICONS.helpCircle}</span>
              <h2 class="help-quick-title">${escapeHtml(card.title)}</h2>
              <p class="help-quick-desc">${escapeHtml(card.desc)}</p>
            </a>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <section class="section section-tinted">
    <div class="container">
      <div class="doc-layout">
        ${renderDocToc(h.toc, c.tocHeading)}

        <div class="doc-main">
          ${renderDeletionComposer({ del, defaultMode: 'data', sectionId: 'hapus-data' })}

          ${renderInAppSteps(del, 'hapus-akun')}

          ${renderRetentionTable(del, 'retensi-data')}

          <section id="panduan-layanan" class="doc-section">
            <div class="doc-section-head">
              <h2 class="doc-h2">${escapeHtml(h.guidesHeading)}</h2>
              <p class="doc-lead">${escapeHtml(h.guidesDesc)}</p>
            </div>
            <div class="guide-grid">
              ${h.guides
                .map(
                  (g) => `<article class="guide-card">
                    <div class="guide-card-head">
                      <span class="ui-icon-chip">${ICONS[g.icon] || ICONS.helpCircle}</span>
                      <span class="story-tag guide-tag">${escapeHtml(g.tag)}</span>
                    </div>
                    <h3 class="guide-title">${escapeHtml(g.title)}</h3>
                    <ul class="check-list guide-list">
                      ${g.points
                        .map((pt) => `<li><span class="check-icon">${ICONS.check}</span><span>${escapeHtml(pt)}</span></li>`)
                        .join('')}
                    </ul>
                  </article>`
                )
                .join('')}
            </div>
          </section>

          <section id="faq-bantuan" class="doc-section">
            <div class="doc-section-head">
              <h2 class="doc-h2">${escapeHtml(h.faqHeading)}</h2>
            </div>
            <div class="faq-list">
              ${h.faqs
                .map(
                  (item, idx) => `<details class="faq-item"${idx === 0 ? ' open' : ''}>
                    <summary class="faq-question">
                      <span>${escapeHtml(item.q)}</span>
                      <span class="faq-chevron">${ICONS.chevronDown}</span>
                    </summary>
                    <div class="faq-answer">
                      <p>${escapeHtml(item.a)}</p>
                    </div>
                  </details>`
                )
                .join('')}
            </div>
          </section>

          <section id="saluran-resmi" class="doc-card">
            <h2 class="doc-h2">${escapeHtml(dict.channels.heading)}</h2>
            <p class="doc-p">${escapeHtml(dict.channels.desc)}</p>
            <div class="subpage-crosslinks mt-6">
              <a href="mailto:${SITE.supportEmail}" class="crosslink-pill">
                ${ICONS.mail}
                <span class="bidi-ltr">${SITE.supportEmail}</span>
                ${ICONS.arrowUpRight}
              </a>
              <a href="${SITE.whatsappSupportUrl}" target="_blank" rel="noopener noreferrer" class="crosslink-pill">
                ${ICONS.whatsapp}
                <span>WhatsApp Admin</span>
                ${ICONS.arrowUpRight}
              </a>
              <a href="${contactHref}" class="crosslink-pill">
                ${ICONS.headphones}
                <span>${escapeHtml(dict.footer.links.contactPage)}</span>
                ${ICONS.arrowRight}
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  </section>`;
}

export function renderDeleteAccountPage({ locale, dict }) {
  const homeHref = buildLocalePath(locale.code, '');
  const privacyHref = buildLocalePath(locale.code, 'privacy');
  const helpHref = buildLocalePath(locale.code, 'help');
  const trust = getTrustContent(locale.code);
  const d = trust.deleteAccount;
  const c = trust.common;
  const del = trust.deletionShared;
  const hero = pickLocalizedHero(locale, dict, 'delete-account', d.heroTitle, d.heroDesc);

  return `
  <section class="subpage-hero">
    <div class="container">
      <div class="subpage-hero-grid">
        <div class="subpage-hero-copy">
          <a href="${homeHref}" class="back-link">${ICONS.arrowRight}<span>${escapeHtml(dict.subpages.backHome)}</span></a>
          <p class="eyebrow-text">${escapeHtml(d.eyebrow)}</p>
          <h1 class="subpage-title">${escapeHtml(hero.title)}</h1>
          <p class="subpage-desc">${escapeHtml(hero.desc)}</p>
          <div class="hero-actions mt-6">
            <a href="#formulir-resmi" class="btn btn-primary">
              ${ICONS.userX}
              <span>${escapeHtml(del.composerEyebrow)}</span>
            </a>
            <a href="${SITE.webAppUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
              <span>${escapeHtml(c.openWebApp)}</span>
              ${ICONS.arrowUpRight}
            </a>
          </div>
        </div>
        ${renderPublisherContextCard({
          badge: d.contextBadge,
          note: d.contextNote,
          c,
          extraActionHtml: `<a href="${privacyHref}" class="btn btn-secondary btn-full btn-sm">
            ${ICONS.fileText}
            <span>${escapeHtml(c.openPrivacy)}</span>
          </a>`
        })}
      </div>
    </div>
  </section>

  <section class="section section-tinted">
    <div class="container">
      <div class="doc-layout">
        ${renderDocToc(d.toc, c.tocHeading)}

        <div class="doc-main">
          ${renderInAppSteps(del, 'hapus-mandiri')}

          ${renderDeletionComposer({ del, defaultMode: 'account', sectionId: 'formulir-resmi' })}

          ${renderRetentionTable(del, 'retensi-data')}

          <article id="catatan-penting" class="doc-card">
            <h2 class="doc-h2">${escapeHtml(d.consequencesTitle)}</h2>
            <ul class="check-list doc-bullets">
              ${d.consequences
                .map((item) => `<li><span class="check-icon">${ICONS.alertTriangle}</span><span>${escapeHtml(item)}</span></li>`)
                .join('')}
            </ul>
            <div class="subpage-crosslinks mt-6">
              <a href="${helpHref}" class="crosslink-pill">
                ${ICONS.helpCircle}
                <span>${escapeHtml(c.openHelpCenter)}</span>
                ${ICONS.arrowRight}
              </a>
              <a href="${privacyHref}" class="crosslink-pill">
                ${ICONS.fileText}
                <span>${escapeHtml(c.openPrivacy)}</span>
                ${ICONS.arrowRight}
              </a>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>`;
}

export function renderSecurityPage({ locale, dict }) {
  const homeHref = buildLocalePath(locale.code, '');
  const privacyHref = buildLocalePath(locale.code, 'privacy');
  const deleteHref = buildLocalePath(locale.code, 'delete-account');
  const trust = getTrustContent(locale.code);
  const s = trust.security;
  const c = trust.common;
  const hero = pickLocalizedHero(locale, dict, 'security', s.heroTitle, s.heroDesc);

  return `
  <section class="subpage-hero">
    <div class="container">
      <div class="subpage-hero-grid">
        <div class="subpage-hero-copy">
          <a href="${homeHref}" class="back-link">${ICONS.arrowRight}<span>${escapeHtml(dict.subpages.backHome)}</span></a>
          <p class="eyebrow-text">${escapeHtml(s.eyebrow)}</p>
          <h1 class="subpage-title">${escapeHtml(hero.title)}</h1>
          <p class="subpage-desc">${escapeHtml(hero.desc)}</p>
          <div class="hero-actions mt-6">
            <a href="${privacyHref}" class="btn btn-primary">
              ${ICONS.fileText}
              <span>${escapeHtml(c.openPrivacy)}</span>
            </a>
            <a href="mailto:${SITE.supportEmail}" class="btn btn-secondary">
              ${ICONS.mail}
              <span class="bidi-ltr">${SITE.supportEmail}</span>
            </a>
          </div>
        </div>
        ${renderPublisherContextCard({
          badge: s.contextBadge,
          note: s.contextNote,
          c,
          extraActionHtml: `<a href="${deleteHref}" class="btn btn-secondary btn-full btn-sm">
            ${ICONS.userX}
            <span>${escapeHtml(c.openDeletionPortal)}</span>
          </a>`
        })}
      </div>
    </div>
  </section>

  <section class="section section-tinted">
    <div class="container">
      <div class="doc-layout">
        ${renderDocToc(s.toc, c.tocHeading)}

        <div class="doc-main">
          <section id="pilar-keamanan" class="doc-section">
            <div class="doc-section-head">
              <h2 class="doc-h2">${escapeHtml(s.pillarsTitle)}</h2>
            </div>
            <div class="guide-grid">
              ${s.pillars
                .map(
                  (pil) => `<article class="guide-card">
                    <span class="ui-icon-chip">${ICONS[pil.icon] || ICONS.shieldCheck}</span>
                    <h3 class="guide-title mt-4">${escapeHtml(pil.title)}</h3>
                    <p class="doc-p">${escapeHtml(pil.desc)}</p>
                  </article>`
                )
                .join('')}
            </div>
          </section>

          <section id="data-safety" class="doc-section">
            <div class="doc-section-head">
              <h2 class="doc-h2">${escapeHtml(s.dataSafetyTitle)}</h2>
              <p class="doc-lead">${escapeHtml(s.dataSafetyDesc)}</p>
            </div>
            <div class="table-wrap">
              <table class="compare-table">
                <thead>
                  <tr>
                    ${s.dataSafetyColumns.map((col, idx) => `<th scope="col" class="${idx === 1 ? 'col-highlight' : ''}">${escapeHtml(col)}</th>`).join('')}
                  </tr>
                </thead>
                <tbody>
                  ${s.dataSafetyRows
                    .map(
                      (row) => `<tr>
                        <th scope="row">${escapeHtml(row[0])}</th>
                        <td class="col-highlight"><span class="cell-good">${ICONS.check}<span>${escapeHtml(row[1])}</span></span></td>
                        <td>${escapeHtml(row[2])}</td>
                      </tr>`
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
          </section>

          <section id="domain-resmi" class="doc-section">
            <div class="doc-section-head">
              <h2 class="doc-h2">${escapeHtml(s.domainsTitle)}</h2>
              <p class="doc-lead">${escapeHtml(s.domainsDesc)}</p>
            </div>
            <div class="domain-grid">
              ${s.domains
                .map(
                  (dom) => `<div class="domain-card">
                    <div class="domain-card-top">
                      <span class="domain-host bidi-ltr">${escapeHtml(dom.host)}</span>
                      <span class="health-badge is-good">${escapeHtml(dom.status)}</span>
                    </div>
                    <p class="domain-role">${escapeHtml(dom.role)}</p>
                  </div>`
                )
                .join('')}
            </div>
          </section>

          <article id="pelaporan" class="doc-card is-accent">
            <h2 class="doc-h2">${escapeHtml(s.disclosureTitle)}</h2>
            <p class="doc-p">${escapeHtml(s.disclosureBody)}</p>
            <div class="doc-action-strip">
              <a href="mailto:${SITE.supportEmail}?subject=VTechOTP%20Security%20Report" class="btn btn-primary">
                ${ICONS.mail}
                <span class="bidi-ltr">${SITE.supportEmail}</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>`;
}

export function renderAboutPage({ locale, dict }) {
  const homeHref = buildLocalePath(locale.code, '');
  const securityHref = buildLocalePath(locale.code, 'security');
  const contactHref = buildLocalePath(locale.code, 'contact');
  const trust = getTrustContent(locale.code);
  const a = trust.about;
  const c = trust.common;
  const hero = pickLocalizedHero(locale, dict, 'about', a.heroTitle, a.heroDesc);

  return `
  <section class="subpage-hero">
    <div class="container">
      <div class="subpage-hero-grid">
        <div class="subpage-hero-copy">
          <a href="${homeHref}" class="back-link">${ICONS.arrowRight}<span>${escapeHtml(dict.subpages.backHome)}</span></a>
          <p class="eyebrow-text">${escapeHtml(a.eyebrow)}</p>
          <h1 class="subpage-title">${escapeHtml(hero.title)}</h1>
          <p class="subpage-desc">${escapeHtml(hero.desc)}</p>
          <div class="hero-actions mt-6">
            <a href="${SITE.webAppUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
              <span>${escapeHtml(c.openWebApp)}</span>
              ${ICONS.arrowUpRight}
            </a>
            <a href="${SITE.playStoreUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
              ${ICONS.playStore}
              <span>${escapeHtml(c.openPlayStore)}</span>
            </a>
          </div>
        </div>
        ${renderPublisherContextCard({
          badge: a.contextBadge,
          note: a.contextNote,
          c,
          extraActionHtml: `<a href="${securityHref}" class="btn btn-secondary btn-full btn-sm">
            ${ICONS.shieldCheck}
            <span>${escapeHtml(c.openSecurity)}</span>
          </a>`
        })}
      </div>
    </div>
  </section>

  <section class="section section-tinted">
    <div class="container">
      <div class="doc-layout">
        ${renderDocToc(a.toc, c.tocHeading)}

        <div class="doc-main">
          <section id="misi" class="doc-section">
            <div class="doc-section-head">
              <h2 class="doc-h2">${escapeHtml(a.principlesTitle)}</h2>
            </div>
            <div class="principles-grid">
              ${a.principles
                .map(
                  (pr) => `<article class="guide-card">
                    <span class="ui-icon-chip">${ICONS[pr.icon] || ICONS.compass}</span>
                    <h3 class="guide-title mt-4">${escapeHtml(pr.title)}</h3>
                    <p class="doc-p">${escapeHtml(pr.desc)}</p>
                  </article>`
                )
                .join('')}
            </div>
          </section>

          <section id="ekosistem" class="doc-section">
            <div class="doc-section-head">
              <h2 class="doc-h2">${escapeHtml(a.ecosystemTitle)}</h2>
              <p class="doc-lead">${escapeHtml(a.ecosystemDesc)}</p>
            </div>
            <div class="domain-grid">
              ${a.ecosystemItems
                .map(
                  (eco) => `<a href="${escapeHtml(eco.url)}" target="_blank" rel="noopener noreferrer" class="domain-card is-link">
                    <div class="domain-card-top">
                      <span class="domain-title">${escapeHtml(eco.label)}</span>
                      ${ICONS.arrowUpRight}
                    </div>
                    <div class="domain-host bidi-ltr">${escapeHtml(eco.host)}</div>
                    <p class="domain-role">${escapeHtml(eco.desc)}</p>
                  </a>`
                )
                .join('')}
            </div>
          </section>

          <article id="disambiguasi" class="doc-card is-accent">
            <h2 class="doc-h2">${escapeHtml(a.disambiguationTitle)}</h2>
            <p class="doc-p">${escapeHtml(a.disambiguationBody)}</p>
          </article>

          <article id="identitas-resmi" class="doc-card">
            <h2 class="doc-h2">${escapeHtml(c.developerLabel)}</h2>
            <dl class="identity-kv-grid">
              <div class="identity-kv">
                <dt>${escapeHtml(c.appLabel)}</dt>
                <dd>${SITE.fullName}</dd>
              </div>
              <div class="identity-kv">
                <dt>${escapeHtml(c.packageLabel)}</dt>
                <dd class="bidi-ltr">${SITE.playStorePackage}</dd>
              </div>
              <div class="identity-kv">
                <dt>${escapeHtml(c.developerLabel)}</dt>
                <dd class="bidi-ltr">${SITE.developerName}</dd>
              </div>
              <div class="identity-kv">
                <dt>${escapeHtml(c.emailLabel)}</dt>
                <dd><a href="mailto:${SITE.supportEmail}" class="context-link bidi-ltr">${SITE.supportEmail}</a></dd>
              </div>
            </dl>
            <div class="subpage-crosslinks mt-6">
              <a href="${contactHref}" class="crosslink-pill">
                ${ICONS.headphones}
                <span>${escapeHtml(dict.footer.links.contactPage)}</span>
                ${ICONS.arrowRight}
              </a>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>`;
}

export function renderContactPage({ locale, dict }) {
  const homeHref = buildLocalePath(locale.code, '');
  const helpHref = buildLocalePath(locale.code, 'help');
  const deleteHref = buildLocalePath(locale.code, 'delete-account');
  const trust = getTrustContent(locale.code);
  const ct = trust.contact;
  const c = trust.common;
  const hero = pickLocalizedHero(locale, dict, 'contact', ct.heroTitle, ct.heroDesc);

  return `
  <section class="subpage-hero">
    <div class="container">
      <div class="subpage-hero-grid">
        <div class="subpage-hero-copy">
          <a href="${homeHref}" class="back-link">${ICONS.arrowRight}<span>${escapeHtml(dict.subpages.backHome)}</span></a>
          <p class="eyebrow-text">${escapeHtml(ct.eyebrow)}</p>
          <h1 class="subpage-title">${escapeHtml(hero.title)}</h1>
          <p class="subpage-desc">${escapeHtml(hero.desc)}</p>
          <div class="hero-actions mt-6">
            <a href="${helpHref}" class="btn btn-primary">
              ${ICONS.helpCircle}
              <span>${escapeHtml(c.openHelpCenter)}</span>
            </a>
            <a href="${deleteHref}" class="btn btn-secondary">
              ${ICONS.userX}
              <span>${escapeHtml(c.openDeletionPortal)}</span>
            </a>
          </div>
        </div>
        ${renderPublisherContextCard({
          badge: ct.contextBadge,
          note: ct.contextNote,
          c
        })}
      </div>
    </div>
  </section>

  <section class="section section-tinted">
    <div class="container">
      <div class="contact-grid">
        ${ct.cards
          .map(
            (card) => `<a href="${escapeHtml(card.href)}" ${card.external ? 'target="_blank" rel="noopener noreferrer"' : ''} class="channel-card contact-card">
              <div class="guide-card-head">
                <div class="channel-icon">${ICONS[card.icon] || ICONS.mail}</div>
                <span class="story-tag guide-tag">${escapeHtml(card.tag)}</span>
              </div>
              <h2 class="channel-title">${escapeHtml(card.title)}</h2>
              <p class="channel-handle bidi-ltr">${escapeHtml(card.handle)}</p>
              <p class="channel-desc">${escapeHtml(card.desc)}</p>
              <span class="channel-cta">
                <span>${escapeHtml(card.cta)}</span>
                ${ICONS.arrowUpRight}
              </span>
            </a>`
          )
          .join('')}
      </div>

      <article class="doc-card mt-12">
        <h2 class="doc-h2">${escapeHtml(ct.slaTitle)}</h2>
        <ul class="check-list doc-bullets">
          ${ct.slaPoints
            .map((pt) => `<li><span class="check-icon">${ICONS.check}</span><span>${escapeHtml(pt)}</span></li>`)
            .join('')}
        </ul>
      </article>
    </div>
  </section>`;
}

export function renderTermsPage({ locale, dict }) {
  const homeHref = buildLocalePath(locale.code, '');
  const privacyHref = buildLocalePath(locale.code, 'privacy');
  const deleteHref = buildLocalePath(locale.code, 'delete-account');
  const trust = getTrustContent(locale.code);
  const t = trust.terms;
  const c = trust.common;
  const hero = pickLocalizedHero(locale, dict, 'terms', t.heroTitle, t.heroDesc);

  return `
  <section class="subpage-hero">
    <div class="container">
      <div class="subpage-hero-grid">
        <div class="subpage-hero-copy">
          <a href="${homeHref}" class="back-link">${ICONS.arrowRight}<span>${escapeHtml(dict.subpages.backHome)}</span></a>
          <p class="eyebrow-text">${escapeHtml(t.eyebrow)}</p>
          <h1 class="subpage-title">${escapeHtml(hero.title)}</h1>
          <p class="subpage-desc">${escapeHtml(hero.desc)}</p>
          <div class="hero-actions mt-6">
            <a href="${privacyHref}" class="btn btn-primary">
              ${ICONS.fileText}
              <span>${escapeHtml(c.openPrivacy)}</span>
            </a>
            <a href="${deleteHref}" class="btn btn-secondary">
              ${ICONS.userX}
              <span>${escapeHtml(c.openDeletionPortal)}</span>
            </a>
          </div>
        </div>
        ${renderPublisherContextCard({
          badge: t.contextBadge,
          note: t.contextNote,
          c
        })}
      </div>
    </div>
  </section>

  <section class="section section-tinted">
    <div class="container">
      <div class="doc-layout">
        ${renderDocToc(t.toc, c.tocHeading)}

        <div class="doc-main">
          ${t.sections
            .map(
              (sec) => `<article id="${escapeHtml(sec.id)}" class="doc-card">
                <h2 class="doc-h2">${escapeHtml(sec.heading)}</h2>
                ${sec.paragraphs.map((para) => `<p class="doc-p">${escapeHtml(para)}</p>`).join('')}
                ${renderDocCallout(sec.callout)}
              </article>`
            )
            .join('')}
        </div>
      </div>
    </div>
  </section>`;
}
