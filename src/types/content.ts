import type { OfferId, ResultId, ServiceGroupId, ServiceId, TeamId } from '@/content/media';
import type { SectionKey } from '@/content/site';

/** The shape every language file (content/locales/*.ts) must follow. */
export interface Dictionary {
  meta: { title: string; description: string; keywords: string[] };
  common: {
    clinicName: string;
    home: string;
    logoAlt: string;
    skipToContent: string;
    book: string;
    menu: string;
    closeMenu: string;
    language: string;
    previous: string;
    next: string;
    goTo: string;
    play: string;
    pause: string;
    volume: string;
    volumeUp: string;
    volumeDown: string;
    mute: string;
    unmute: string;
    volumeHint: string;
    seek: string;
    whatsappMessage: string;
  };
  /** Labels for in-page sections, used by the navbar and footer. */
  sections: Record<SectionKey, string>;
  hero: { titleLines: string[]; text: string; videoLabel: string };
  whatsNew: {
    title: string;
    subtitle: string;
    feature: { title: string; text: string; cta: string; mainAlt: string; secondaryAlt: string };
    cards: Record<OfferId, { title: string; dates: string; alt: string }>;
  };
  results: {
    title: string;
    subtitle: string;
    before: string;
    after: string;
    sliderLabel: string;
    items: Record<ResultId, string>;
  };
  services: {
    title: string;
    subtitle: string;
    groups: Record<ServiceGroupId, string>;
    items: Record<ServiceId, string>;
  };
  reels: { title: string; more: string; reel: string };
  team: { title: string; subtitle: string; members: Record<TeamId, { name: string; role: string }> };
  booking: {
    title: string;
    subtitle: string;
    steps: [BookingStep, BookingStep, BookingStep, BookingStep];
    firstVisit: { title: string; items: string[] };
  };
  visit: {
    title: string;
    mapTitle: string;
    openInMaps: string;
    loadMap: string;
    address: { label: string; value: string };
    hours: { label: string; value: string };
    phone: string;
    whatsapp: string;
    call: string;
  };
  footer: {
    about: string;
    explore: string;
    services: string;
    contact: string;
    rights: string;
    backToTop: string;
  };
  notFound: { title: string; text: string; back: string };
}

export interface BookingStep {
  title: string;
  text: string;
}
