import { en } from './en.js';
import { id } from './id.js';
import { es } from './es.js';
import { pt } from './pt.js';
import { ru } from './ru.js';
import { ar } from './ar.js';
import { LOCALES, LOCALE_MAP, ID_CANONICAL_SLUGS } from '../config/site.js';

const DICTS = { en, id, es, pt, ru, ar };

export function getLocale(code) {
  const clean = String(code || 'en').toLowerCase().trim();
  return LOCALE_MAP[clean] || LOCALE_MAP.en;
}

export function getDictionary(code) {
  const loc = getLocale(code);
  return DICTS[loc.code] || DICTS.en;
}

export function buildLocalePath(localeCode, slug = '') {
  const cleanSlug = String(slug || '').replace(/^\/+|\/+$/g, '');
  if (localeCode === 'en') {
    return cleanSlug ? `/${cleanSlug}` : '/';
  }
  if (localeCode === 'id' && cleanSlug && ID_CANONICAL_SLUGS[cleanSlug]) {
    return ID_CANONICAL_SLUGS[cleanSlug];
  }
  if (!cleanSlug) return `/${localeCode}`;
  return `/${localeCode}/${cleanSlug}`;
}

export function buildAlternates(origin, slug = '') {
  const alternates = LOCALES.map((loc) => ({
    hreflang: loc.hreflang,
    href: `${origin}${buildLocalePath(loc.code, slug)}`
  }));
  alternates.push({
    hreflang: 'x-default',
    href: `${origin}${buildLocalePath('en', slug)}`
  });
  return alternates;
}

export function detectPreferredLocale(acceptLanguage = '') {
  const header = String(acceptLanguage || '').toLowerCase();
  if (!header) return 'en';
  const parts = header.split(',').map((p) => p.split(';')[0].trim().slice(0, 2));
  for (const p of parts) {
    if (LOCALE_MAP[p]) return p;
  }
  return 'en';
}
