'use client';

import { useState } from 'react';
import { ButtonLink, Icon, LanguageSwitch, Logo } from '@/components/elements';
import { navbarConfig } from '@/config/ui';
import { useDisclosure } from '@/hooks/useDisclosure';
import { useNavbarVisibility } from '@/hooks/useNavbarVisibility';
import { cn } from '@/lib/cn';
import type { Locale } from '@/lib/i18n';
import { MobileMenu } from './MobileMenu';

export interface NavLink {
  href: string;
  label: string;
}

interface NavbarProps {
  locale: Locale;
  links: NavLink[];
  bookHref: string;
  labels: {
    home: string;
    logoAlt: string;
    nav: string;
    book: string;
    menu: string;
    closeMenu: string;
    language: string;
  };
}

/**
 * Sticky top bar. Fades out while scrolling down past `navbarConfig.hideAfter`
 * and comes back after scrolling up by `navbarConfig.revealAfterScrollUp`, sliding and fading over
 * `navbarConfig.transitionMs` (see config/ui.ts).
 */
export function Navbar({ locale, links, bookHref, labels }: NavbarProps) {
  const menu = useDisclosure();
  const [focusInside, setFocusInside] = useState(false);
  const { hidden, atTop } = useNavbarVisibility({
    ...navbarConfig,
    forceVisible: menu.open || focusInside,
  });

  return (
    <header
      onFocus={() => setFocusInside(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocusInside(false);
      }}
      className={cn(
        'sticky top-0 z-50 border-b bg-white/95 backdrop-blur-md transition-[opacity,translate,box-shadow,border-color] ease-in-out',
        atTop ? 'border-line-soft' : 'border-transparent shadow-[0_6px_24px_rgb(58_16_56/0.08)]',
        hidden && 'pointer-events-none -translate-y-full opacity-0',
      )}
      // Slow, smooth slide + fade (duration set in config/ui.ts).
      style={{ transitionDuration: `${navbarConfig.transitionMs}ms` }}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-[clamp(20px,4vw,32px)] py-2.5">
        <a href="#top" aria-label={labels.home} className="flex flex-none items-center">
          <Logo tone="plum" className="w-22" />
        </a>

        <nav aria-label={labels.nav} className="flex items-center gap-6 text-base font-semibold">
          <ul className="hidden items-center gap-6.5 lg:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-ink hover:text-plum">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <LanguageSwitch current={locale} label={labels.language} />
          <ButtonLink href={bookHref} size="sm" className="max-sm:hidden">
            {labels.book}
          </ButtonLink>
          <button
            type="button"
            aria-label={menu.open ? labels.closeMenu : labels.menu}
            aria-expanded={menu.open}
            aria-controls="mobile-menu"
            onClick={menu.toggle}
            className="flex size-11 items-center justify-center rounded-full border-[1.5px] border-line bg-white text-plum lg:hidden"
          >
            <Icon name={menu.open ? 'close' : 'menu'} strokeWidth={2.2} />
          </button>
        </nav>
      </div>

      <MobileMenu
        id="mobile-menu"
        open={menu.open}
        links={links}
        bookHref={bookHref}
        bookLabel={labels.book}
        onNavigate={menu.hide}
      />
    </header>
  );
}
