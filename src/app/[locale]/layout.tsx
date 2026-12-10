import '@fontsource/barlow/400.css';
import '@fontsource/barlow/500.css';
import '@fontsource/barlow/600.css';
import '@fontsource/barlow/700.css';
import '@fontsource/tajawal/400.css';
import '@fontsource/tajawal/500.css';
import '@fontsource/tajawal/700.css';
import '@fontsource/tajawal/800.css';
import '../globals.css';

import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary } from '@/content';
import { getDirection, isLocale, locales } from '@/lib/i18n';
import { buildMetadata } from '@/lib/seo';
import { AppProviders } from '@/providers/AppProviders';

/** Only /en and /ar exist; every other first segment is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return buildMetadata(locale, getDictionary(locale));
}

export const viewport: Viewport = {
  themeColor: '#6F2A6C',
  width: 'device-width',
  initialScale: 1,
};

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dir = getDirection(locale);
  const t = getDictionary(locale);

  return (
    <html lang={locale} dir={dir}>
      <body className="min-h-dvh overflow-x-clip">
        {/* Without JavaScript, show content that would otherwise wait for its reveal animation. */}
        <noscript>
          <style>{'[data-reveal]{opacity:1!important;transform:none!important}'}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only z-100 rounded-full bg-plum px-5 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:text-white"
        >
          {t.common.skipToContent}
        </a>
        <AppProviders locale={locale} dir={dir}>
          {children}
        </AppProviders>
      </body>
    </html>
  );
}
