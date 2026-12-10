'use client';

import { AnimatePresence, m } from 'motion/react';
import { ButtonLink } from '@/components/elements';
import type { NavLink } from './Navbar';

interface MobileMenuProps {
  id: string;
  open: boolean;
  links: NavLink[];
  bookHref: string;
  bookLabel: string;
  onNavigate: () => void;
}

/** Drop-down menu for phones and tablets (below 1024px). */
export function MobileMenu({ id, open, links, bookHref, bookLabel, onNavigate }: MobileMenuProps) {
  return (
    <AnimatePresence initial={false}>
      {open && (
        <m.div
          id={id}
          key="menu"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
          className="overflow-hidden border-t border-line-soft bg-white lg:hidden"
        >
          <ul className="mx-auto flex max-w-7xl flex-col px-[clamp(20px,4vw,32px)] pt-2 pb-4 text-lg font-semibold">
            {links.map((link, i) => (
              <m.li
                key={link.href}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i + 0.1 }}
              >
                <a href={link.href} onClick={onNavigate} className="block border-b border-mist py-3 text-ink">
                  {link.label}
                </a>
              </m.li>
            ))}
            <li className="mt-3.5">
              <ButtonLink href={bookHref} onClick={onNavigate} className="w-full">
                {bookLabel}
              </ButtonLink>
            </li>
          </ul>
        </m.div>
      )}
    </AnimatePresence>
  );
}
