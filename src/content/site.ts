/**
 * Clinic details that are the same in every language.
 * Replace every value in [BRACKETS] before going live.
 */
export const site = {
  /** Public address of the site; set NEXT_PUBLIC_SITE_URL in production. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  instagram: {
    handle: 'yamama_beauty',
    url: 'https://www.instagram.com/yamama_beauty/',
  },
  contact: {
    /** Shown as written; the tel: link keeps only digits and "+". */
    phone: '[PHONE]',
    /** International number, digits only, no "+" or leading zeros (e.g. 9665XXXXXXXX). */
    whatsapp: '[WHATSAPP]',
  },
  location: {
    /** What Google Maps searches for: the clinic name and city, or "lat,lng". */
    mapQuery: 'Al Yamama Beauty & Dental Clinic',
    zoom: 15,
  },
} as const;

/** In-page sections. The ids are used as #anchors in the navbar and footer. */
export const sectionIds = {
  top: 'top',
  whatsNew: 'new',
  results: 'results',
  services: 'services',
  reels: 'videos',
  team: 'team',
  booking: 'booking',
  visit: 'visit',
} as const;
export type SectionKey = keyof typeof sectionIds;
