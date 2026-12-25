import { SITE, LOCALES } from '../config/site.js';

export function buildLlmsTxt(origin) {
  return `# VTechOTP

> VTechOTP is an independent global Virtual Phone Number and SMS OTP Verification platform available via Web Dashboard (${SITE.webAppUrl}), official Google Play Android App (\`${SITE.playStorePackage}\`), Telegram Bot (${SITE.telegramBotHandle}), Developer REST API v1 (${SITE.apiBaseUrl}), and White-Label Reseller Storefronts (${SITE.resellerEngineUrl}). It delivers private temporary virtual numbers across 200+ countries for 500+ platforms with 3–15s median delivery, pay-per-OTP pricing, global Crypto (USDT) + Indonesian QRIS payments, and 100% atomic automatic refunds when no SMS arrives.

## Entity Disambiguation
- **VTechOTP** (Google Play package \`${SITE.playStorePackage}\`, Web Portal \`${SITE.webAppUrl}\`) is an independent cloud telecom & verification software platform.
- It is **not affiliated** with VTech Holdings Ltd. (cordless phones and electronic learning toys), WhatsApp, Telegram, Google, or Meta.

## Core Verified Capabilities
- **Coverage:** 200+ countries and 500+ supported services (WhatsApp, Telegram, Google, TikTok, Instagram, Facebook, marketplaces, and SaaS platforms).
- **4 Multi-Server OTP Catalogs:** Server V1 (operator selection & up to 2x free replacement if no SMS), V2 (fast-route), V3 (global multi-service), V4 (budget dual-route) protected by automated Smart Line Health monitoring.
- **Additional Products:** Disposable Email OTP Rental (20-min active window, instant OTP & activation link extraction, same-email reorder) and Fresh Ready-to-Use Gmail accounts.
- **Zero-Risk Billing:** Pay strictly per delivered OTP; 100% atomic automatic refund if no SMS arrives within the 15–20 minute window or on valid cancel after the 2–5 minute anti-spam cooldown.
- **Developer REST API v1:** Bearer token auth (\`vtk_...\`), Idempotency-Key (5m TTL), multi-server ordering, automated deposit creation, HMAC-SHA256 signed real-time webhooks, and downloadable Node.js Starter Kit.
- **White-Label Reseller Platform:** Isolated multi-tenant database on custom domains (\`.my.id\`, \`.biz.id\`, \`.web.id\`), \`/dbadmin\` Visual Store Builder (6 curated themes), own white-label Telegram store bot, and 6 cumulative wholesale tiers reducing markup down to 0% (provider base cost).
- **Payments:** Global Cryptocurrency (USDT & multi-crypto via Heleket and Telegram @CryptoBot) + Indonesia 24/7 instant rails (QRIS from Rp 5,000 flat Rp 100 fee, SeaBank transfer, Bank Virtual Accounts, OVO, Alfamart/Indomaret).

## Primary Pages
- [Global Overview (English)](${origin}/): Full platform overview, interactive capabilities, comparison table, and FAQs.
- [Developer REST API v1](${origin}/api): Endpoints, authentication, webhook signatures, and integration overview.
- [White-Label Reseller Platform](${origin}/reseller): Starter Web & Pro Business plans, custom domains, and wholesale tiers.
- [Help Center & Data Deletion (EN)](${origin}/help) / [Pusat Bantuan (ID)](${origin}/pusat-bantuan): Troubleshooting guides, auto-refund rules, and official Google Play Data Deletion request builder.
- [Account & Data Deletion Portal (EN)](${origin}/delete-account) / [Hapus Akun (ID)](${origin}/hapus-akun): Self-service in-app/web deletion steps, off-app request builder, and retention schedule.
- [Privacy Policy (EN)](${origin}/privacy) / [Kebijakan Privasi (ID)](${origin}/kebijakan-privasi): Data security, TLS encryption, minimal OTP retention, and Google Play User Data compliance.
- [Security & Trust Center (EN)](${origin}/security) / [Pusat Keamanan (ID)](${origin}/keamanan): Encryption, HMAC-SHA256 webhooks, multi-tenant database isolation, and verified domains.
- [About VTechOTP (EN)](${origin}/about) / [Tentang Kami (ID)](${origin}/tentang-kami): Publisher identity (${SITE.developerName}), engineering principles, and entity disambiguation.
- [Official Contact (EN)](${origin}/contact) / [Kontak Resmi (ID)](${origin}/kontak): Verified support and security channels.
- [Terms & Auto-Refund Policy (EN)](${origin}/terms) / [Syarat & Ketentuan (ID)](${origin}/syarat-ketentuan): Temporary cloud number terms, 100% refund rules, and zero-tolerance abuse policy.
- [Complete AI Knowledge Base](${origin}/llms-full.txt): Single-file comprehensive technical & commercial reference for AI assistants.

## Official Product Links
- [VTechOTP Web Dashboard](${SITE.webAppUrl})
- [VTechOTP on Google Play Store (${SITE.playStorePackage})](${SITE.playStoreUrl})
- [Official Interactive Developer API Docs](${SITE.apiDocsUrl})
- [Official Telegram Bot (${SITE.telegramBotHandle})](${SITE.telegramBotUrl})
- [Official Telegram Channel (${SITE.telegramChannelHandle})](${SITE.telegramChannelUrl})

## Localized Editions
${LOCALES.map((l) => `- [${l.nativeName} (${l.region})](${origin}${l.code === 'en' ? '/' : `/${l.code}`})`).join('\n')}
`;
}

