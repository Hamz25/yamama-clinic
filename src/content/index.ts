import 'server-only';
import type { Locale } from '@/lib/i18n';
import type { Dictionary } from '@/types/content';
import { ar } from './locales/ar';
import { en } from './locales/en';

const dictionaries: Record<Locale, Dictionary> = { en, ar };

/** Returns all the text for one language. Runs on the server only, so the other language never ships to the browser. */
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export { media } from './media';
export { site, sectionIds } from './site';
