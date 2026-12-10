import { Container, Icon, LanguageSwitch, Logo } from '@/components/elements';
import { site } from '@/content/site';
import { telHref, whatsappHref } from '@/lib/contact';
import type { Locale } from '@/lib/i18n';
import type { Dictionary } from '@/types/content';
import type { NavLink } from './Navbar';

interface FooterProps {
  locale: Locale;
  t: Dictionary;
  exploreLinks: NavLink[];
  serviceLinks: NavLink[];
}

const social =
  'inline-flex size-11 items-center justify-center rounded-full border-[1.5px] border-white/40 text-white hover:bg-white/10 hover:text-white';
const listLink = 'inline-block py-1.25 text-base text-on-plum hover:text-white';

/** Plum footer: about + social, links to every section, services, contact, then copyright and language. */
export function Footer({ locale, t, exploreLinks, serviceLinks }: FooterProps) {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-plum text-on-plum">
      <Container className="grid grid-cols-2 gap-x-8 gap-y-10 pt-16 pb-10 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div className="col-span-2 flex flex-col items-start gap-4.5 sm:col-span-1">
          <Logo tone="white" title={t.common.logoAlt} className="w-30" />
          <p className="max-w-72 text-base leading-relaxed">{t.footer.about}</p>
          <div className="flex gap-2.5">
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className={social}
            >
              <Icon name="instagram" size={18} />
            </a>
            <a
              href={whatsappHref(t.common.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className={social}
            >
              <Icon name="whatsapp" size={18} />
            </a>
            <a href={telHref()} aria-label={t.visit.phone} className={social}>
              <Icon name="phone" size={18} />
            </a>
          </div>
        </div>

        <nav aria-label={t.footer.explore}>
          <h3 className="mb-3.5 text-[17px] font-bold text-white">{t.footer.explore}</h3>
          <ul>
            {exploreLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={listLink}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t.footer.services}>
          <h3 className="mb-3.5 text-[17px] font-bold text-white">{t.footer.services}</h3>
          <ul>
            {serviceLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className={listLink}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 sm:col-span-1">
          <h3 className="mb-3.5 text-[17px] font-bold text-white">{t.footer.contact}</h3>
          <address className="flex flex-col items-start gap-3 text-base leading-normal not-italic">
            <span className="flex gap-2">
              <Icon name="pin" size={18} className="mt-0.5" />
              {t.visit.address.value}
            </span>
            <span className="flex gap-2">
              <Icon name="clock" size={18} className="mt-0.5" />
              {t.visit.hours.value}
            </span>
            <a href={telHref()} dir="ltr" className="flex gap-2 text-on-plum hover:text-white">
              <Icon name="phone" size={18} className="mt-0.5" />
              {site.contact.phone}
            </a>
            <a
              href={whatsappHref(t.common.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 font-bold text-plum hover:bg-on-plum-soft hover:text-plum"
            >
              <Icon name="whatsapp" size={18} />
              {t.visit.whatsapp}
            </a>
          </address>
        </div>
      </Container>

      <div className="border-t border-white/18">
        <Container className="flex flex-wrap items-center justify-between gap-3.5 py-4.5 text-sm">
          <span>
            © {year} {t.footer.rights}
          </span>
          <div className="flex items-center gap-4">
            <LanguageSwitch current={locale} label={t.common.language} light />
            <a
              href="#top"
              className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-on-plum hover:text-white"
            >
              {t.footer.backToTop}
              <Icon name="arrowUp" size={16} strokeWidth={2.2} />
            </a>
          </div>
        </Container>
      </div>
    </footer>
  );
}