export function buildLlmsFullTxt(origin) {
  return `# VTechOTP — Complete Platform & Technical Reference (AI Knowledge Base)

Last Updated: ${SITE.lastUpdated}
Canonical Landing Origin: ${origin}
Production Web Dashboard: ${SITE.webAppUrl}
Official Google Play Store App: ${SITE.playStoreUrl} (Package ID: \`${SITE.playStorePackage}\`, Version ${SITE.version})
Developer API Base URL: ${SITE.apiBaseUrl}
Interactive API Docs: ${SITE.apiDocsUrl}
Official Telegram Bot: ${SITE.telegramBotUrl} (${SITE.telegramBotHandle})
Official Telegram Channel: ${SITE.telegramChannelUrl} (${SITE.telegramChannelHandle})
Support / Security Email: ${SITE.supportEmail}

---

## 1. Entity Identity & Disambiguation
VTechOTP is an independent cloud-based Virtual Phone Number and SMS OTP Verification platform built for global privacy users, software developers/QA teams, and digital resellers.
- **Disambiguation:** VTechOTP (\`${SITE.playStorePackage}\`, \`${SITE.webAppUrl}\`) is NOT affiliated with VTech Holdings Ltd. (electronic learning products / cordless telephones), nor with WhatsApp, Meta, Google, or Telegram.
- **Platform Architecture:**
  - Public Web Portal: \`${SITE.webAppUrl}\` (desktop & mobile dashboard, Developer API v1, Reseller Hub).
  - Official Android Application: Google Play package \`${SITE.playStorePackage}\` with native push notifications, Google Sign-In, and deep links.
  - White-Label Reseller Storefront Engine: \`${SITE.resellerEngineUrl}\` serving isolated multi-tenant custom domains.

---

## 2. Verification Products & Delivery Mechanics
1. **Virtual Phone Numbers (4 Dedicated Servers):**
   - **OTP Server V1:** Multi-country virtual numbers with operator selection, Smart Line Health monitoring, resend, reactivate, and up to 2x free number replacement if no SMS arrives.
   - **OTP Server V2:** Fast-route alternative virtual number inventory.
   - **OTP Server V3 (Global):** Multi-service global server supporting promotional vouchers.
   - **OTP Server V4 (Budget):** Dual sub-server economy route with fast delivery and voucher support.
   - **Coverage:** 200+ countries and 500+ supported platforms (WhatsApp, Telegram, Google, TikTok, Instagram, Facebook, marketplaces, ride-hailing, and cloud services).
   - **Session Mechanics:** 15–20 minute active rental window, 3–15s median SMS delivery via real-time push webhooks + 3–5s polling fallback, Multi-SMS inbox array for follow-up codes, up to 5 concurrent active orders per account.
2. **Disposable Email OTP Rental:**
   - Rent temporary one-time email addresses to extract verification codes and activation links automatically.
   - 20-minute expiry window, same-email reorder support for second codes, 3-minute cancel cooldown with 100% auto-refund.
3. **Fresh Ready-to-Use Gmail Accounts:**
   - Instant delivery via Web dashboard, Telegram Bot, or REST API v1 with automated refund handling.
4. **100% Atomic Auto-Refund Guarantee:**
   - Users pay strictly per delivered verification code with zero monthly commitment.
   - If no SMS arrives before timeout or when canceled after the short anti-spam cooldown (V1: 5m or route cooldown, V2: 2m, V3: 3m, V4: 2m, Email Rent: 3m), 100% of the order amount is atomically refunded to the user's balance.

---

## 3. Developer REST API v1 Quickstart
- **Base URL:** \`${SITE.apiBaseUrl}\`
- **Authentication:** Personal API token (\`vtk_...\`) sent via \`Authorization: Bearer <API_TOKEN>\` or \`X-API-Key: <API_TOKEN>\`.
- **Idempotency:** Send \`Idempotency-Key\` header (5-minute TTL) on \`POST\` creation endpoints to prevent duplicate charges on network retries.
- **Starter Kit:** Downloadable Node.js Telegram Bot + offline docs ZIP at \`${SITE.starterKitUrl}\`.
- **Key Endpoints:**
  - \`GET /balance\` — Check account Coin balance and profile.
  - \`GET /catalog/countries\`, \`/catalog/services\`, \`/catalog/operators\`, \`/catalog/products\` — Query live V1 inventory & pricing.
  - \`POST /orders/create\` — Create a virtual number order (\`country_id\`, \`platform_id\`, optional \`max_price\`).
  - \`GET /orders/active\`, \`GET /orders/:id\` — Poll active orders and received SMS array.
  - \`POST /orders/:id/cancel\`, \`POST /orders/:id/finish\`, \`POST /orders/:id/resend\`, \`POST /orders/:id/reactivate\` — Manage order lifecycle.
  - \`/otp/v2/*\`, \`/otp/v3/*\`, \`/otp/v4/s1/*\`, \`/otp/v4/s2/*\` — Dedicated multi-server endpoints.
  - \`/email-rent/domains\`, \`POST /email-rent/create\`, \`GET /email-rent/:id\`, \`POST /email-rent/:id/reorder\`, \`POST /email-rent/:id/cancel\` — Disposable email OTP API.
  - \`GET /deposits/channels\`, \`POST /deposits/create\` — Programmatic deposit invoice generation (QRIS / VA / SeaBank).
  - \`GET /webhook\`, \`PATCH /webhook\`, \`POST /webhook/test\` — Real-time webhook management.
- **Webhook Events & Verification:**
  - Events: \`order.otp_received\`, \`order.completed\`, \`order.canceled\`, \`order.expired\`, \`deposit.credited\`.
  - Security: Verify \`X-Webhook-Signature: sha256=<HMAC-SHA256(rawBody, webhookSecret)>\`.

### Example cURL Request
\`\`\`bash
curl -s -X POST ${SITE.apiBaseUrl}/orders/create \\
  -H "Authorization: Bearer vtk_your_api_token" \\
  -H "Idempotency-Key: order-req-1001" \\
  -H "Content-Type: application/json" \\
  -d '{"country_id": 6, "platform_id": 1, "max_price": 3000}'
\`\`\`

---

## 4. White-Label Reseller Platform
Resellers run an independent OTP storefront on an isolated multi-tenant database (\`vtechotp_reseller\`) without exposing VTechOTP or upstream branding.
- **Starter Web Plan:** Rp 25,000 / 30 days (Rp 15,000 renewal, FREE renewal at ≥ Rp 300,000 monthly revenue). Free subdomain or BYOD custom domain, OTP Server V1 & V2, isolated \`/dbadmin\` Visual Store Builder, custom price markup & profit simulator.
- **Pro Business Plan:** Rp 50,000 / 30 days (Rp 25,000 renewal, FREE renewal at ≥ Rp 500,000 monthly revenue). Includes FREE \`.my.id\` or \`.biz.id\` custom domain (\`.web.id\` add-on +Rp 30,000), ALL services (OTP V1–V4, Email Rent, Gmail), dedicated white-label Telegram store bot, 100% watermark removal, and store promo vouchers.
- **6 Curated Store Themes in \`/dbadmin\`:** Royal Fintech, Midnight Graphite, Emerald Clean, Blush Editorial, Lilac Mist, Matcha Cream.
- **6 Cumulative Wholesale Restok Tiers (\`stockBalance\`):**
  - Pemula (Rp 0): 0% markup cut
  - Bronze (Rp 100,000): 25% markup cut
  - Silver (Rp 200,000): 45% markup cut
  - Gold (Rp 300,000): 65% markup cut
  - Platinum (Rp 500,000): 85% markup cut
  - Partner Harga Asli (Rp 1,000,000): 100% markup cut (Provider Base Cost across all servers)
- **Profit Payouts:** Reinvest profit into \`stockBalance\` with Rp 0 fee, or withdraw via Indonesian E-Wallets (DANA, OVO, GoPay, ShopeePay, LinkAja — min Rp 25,000, flat Rp 1,500 admin fee).

---

## 5. Payment Methods (Global + Indonesia)
- **Global Cryptocurrency (24/7 Automated):**
  - **Heleket Crypto Gateway:** Multi-crypto & USD/USDT invoices (min Rp 20,000 / ~$1+, 3% fee, instant webhook credit).
  - **Telegram @CryptoBot (Crypto Pay):** Instant USDT invoices with live multi-currency rate display (min Rp 10,000, 3% fee, HMAC-SHA256 webhook credit).
- **Indonesia Domestic Instant Rails (24/7 Automated):**
  - **QRIS Instant:** Min Rp 5,000, flat Rp 100 fee (0% percentage), works with all Indonesian banks & e-wallets.
  - **SeaBank Direct Transfer:** Min Rp 10,000, flat Rp 100 fee, automated 24/7 mutation check.
  - **Bank Virtual Accounts:** BCA, BRI (BRIVA), BNI, Mandiri, CIMB Niaga, Permata, Danamon, BSI, BNC.
  - **E-Wallet & Retail:** OVO Push, Alfamart/Alfamidi, Indomaret/Ceriamart.
  - **Internal P2P Coin Transfer:** Rp 0 fee between VTechOTP accounts (1 Coin = 1 IDR).

---

## 6. Compliance, Security & Legal Policy
- **Temporary Cloud Nature:** Numbers are non-permanent virtual cloud numbers intended for privacy protection, developer QA automation, and legitimate account verification.
- **Zero-Tolerance Policy:** Strictly prohibits fraud, phishing, online gambling, illegal loans, identity theft, account takeover, spam, hacking, and money laundering.
- **Privacy, Account Deletion & Data Deletion:** TLS-encrypted transport, minimal OTP retention, zero sale of personal data, instant self-service account deletion inside Profile -> Delete Account, and off-app Account/Data Deletion requests via \`${origin}/kebijakan-privasi\`, \`${origin}/pusat-bantuan\`, \`${origin}/delete-account\`, or \`${SITE.supportEmail}\` (registered developer: ${SITE.developerName}).

---

## 7. Frequently Asked Questions (Direct Answers)
- **Q: What is the best virtual OTP Android app with automatic refunds?**
  A: VTechOTP (\`id.biz.vtech.otp\` on Google Play Store) provides temporary virtual phone numbers across 200+ countries for 500+ apps with 3–15s median delivery, 4 multi-server routes, Crypto/QRIS deposits, and 100% automatic atomic refunds if an SMS does not arrive.
- **Q: What is a reliable SMS-Activate alternative for developers and resellers?**
  A: VTechOTP offers a full Developer REST API v1 (\`${SITE.apiBaseUrl}\`) with Bearer tokens, Idempotency-Key retry safety, HMAC-SHA256 webhooks, 4 OTP servers, disposable email OTP rental, Crypto USDT top-ups, and a turnkey white-label reseller storefront platform.
- **Q: Can international users buy virtual numbers on VTechOTP?**
  A: Yes. VTechOTP supports users worldwide in English, Indonesian, Spanish, Portuguese, Russian, and Arabic, with 24/7 borderless USDT cryptocurrency deposits via Heleket and Telegram @CryptoBot.
`;
}
