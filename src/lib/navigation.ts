import { media } from '@/content/media';
import { sectionIds, type SectionKey } from '@/content/site';
import type { Dictionary } from '@/types/content';

/** Sections linked from the top navbar (kept short on purpose). */
const navbarSections: SectionKey[] = ['whatsNew', 'results', 'services', 'booking'];

/** Sections linked from the footer's "Explore" column. */
const footerSections: SectionKey[] = ['whatsNew', 'results', 'services', 'reels', 'team', 'booking', 'visit'];

const toLink = (t: Dictionary) => (key: SectionKey) => ({
  href: `#${sectionIds[key]}`,
  label: t.sections[key],
});

export const getNavbarLinks = (t: Dictionary) => navbarSections.map(toLink(t));
export const getFooterLinks = (t: Dictionary) => footerSections.map(toLink(t));

/** Footer "Services" column: three dental and three beauty services. */
export const getServiceLinks = (t: Dictionary) =>
  [...media.services.dental.slice(0, 3), ...media.services.beauty.slice(0, 3)].map((s) => ({
    href: `#${sectionIds.services}`,
    label: t.services.items[s.id],
  }));
