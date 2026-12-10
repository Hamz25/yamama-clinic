/** Supported languages. The first one is the default. */
export const locales = ['en', 'ar'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export type Direction = 'ltr' | 'rtl';

const rtlLocales: ReadonlySet<Locale> = new Set<Locale>(['ar']);

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

export function getDirection(locale: Locale): Direction {
  return rtlLocales.has(locale) ? 'rtl' : 'ltr';
}

/** Short label shown in the language switch. */
export const localeLabels: Record<Locale, string> = { en: 'EN', ar: 'عربي' };

/** Name of the cookie that remembers the visitor's last chosen language. */
export const LOCALE_COOKIE = 'NEXT_LOCALE';

/** Picks the best supported locale from an Accept-Language header. */
export function negotiateLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return defaultLocale;
  const ranked = acceptLanguage
    .split(',')
    .map((part) => {
      const [tag = '', q] = part.trim().split(';q=');
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  for (const { tag } of ranked) {
    const base = tag.split('-')[0];
    if (isLocale(base)) return base;
  }
  return defaultLocale;
}
