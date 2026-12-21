import { SITE } from '../config/site.js';
import { buildLocalePath } from '../i18n/index.js';
import { escapeHtml } from './layout.js';
import { ICONS, FLAGS } from './icons.js';

function renderStoryVisual(type) {
  if (type === 'servers') {
    return `<div class="story-card-visual">
      <div class="ui-panel">
        <div class="ui-panel-head">
          <div class="ui-panel-title">
            <span class="status-dot is-green"></span>
            <span>Smart Line Health Monitor</span>
          </div>
          <span class="ui-pill-mono bidi-ltr">4 / 4 ONLINE</span>
        </div>
        <div class="server-list">
          <div class="server-row is-highlighted">
            <div class="server-row-main">
              <div class="server-code bidi-ltr">V1</div>
              <div>
                <div class="server-name">Server V1 — Primary</div>
                <div class="server-sub">Operator select • 2x free replace</div>
              </div>
            </div>
            <span class="health-badge is-good bidi-ltr">99.2%</span>
          </div>
          <div class="server-row">
            <div class="server-row-main">
              <div class="server-code bidi-ltr">V2</div>
              <div>
                <div class="server-name">Server V2 — Fast Route</div>
                <div class="server-sub">Low latency • 120s cancel guard</div>
              </div>
            </div>
            <span class="health-badge is-good bidi-ltr">98.6%</span>
          </div>
          <div class="server-row">
            <div class="server-row-main">
              <div class="server-code bidi-ltr">V3</div>
              <div>
                <div class="server-name">Server V3 — Global Multi</div>
                <div class="server-sub">200+ countries • Voucher ready</div>
              </div>
            </div>
            <span class="health-badge is-good bidi-ltr">98.9%</span>
          </div>
          <div class="server-row">
            <div class="server-row-main">
              <div class="server-code bidi-ltr">V4</div>
              <div>
                <div class="server-name">Server V4 — Dual Budget</div>
                <div class="server-sub">Dual failover • High volume</div>
              </div>
            </div>
            <span class="health-badge is-blue bidi-ltr">ACTIVE</span>
          </div>
        </div>
      </div>
    </div>`;
  }

  if (type === 'refund') {
    return `<div class="story-card-visual">
      <div class="ui-panel">
        <div class="ui-panel-head">
          <div class="ui-panel-title">
            <span class="ui-icon-chip">${ICONS.refreshCcw}</span>
            <span>Atomic Balance Ledger</span>
          </div>
          <span class="ui-pill-green">100% PROTECTED</span>
        </div>
        <div class="ledger-flow">
          <div class="ledger-step">
            <div class="ledger-dot is-blue"></div>
            <div class="ledger-body">
              <div class="ledger-top">
                <span class="ledger-title">Order Created • WhatsApp</span>
                <span class="ledger-time bidi-ltr">00:00</span>
              </div>
              <div class="ledger-meta">Hold escrow for 20:00 active window</div>
            </div>
          </div>
          <div class="ledger-step">
            <div class="ledger-dot is-slate"></div>
            <div class="ledger-body">
              <div class="ledger-top">
                <span class="ledger-title">No SMS Received / User Cancel</span>
                <span class="ledger-time bidi-ltr">02:05</span>
              </div>
              <div class="ledger-meta">Order state transitions cleanly to CANCELED</div>
            </div>
          </div>
          <div class="ledger-step is-final">
            <div class="ledger-dot is-green"></div>
            <div class="ledger-body">
              <div class="ledger-top">
                <span class="ledger-title">Atomic Balance Refunded</span>
                <span class="ledger-amount bidi-ltr">+100%</span>
              </div>
              <div class="ledger-meta">Credited instantly • Zero double-charge risk</div>
            </div>
          </div>
        </div>
      </div>
    </div>`;
  }

  return `<div class="story-card-visual">
    <div class="ui-panel">
      <div class="ui-panel-head">
        <div class="ui-panel-title">
          <span class="ui-icon-chip">${ICONS.mail}</span>
          <span>Disposable Email OTP &amp; Channels</span>
        </div>
        <span class="ui-pill-mono bidi-ltr">20 MIN TTL</span>
      </div>
      <div class="email-preview-box">
        <div class="email-row">
          <span class="email-label">Temp Inbox</span>
          <span class="email-val bidi-ltr">verif.8492@gmail.com</span>
        </div>
        <div class="email-row">
          <span class="email-label">Extracted Code</span>
          <span class="email-otp bidi-ltr">592 841</span>
        </div>
        <div class="email-row">
          <span class="email-label">Activation Link</span>
          <span class="email-badge-ok">Parsed automatically</span>
        </div>
      </div>
      <div class="channel-sync-grid">
        <div class="sync-chip">${ICONS.smartphone}<span>Android App</span></div>
        <div class="sync-chip">${ICONS.globe}<span>Web Portal</span></div>
        <div class="sync-chip">${ICONS.telegram}<span>Telegram Bot</span></div>
        <div class="sync-chip">${ICONS.webhook}<span>REST API v1</span></div>
      </div>
    </div>
  </div>`;
}

