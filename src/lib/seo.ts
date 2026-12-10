import type { Metadata } from 'next';
import { media } from '@/content/media';
import { site } from '@/content/site';
import { locales, type Locale } from '@/lib/i18n';
import type { Dictionary } from '@/types/content';

/** Page <head> tags: title, description, canonical + language alternates, social previews. */
export function buildMetadata(locale: Locale, t: Dictionary): Metadata {
  return {
    metadataBase: new URL(site.url),
    title: t.meta.title,
    description: t.meta.description,
    keywords: t.meta.keywords,
    alternates: {
      canonical: `/${locale}`,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}`])), 'x-default': '/en' },
    },
    openGraph: {
      type: 'website',
      siteName: t.meta.title,
      title: t.meta.title,
      description: t.meta.description,
      locale: locale === 'ar' ? 'ar_SA' : 'en_US',
      url: `/${locale}`,
      images: [{ url: media.hero.poster, width: 1920, height: 1080, alt: t.meta.title }],
    },
    twitter: { card: 'summary_large_image', title: t.meta.title, description: t.meta.description },
    robots: { index: true, follow: true },
  };
}

/** schema.org data so search engines understand this is a dental and beauty clinic. */
export function buildJsonLd(locale: Locale, t: Dictionary) {
  return {
    '@context': 'https://schema.org',
    '@type': ['MedicalClinic', 'Dentist', 'BeautySalon'],
    name: t.meta.title,
    description: t.meta.description,
    url: `${site.url}/${locale}`,
    image: `${site.url}${media.hero.poster}`,
    telephone: site.contact.phone,
    address: t.visit.address.value,
    medicalSpecialty: ['Dentistry', 'Dermatology'],
    sameAs: [site.instagram.url],
    inLanguage: locale,
  };
}
