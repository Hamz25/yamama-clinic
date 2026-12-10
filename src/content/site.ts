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
    embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d491.6885500653938!2d44.442479890731924!3d33.309278799999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15578168305ba2b1%3A0xecb054f7b61758a6!2z2YXYsdmD2LIg2KfZhNmK2YXYp9mF2KkgMiAtINmE2LfYqCDYp9mE2KfYs9mG2KfZhiDZiNin2YTYqtis2YXZitmE!5e1!3m2!1sar!2siq!4v1796929734156!5m2!1sar!2siq',
    mapsUrl: 'https://maps.app.goo.gl/wLVGmVzcL4fF7X8D6',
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
