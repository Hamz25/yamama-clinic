import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { Booking, Hero, Reels, Results, Services, Team, Visit, WhatsNew } from '@/components/sections';
import { getDictionary } from '@/content';
import { sectionIds } from '@/content/site';
import { isLocale } from '@/lib/i18n';
import { getFooterLinks, getNavbarLinks, getServiceLinks } from '@/lib/navigation';
import { buildJsonLd } from '@/lib/seo';
import { notFound } from 'next/navigation';

/**
 * The one-page site. Sections appear in this order; reorder or remove lines here.
 * All text comes from content/locales, all photos and videos from content/media.ts.
 */
export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <Navbar
        locale={locale}
        links={getNavbarLinks(t)}
        bookHref={`#${sectionIds.booking}`}
        labels={{
          home: t.common.home,
          logoAlt: t.common.logoAlt,
          nav: t.common.menu,
          book: t.common.book,
          menu: t.common.menu,
          closeMenu: t.common.closeMenu,
          language: t.common.language,
        }}
      />
      <main id="main">
        <Hero t={t} />
        <WhatsNew t={t} />
        <Results t={t} />
        <Services t={t} />
        <Reels t={t} />
        <Team t={t} />
        <Booking t={t} />
        <Visit t={t} locale={locale} />
      </main>
      <Footer locale={locale} t={t} exploreLinks={getFooterLinks(t)} serviceLinks={getServiceLinks(t)} />
      <script
        type="application/ld+json"
        // JSON built from our own content files, escaped so it cannot close the <script> tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(locale, t)).replace(/</g, '\\u003c') }}
      />
    </>
  );
}
