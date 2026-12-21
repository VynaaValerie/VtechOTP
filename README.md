# VTechOTP Global Landing Page

Ultra-lightweight, zero-lag **Node.js + Vercel** server-rendered landing portal for **VTechOTP** (`https://vtechotp.web.id` / Google Play `id.biz.vtech.otp`).

## Architecture Highlights
- **Runtime:** Pure Node.js ESM + Express (`compression`) with zero heavy frontend framework hydration (~3 KB vanilla JS).
- **6 Global Languages (`hreflang` + SSR):** English (`en` / `x-default`), Indonesian (`id`), Spanish (`es`), Portuguese (`pt`), Russian (`ru`), and Arabic (`ar` with full `dir="rtl"` CSS Logical Properties & BiDi isolation).
- **Google SEO & Play Store Linking:** Localized JSON-LD `@graph` (`Organization`, `WebSite`, `MobileApplication`, `WebApplication`, `WebPage` + `SpeakableSpecification`, `BreadcrumbList`, `HowTo`, `FAQPage`), multilingual `sitemap.xml`, `robots.txt`, App Links (`al:android:*`), and `/.well-known/assetlinks.json`.
- **AIO / GEO Ready:** Dedicated `/llms.txt` and `/llms-full.txt`, entity-first `#entity-summary`, verifiable comparison tables, and direct-answer FAQ blocks explicitly disambiguating VTechOTP from unrelated brands.
- **Anti-AI-Slop Craft:** Zero emojis anywhere, crisp stroke SVGs, real VTechOTP brand & payment marks, bespoke editorial photography, asymmetric editorial layouts, and balanced typography.

## Local Development

```bash
npm install
npm run dev
# Opens at http://localhost:3080
```

## Automated QA Verification

```bash
npm run check
```

## Vercel Deployment
Deploy this `/workspaces/work/landingpage` directory directly as a standalone Vercel project:
- Optional Environment Variables on Vercel:
  - `SITE_URL` — Canonical landing domain (e.g. `https://vtechotp.web.id` or your dedicated landing domain).
  - `PLAY_APP_SIGNING_SHA256` — Google Play Console App Signing SHA-256 fingerprint for `/.well-known/assetlinks.json`.
