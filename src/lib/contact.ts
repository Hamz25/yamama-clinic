import { site } from '@/content/site';

/** tel: link built from the display number (spaces and dashes removed). */
export const telHref = (): string => `tel:${site.contact.phone.replace(/[^\d+]/g, '')}`;

/** WhatsApp chat link, optionally with a pre-filled message. */
export const whatsappHref = (message?: string): string => {
  const base = `https://wa.me/${site.contact.whatsapp.replace(/\D/g, '')}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
};

/** Link that opens the clinic in Google Maps. */
export const mapsHref = (): string =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.location.mapQuery)}`;

/** Address of the Google Maps embed (no API key needed). */
export const mapEmbedSrc = (locale: string): string =>
  `https://maps.google.com/maps?q=${encodeURIComponent(site.location.mapQuery)}&hl=${locale}&z=${site.location.zoom}&output=embed`;