export function renderHomeSections({ locale, dict }) {
  const apiHref = buildLocalePath(locale.code, 'api');
  const resellerHref = buildLocalePath(locale.code, 'reseller');
  const m = dict.hero.mockup;

  const codeSnippets = {
    curl: `curl -s -X POST ${SITE.apiBaseUrl}/orders/create \\
  -H "Authorization: Bearer vtk_your_api_token" \\
  -H "Idempotency-Key: req-90481" \\
  -H "Content-Type: application/json" \\
  -d '{
    "country_id": 6,
    "platform_id": 1,
    "max_price": 3000
  }'`,
    node: `const res = await fetch('${SITE.apiBaseUrl}/orders/create', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer vtk_your_api_token',
    'Idempotency-Key': 'req-90481',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({ country_id: 6, platform_id: 1, max_price: 3000 })
});
const order = await res.json();
console.log(order.data.phone_number);`,
    python: `import requests

resp = requests.post(
    "${SITE.apiBaseUrl}/orders/create",
    headers={
        "Authorization": "Bearer vtk_your_api_token",
        "Idempotency-Key": "req-90481",
    },
    json={"country_id": 6, "platform_id": 1, "max_price": 3000},
    timeout=10,
)
print(resp.json()["data"]["phone_number"])`,
    webhook: `import crypto from 'node:crypto';

export function verifyWebhook(rawBody, signatureHeader, secret) {
  const expected = 'sha256=' + crypto
    .createHmac('sha256', secret)
    .update(rawBody)
    .digest('hex');
  return crypto.timingSafeEqual(
    Buffer.from(signatureHeader),
    Buffer.from(expected)
  );
}`
  };

  const simPresets = [
    { key: 'us', codeLabel: 'US', flag: FLAGS.us, service: 'WhatsApp Business', country: 'United States', number: '+1 202-555-0148', code: '749 015', server: 'V1 • Smart Line', timer: '18:42' },
    { key: 'id', codeLabel: 'ID', flag: FLAGS.id, service: 'Telegram', country: 'Indonesia', number: '+62 812-5550-194', code: '482 910', server: 'V3 • Global', timer: '19:15' },
    { key: 'gb', codeLabel: 'UK', flag: FLAGS.gb, service: 'Google / Gmail', country: 'United Kingdom', number: '+44 7700 900412', code: '618 304', server: 'V2 • Fast Route', timer: '17:58' },
    { key: 'ae', codeLabel: 'AE', flag: FLAGS.ae, service: 'WhatsApp', country: 'UAE', number: '+971 50 555 0192', code: '903 527', server: 'V1 • Smart Line', timer: '19:04' }
  ];
  const initialSimIdx = locale.code === 'id' ? 1 : (locale.code === 'ar' ? 3 : 0);
  const initialSim = simPresets[initialSimIdx];

  return `
  <!-- 1. HERO (12-Column Asymmetric Split) -->
  <section class="hero-section">
    <div class="container">
      <div class="hero-grid">
        <div class="hero-copy">
          <div class="eyebrow-pill">
            <span class="status-dot is-blue"></span>
            <span>${escapeHtml(dict.hero.eyebrow)}</span>
          </div>

          <h1 class="hero-title">
            <span class="block">${escapeHtml(dict.hero.titleLine1)}</span>
            <span class="block">${escapeHtml(dict.hero.titleLine2)}</span>
            <span class="block"><span class="brand-gradient-text">${escapeHtml(dict.hero.titleAccent)}</span></span>
          </h1>

          <p class="hero-subtitle">${escapeHtml(dict.hero.subtitle)}</p>

          <div class="hero-actions">
            <a href="${SITE.webAppUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-lg">
              <span>${escapeHtml(dict.hero.primaryCta)}</span>
              ${ICONS.arrowRight}
            </a>
            <a href="${SITE.playStoreUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-lg">
              ${ICONS.playStore}
              <span>${escapeHtml(dict.hero.playCta)}</span>
            </a>
          </div>

          <dl class="hero-metrics">
            ${dict.hero.trustItems
              .map(
                (item) => `<div class="metric-item">
                  <dt class="metric-label">${escapeHtml(item.label)}</dt>
                  <dd class="metric-value bidi-ltr">${escapeHtml(item.value)}</dd>
                </div>`
              )
              .join('')}
          </dl>
        </div>

        <div class="hero-stage">
          <div class="device-stage-wrap">
            <!-- Interactive Hardware Device Preview -->
            <div class="device-frame" data-otp-sim>
              <div class="device-notch" aria-hidden="true"></div>
              <div class="device-screen">
                <div class="device-statusbar bidi-ltr">
                  <span>9:41</span>
                  <span class="device-brand-mini">VTechOTP v${SITE.version}</span>
                </div>

                <div class="device-app-header">
                  <div>
                    <div class="device-app-title">${escapeHtml(m.headerTitle)}</div>
                    <div class="device-server-chip" data-sim-server>${escapeHtml(initialSim.server)}</div>
                  </div>
                  <span class="device-live-badge">
                    <span class="status-dot is-green"></span>
                    <span>${escapeHtml(m.statusDone)}</span>
                  </span>
                </div>

                <!-- Interactive Country / Service Selector -->
                <div class="sim-tabs" role="tablist" aria-label="${escapeHtml(m.switchHint)}">
                  ${simPresets
                    .map(
                      (p, idx) => `<button type="button" class="sim-tab${idx === initialSimIdx ? ' is-active' : ''}" role="tab" aria-selected="${idx === initialSimIdx ? 'true' : 'false'}"
                    data-sim-preset="${idx}"
                    data-service="${escapeHtml(p.service)}"
                    data-country="${escapeHtml(p.country)}"
                    data-number="${escapeHtml(p.number)}"
                    data-code="${escapeHtml(p.code)}"
                    data-server="${escapeHtml(p.server)}"
                    data-timer="${escapeHtml(p.timer)}">
                    ${p.flag}<span>${p.codeLabel}</span>
                  </button>`
                    )
                    .join('')}
                </div>

                <div class="sim-number-card" aria-live="polite">
                  <div class="sim-service-row">
                    <span class="sim-service-name" data-sim-service>${escapeHtml(initialSim.service)}</span>
                    <span class="sim-country-name" data-sim-country>${escapeHtml(initialSim.country)}</span>
                  </div>
                  <div class="sim-phone bidi-ltr" data-sim-number>${escapeHtml(initialSim.number)}</div>
                  <div class="sim-meta-row">
                    <span>${escapeHtml(m.timerLabel)}</span>
                    <span class="sim-timer bidi-ltr" data-sim-timer>${escapeHtml(initialSim.timer)}</span>
                  </div>
                </div>

                <div class="sim-otp-box" aria-live="polite">
                  <div class="sim-otp-label">${escapeHtml(m.codeLabel)}</div>
                  <div class="sim-otp-row">
                    <span class="sim-otp-code bidi-ltr" data-sim-code>${escapeHtml(initialSim.code)}</span>
                    <button type="button" class="sim-copy-btn" data-copy-otp data-label-default="${escapeHtml(m.copyBtn)}" data-label-copied="${escapeHtml(m.copiedBtn)}">
                      ${ICONS.copy}
                      <span>${escapeHtml(m.copyBtn)}</span>
                    </button>
                  </div>
                </div>

                <div class="sim-footer-note">
                  ${ICONS.shieldCheck}
                  <span>${escapeHtml(m.refundNote)}</span>
                </div>
              </div>
            </div>

            <!-- Precision Two-Column Trust Strip (Zero overlap across all viewports) -->
            <div class="stage-highlights">
              <div class="stage-card">
                <div class="float-icon is-blue">${ICONS.shieldCheck}</div>
                <div>
                  <div class="float-title">${escapeHtml(m.floatingHealthTitle)}</div>
                  <div class="float-desc">${escapeHtml(m.floatingHealthDesc)}</div>
                </div>
              </div>
              <div class="stage-card">
                <div class="float-icon is-green">${ICONS.refreshCcw}</div>
                <div>
                  <div class="float-title">${escapeHtml(m.floatingRefundTitle)}</div>
                  <div class="float-desc">${escapeHtml(m.floatingRefundDesc)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 2. ENTITY SUMMARY BAND (AIO / GEO Ground-Truth Block) -->
  <section id="entity-summary" class="entity-band">
    <div class="container">
      <div class="entity-card">
        <div class="entity-label">
          ${ICONS.layers}
          <span>${escapeHtml(dict.entitySummary.badge)}</span>
        </div>
        <p class="entity-text">${escapeHtml(dict.entitySummary.text)}</p>
      </div>
    </div>
  </section>

  <!-- 3. ALTERNATING EDITORIAL FEATURE STORIES -->
  <section id="platform" class="section">
    <div class="container">
      <div class="section-header">
        <p class="eyebrow-text">${escapeHtml(dict.stories.eyebrow)}</p>
        <h2 class="section-title">${escapeHtml(dict.stories.heading)}</h2>
        <p class="section-subtitle">${escapeHtml(dict.stories.subheading)}</p>
      </div>

      <div class="stories-stack">
        ${dict.stories.items
          .map(
            (story, idx) => `<article class="story-row${idx % 2 === 1 ? ' is-reversed' : ''}">
              <div class="story-copy">
                <span class="story-tag">${escapeHtml(story.tag)}</span>
                <h3 class="story-title">${escapeHtml(story.title)}</h3>
                <p class="story-desc">${escapeHtml(story.desc)}</p>
                <ul class="check-list">
                  ${story.bullets
                    .map((b) => `<li><span class="check-icon">${ICONS.check}</span><span>${escapeHtml(b)}</span></li>`)
                    .join('')}
                </ul>
              </div>
              <div class="story-visual-col">
                ${renderStoryVisual(story.visualType, dict)}
              </div>
            </article>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <!-- 4. USE-CASE EDITORIAL PHOTOGRAPHY CARDS -->
  <section class="section section-tinted">
    <div class="container">
      <div class="section-header">
        <p class="eyebrow-text">${escapeHtml(dict.useCases.eyebrow)}</p>
        <h2 class="section-title">${escapeHtml(dict.useCases.heading)}</h2>
        <p class="section-subtitle">${escapeHtml(dict.useCases.subheading)}</p>
      </div>

      <div class="editorial-grid">
        ${dict.useCases.cards
          .map((card) => {
            const href =
              card.hrefType === 'play'
                ? SITE.playStoreUrl
                : card.hrefType === 'api'
                  ? apiHref
                  : resellerHref;
            const external = card.hrefType === 'play';
            const simPresets = [
    { key: 'us', codeLabel: 'US', flag: FLAGS.us, service: 'WhatsApp Business', country: 'United States', number: '+1 202-555-0148', code: '749 015', server: 'V1 • Smart Line', timer: '18:42' },
    { key: 'id', codeLabel: 'ID', flag: FLAGS.id, service: 'Telegram', country: 'Indonesia', number: '+62 812-5550-194', code: '482 910', server: 'V3 • Global', timer: '19:15' },
    { key: 'gb', codeLabel: 'UK', flag: FLAGS.gb, service: 'Google / Gmail', country: 'United Kingdom', number: '+44 7700 900412', code: '618 304', server: 'V2 • Fast Route', timer: '17:58' },
    { key: 'ae', codeLabel: 'AE', flag: FLAGS.ae, service: 'WhatsApp', country: 'UAE', number: '+971 50 555 0192', code: '903 527', server: 'V1 • Smart Line', timer: '19:04' }
  ];
  const initialSimIdx = locale.code === 'id' ? 1 : (locale.code === 'ar' ? 3 : 0);
  const initialSim = simPresets[initialSimIdx];

  return `<article class="editorial-card">
              <div class="editorial-media">
                <img src="${card.image}" alt="${escapeHtml(card.alt)}" width="1344" height="756" loading="lazy" decoding="async">
              </div>
              <div class="editorial-body">
                <span class="editorial-tag">${escapeHtml(card.tag)}</span>
                <h3 class="editorial-title">${escapeHtml(card.title)}</h3>
                <p class="editorial-desc">${escapeHtml(card.desc)}</p>
                <a href="${href}" ${external ? 'target="_blank" rel="noopener noreferrer"' : ''} class="inline-action-link">
                  <span>${escapeHtml(card.linkText)}</span>
                  ${ICONS.arrowRight}
                </a>
              </div>
            </article>`;
          })
          .join('')}
      </div>
    </div>
  </section>

  <!-- 5. ARCHITECTURAL OBSIDIAN DEVELOPER API v1 BAND -->
  <section id="developer-api" class="section section-obsidian">
    <div class="container">
      <div class="api-grid">
        <div class="api-copy">
          <p class="eyebrow-text is-light">${escapeHtml(dict.apiShowcase.eyebrow)}</p>
          <h2 class="section-title is-light">${escapeHtml(dict.apiShowcase.heading)}</h2>
          <p class="section-subtitle is-light">${escapeHtml(dict.apiShowcase.desc)}</p>

          <dl class="api-spec-grid">
            ${dict.apiShowcase.highlights
              .map(
                (h) => `<div class="api-spec-item">
                  <dt class="api-spec-label">${escapeHtml(h.label)}</dt>
                  <dd class="api-spec-val bidi-ltr">${escapeHtml(h.value)}</dd>
                </div>`
              )
              .join('')}
          </dl>

          <div class="api-actions">
            <a href="${apiHref}" class="btn btn-primary">
              <span>${escapeHtml(dict.apiShowcase.ctaPrimary)}</span>
              ${ICONS.arrowRight}
            </a>
            <a href="${SITE.starterKitUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-dark-outline">
              ${ICONS.terminal}
              <span>${escapeHtml(dict.apiShowcase.ctaSecondary)}</span>
            </a>
          </div>
        </div>

        <div class="code-window" data-code-tabs>
          <div class="code-window-bar">
            <div class="code-tabs" role="tablist" aria-label="Code Examples">
              <button type="button" id="tab-curl" class="code-tab is-active" role="tab" aria-selected="true" aria-controls="panel-curl" data-tab="curl">cURL</button>
              <button type="button" id="tab-node" class="code-tab" role="tab" aria-selected="false" aria-controls="panel-node" data-tab="node">Node.js</button>
              <button type="button" id="tab-python" class="code-tab" role="tab" aria-selected="false" aria-controls="panel-python" data-tab="python">Python</button>
              <button type="button" id="tab-webhook" class="code-tab" role="tab" aria-selected="false" aria-controls="panel-webhook" data-tab="webhook">Webhook HMAC</button>
            </div>
            <button type="button" class="code-copy-btn" data-copy-code data-label-default="${escapeHtml(dict.apiShowcase.copyLabel)}" data-label-copied="${escapeHtml(dict.apiShowcase.copiedLabel)}">
              ${ICONS.copy}
              <span>${escapeHtml(dict.apiShowcase.copyLabel)}</span>
            </button>
          </div>
          <div class="code-panels">
            <pre id="panel-curl" role="tabpanel" aria-labelledby="tab-curl" class="code-pre is-active bidi-ltr" data-panel="curl"><code>${escapeHtml(codeSnippets.curl)}</code></pre>
            <pre id="panel-node" role="tabpanel" aria-labelledby="tab-node" class="code-pre bidi-ltr" data-panel="node" hidden><code>${escapeHtml(codeSnippets.node)}</code></pre>
            <pre id="panel-python" role="tabpanel" aria-labelledby="tab-python" class="code-pre bidi-ltr" data-panel="python" hidden><code>${escapeHtml(codeSnippets.python)}</code></pre>
            <pre id="panel-webhook" role="tabpanel" aria-labelledby="tab-webhook" class="code-pre bidi-ltr" data-panel="webhook" hidden><code>${escapeHtml(codeSnippets.webhook)}</code></pre>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 6. WHITE-LABEL RESELLER ECOSYSTEM -->
  <section id="reseller" class="section">
    <div class="container">
      <div class="reseller-layout">
        <div class="reseller-intro">
          <p class="eyebrow-text">${escapeHtml(dict.resellerSection.eyebrow)}</p>
          <h2 class="section-title">${escapeHtml(dict.resellerSection.heading)}</h2>
          <p class="section-subtitle">${escapeHtml(dict.resellerSection.desc)}</p>

          <div class="wholesale-box">
            <div class="wholesale-head">
              <span class="ui-icon-chip">${ICONS.store}</span>
              <h3 class="wholesale-title">${escapeHtml(dict.resellerSection.wholesaleTitle)}</h3>
            </div>
            <p class="wholesale-desc">${escapeHtml(dict.resellerSection.wholesaleDesc)}</p>
            <div class="tier-pills bidi-ltr" aria-label="Wholesale Tiers">
              <span class="tier-pill">Bronze 25%</span>
              <span class="tier-pill">Silver 45%</span>
              <span class="tier-pill">Gold 65%</span>
              <span class="tier-pill">Platinum 85%</span>
              <span class="tier-pill is-highlight">Partner 100%</span>
            </div>
          </div>

          <a href="${resellerHref}" class="inline-action-link mt-6">
            <span>${escapeHtml(dict.resellerSection.cta)}</span>
            ${ICONS.arrowRight}
          </a>
        </div>

        <div class="plans-grid">
          ${dict.resellerSection.plans
            .map(
              (plan, idx) => `<div class="plan-card${idx === 1 ? ' is-featured' : ''}">
                <div class="plan-top">
                  <div class="plan-name-row">
                    <h3 class="plan-name">${escapeHtml(plan.name)}</h3>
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
      </div>
    </div>
  </section>

  <!-- 7. GLOBAL & DOMESTIC PAYMENTS -->
  <section id="payments" class="section section-tinted">
    <div class="container">
      <div class="section-header">
        <p class="eyebrow-text">${escapeHtml(dict.payments.eyebrow)}</p>
        <h2 class="section-title">${escapeHtml(dict.payments.heading)}</h2>
        <p class="section-subtitle">${escapeHtml(dict.payments.desc)}</p>
      </div>

      <div class="payments-split">
        <div class="payment-pillar-card">
          <div class="payment-pillar-head">
            <img src="/assets/payments/usdt.svg" alt="USDT Cryptocurrency" width="38" height="38" loading="lazy">
            <div>
              <h3 class="pillar-title">${escapeHtml(dict.payments.globalTitle)}</h3>
              <p class="pillar-sub bidi-ltr">USDT • Heleket • @CryptoBot</p>
            </div>
          </div>
          <p class="pillar-desc">${escapeHtml(dict.payments.globalDesc)}</p>
        </div>

        <div class="payment-pillar-card">
          <div class="payment-pillar-head">
            <img src="/assets/payments/qris.png" alt="QRIS Indonesia" width="82" height="30" class="qris-mark" loading="lazy">
            <img src="/assets/payments/seabank.svg" alt="SeaBank" width="34" height="34" loading="lazy">
            <div>
              <h3 class="pillar-title">${escapeHtml(dict.payments.localTitle)}</h3>
              <p class="pillar-sub bidi-ltr">QRIS • SeaBank • BCA / BRI / BNI / Mandiri</p>
            </div>
          </div>
          <p class="pillar-desc">${escapeHtml(dict.payments.localDesc)}</p>
        </div>
      </div>

      <div class="payment-badges-grid">
        ${dict.payments.badges
          .map(
            (b) => `<div class="payment-mini-card">
              <div class="payment-mini-icon">${ICONS.creditCard}</div>
              <div>
                <div class="payment-mini-title">${escapeHtml(b.title)}</div>
                <div class="payment-mini-sub">${escapeHtml(b.sub)}</div>
              </div>
            </div>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <!-- 8. COMPARISON TABLE (Structured AIO & Buyer Clarity) -->
  <section id="comparison" class="section">
    <div class="container">
      <div class="section-header">
        <p class="eyebrow-text">${escapeHtml(dict.comparison.eyebrow)}</p>
        <h2 class="section-title">${escapeHtml(dict.comparison.heading)}</h2>
        <p class="section-subtitle">${escapeHtml(dict.comparison.desc)}</p>
      </div>

      <div class="table-wrap">
        <table class="compare-table">
          <thead>
            <tr>
              ${dict.comparison.columns
                .map((col, idx) => `<th scope="col" class="${idx === 1 ? 'col-highlight' : ''}">${escapeHtml(col)}</th>`)
                .join('')}
            </tr>
          </thead>
          <tbody>
            ${dict.comparison.rows
              .map(
                (row) => `<tr>
                  <th scope="row">${escapeHtml(row[0])}</th>
                  <td class="col-highlight"><span class="cell-good">${ICONS.check}<span>${escapeHtml(row[1])}</span></span></td>
                  <td>${escapeHtml(row[2])}</td>
                  <td>${escapeHtml(row[3])}</td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <!-- 9. THREE-STEP HOW IT WORKS -->
  <section id="how-it-works" class="section section-tinted">
    <div class="container">
      <div class="section-header">
        <p class="eyebrow-text">${escapeHtml(dict.howItWorks.eyebrow)}</p>
        <h2 class="section-title">${escapeHtml(dict.howItWorks.heading)}</h2>
      </div>

      <ol class="steps-grid">
        ${dict.howItWorks.steps
          .map(
            (step) => `<li class="step-card">
              <span class="step-num bidi-ltr">${escapeHtml(step.num)}</span>
              <h3 class="step-title">${escapeHtml(step.title)}</h3>
              <p class="step-desc">${escapeHtml(step.desc)}</p>
            </li>`
          )
          .join('')}
      </ol>
    </div>
  </section>

  <!-- 10. ASYMMETRIC SPLIT FAQ -->
  <section id="faq" class="section">
    <div class="container">
      <div class="faq-layout">
        <div class="faq-sidebar">
          <p class="eyebrow-text">${escapeHtml(dict.faq.eyebrow)}</p>
          <h2 class="section-title">${escapeHtml(dict.faq.heading)}</h2>
          <div class="faq-quick-card">
            <div class="faq-quick-row">
              <img src="/assets/brand/logo.png" alt="${SITE.brandName}" width="36" height="36" class="brand-logo" loading="lazy">
              <div>
                <div class="faq-quick-title">${SITE.brandName} Android</div>
                <div class="faq-quick-sub bidi-ltr">${SITE.playStorePackage}</div>
              </div>
            </div>
            <a href="${SITE.playStoreUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-full btn-sm">
              ${ICONS.playStore}
              <span>${escapeHtml(dict.hero.playCta)}</span>
            </a>
          </div>
        </div>

        <div class="faq-list">
          ${dict.faq.items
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
      </div>
    </div>
  </section>

  <!-- 11. OFFICIAL CHANNELS -->
  <section class="section section-tinted">
    <div class="container">
      <div class="section-header">
        <p class="eyebrow-text">${escapeHtml(dict.channels.eyebrow)}</p>
        <h2 class="section-title">${escapeHtml(dict.channels.heading)}</h2>
        <p class="section-subtitle">${escapeHtml(dict.channels.desc)}</p>
      </div>

      <div class="channels-grid">
        ${dict.channels.items
          .map(
            (ch) => `<a href="${SITE[ch.hrefKey]}" target="_blank" rel="noopener noreferrer" class="channel-card">
              <div class="channel-icon">${ICONS[ch.icon] || ICONS.globe}</div>
              <h3 class="channel-title">${escapeHtml(ch.title)}</h3>
              <p class="channel-handle bidi-ltr">${escapeHtml(ch.handle)}</p>
              <p class="channel-desc">${escapeHtml(ch.desc)}</p>
              <span class="channel-cta">
                <span>${escapeHtml(ch.cta)}</span>
                ${ICONS.arrowUpRight}
              </span>
            </a>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <!-- 12. ARCHITECTURAL ROYAL-BLUE CTA BANNER -->
  <section class="section">
    <div class="container">
      <div class="cta-banner">
        <div class="cta-banner-copy">
          <h2 class="cta-banner-title">
            <span class="block">${escapeHtml(dict.ctaBanner.titleLine1)}</span>
            <span class="block">${escapeHtml(dict.ctaBanner.titleLine2)}</span>
          </h2>
          <p class="cta-banner-desc">${escapeHtml(dict.ctaBanner.desc)}</p>
        </div>
        <div class="cta-banner-actions">
          <a href="${SITE.webAppUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-white btn-lg">
            <span>${escapeHtml(dict.ctaBanner.primary)}</span>
            ${ICONS.arrowRight}
          </a>
          <a href="${SITE.playStoreUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-banner-ghost btn-lg">
            ${ICONS.playStore}
            <span>${escapeHtml(dict.ctaBanner.secondary)}</span>
          </a>
        </div>
      </div>
    </div>
  </section>`;
}
