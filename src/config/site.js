export const SITE = {
  brandName: 'VTechOTP',
  fullName: 'VTechOTP — Virtual OTP & SMS Verification',
  developerName: 'DANIEL DWI ADVENTA PUTRA',
  defaultUrl: (process.env.SITE_URL || 'https://vtech.biz.id').replace(/\/+$/, ''),
  webAppUrl: 'https://vtechotp.web.id',
  mobileAppDomainUrl: 'https://app.otp.vtech.biz.id',
  apiBaseUrl: 'https://vtechotp.web.id/api/v1',
  apiDocsUrl: 'https://vtechotp.web.id/docs',
  starterKitUrl: 'https://vtechotp.web.id/downloads/vtechotp-developer-kit.zip',
  playStorePackage: 'id.biz.vtech.otp',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=id.biz.vtech.otp',
  resellerEngineUrl: 'https://real.my.id',
  telegramBotUrl: 'https://t.me/vtechotp_bot',
  telegramBotHandle: '@vtechotp_bot',
  telegramChannelUrl: 'https://t.me/VTechOTP_SMS',
  telegramChannelHandle: '@VTechOTP_SMS',
  whatsappSupportUrl: 'https://wa.me/6282389924037',
  whatsappNumberDisplay: '+62 823-8992-4037',
  supportEmail: 'security@vtechotp.web.id',
  playAppSigningSha256: process.env.PLAY_APP_SIGNING_SHA256 || '',
  themeColor: '#2563EB',
  lastUpdated: '2026-12-25',
  version: '2.33',
  ogImagePath: '/assets/editorial/og-cover.jpg?v=2',
  metrics: {
    countries: '200+',
    services: '500+',
    servers: '4',
    deliveryRange: '3–15s',
    refundRate: '100%'
  }
};

export const LOCALES = [
  { code: 'en', hreflang: 'en', ogLocale: 'en_US', dir: 'ltr', label: 'EN', nativeName: 'English', region: 'Global' },
  { code: 'id', hreflang: 'id', ogLocale: 'id_ID', dir: 'ltr', label: 'ID', nativeName: 'Bahasa Indonesia', region: 'Indonesia' },
  { code: 'es', hreflang: 'es', ogLocale: 'es_ES', dir: 'ltr', label: 'ES', nativeName: 'Español', region: 'España & LatAm' },
  { code: 'pt', hreflang: 'pt', ogLocale: 'pt_BR', dir: 'ltr', label: 'PT', nativeName: 'Português', region: 'Brasil & Global' },
  { code: 'ru', hreflang: 'ru', ogLocale: 'ru_RU', dir: 'ltr', label: 'RU', nativeName: 'Русский', region: 'CIS & Global' },
  { code: 'ar', hreflang: 'ar', ogLocale: 'ar_AR', dir: 'rtl', label: 'AR', nativeName: 'العربية', region: 'MENA' }
];

export const LOCALE_MAP = Object.fromEntries(LOCALES.map((l) => [l.code, l]));

export const PAGE_SLUGS = [
  '',
  'api',
  'reseller',
  'help',
  'delete-account',
  'security',
  'about',
  'contact',
  'privacy',
  'terms'
];

// Native Indonesian top-level canonical URLs (includes exact Google Play Data Safety URLs)
export const ID_CANONICAL_SLUGS = {
  privacy: '/kebijakan-privasi',
  help: '/pusat-bantuan',
  'delete-account': '/hapus-akun',
  terms: '/syarat-ketentuan',
  security: '/keamanan',
  about: '/tentang-kami',
  contact: '/kontak'
};

const SAFE_HOST_RE = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+(?::\d{1,5})?$/i;

export function getOrigin(req) {
  if (process.env.SITE_URL) {
    return process.env.SITE_URL.replace(/\/+$/, '');
  }
  const rawHost = String(req?.headers?.['x-forwarded-host'] || req?.headers?.host || '')
    .split(',')[0]
    .trim();
  if (rawHost && SAFE_HOST_RE.test(rawHost) && !rawHost.startsWith('localhost') && !rawHost.startsWith('127.0.0.1')) {
    const rawProto = String(req?.headers?.['x-forwarded-proto'] || 'https')
      .split(',')[0]
      .trim()
      .toLowerCase();
    const proto = rawProto === 'http' ? 'http' : 'https';
    return `${proto}://${rawHost}`;
  }
  return SITE.defaultUrl;
}
