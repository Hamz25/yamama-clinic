/**
 * Every photo and video on the site, in the order they appear.
 * Files live in /public/media. To change a picture, replace the file (same name) or point the path to a new one.
 * To add or remove a card, add or remove an entry here AND its text in content/locales/en.ts and ar.ts
 * (TypeScript will point at anything missing).
 */
export const media = {
  hero: {
    video: '/media/hero/clinic-film.mp4',
    poster: '/media/hero/clinic-film.jpg',
  },
  whatsNew: {
    feature: {
      main: '/media/whats-new/laser-session.jpg',
      secondary: '/media/whats-new/laser-device.jpg',
    },
    cards: [
      { id: 'offer', image: '/media/whats-new/offer.jpg' },
      { id: 'event', image: '/media/whats-new/event.jpg' },
    ],
  },
  results: [
    { id: 'veneers', before: '/media/results/veneers-before.jpg', after: '/media/results/veneers-after.jpg' },
    {
      id: 'laserHair',
      before: '/media/results/laser-hair-removal-before.jpg',
      after: '/media/results/laser-hair-removal-after.jpg',
    },
    {
      id: 'hollywood',
      before: '/media/results/hollywood-smile-before.jpg',
      after: '/media/results/hollywood-smile-after.jpg',
    },
    {
      id: 'skinGlow',
      before: '/media/results/skin-glow-before.jpg',
      after: '/media/results/skin-glow-after.jpg',
    },
    {
      id: 'whitening',
      before: '/media/results/whitening-before.jpg',
      after: '/media/results/whitening-after.jpg',
    },
    {
      id: 'implants',
      before: '/media/results/implants-before.jpg',
      after: '/media/results/implants-after.jpg',
    },
  ],
  services: {
    dental: [
      { id: 'hollywood', image: '/media/services/hollywood-smile.jpg' },
      { id: 'veneers', image: '/media/services/veneers.jpg' },
      { id: 'implants', image: '/media/services/implants.jpg' },
      { id: 'whitening', image: '/media/services/whitening.jpg' },
    ],
    beauty: [
      { id: 'laserHair', image: '/media/services/laser-hair-removal.jpg' },
      { id: 'skinCare', image: '/media/services/skin-care.jpg' },
      { id: 'botox', image: '/media/services/botox-fillers.jpg' },
      { id: 'rejuvenation', image: '/media/services/skin-rejuvenation.jpg' },
    ],
  },
  reels: [
    { id: 'reel1', video: '/media/reels/reel-1.mp4', poster: '/media/reels/reel-1.jpg' },
    { id: 'reel2', video: '/media/reels/reel-2.mp4', poster: '/media/reels/reel-2.jpg' },
    { id: 'reel3', video: '/media/reels/reel-3.mp4', poster: '/media/reels/reel-3.jpg' },
    { id: 'reel4', video: '/media/reels/reel-4.mp4', poster: '/media/reels/reel-4.jpg' },
    { id: 'reel5', video: '/media/reels/reel-5.mp4', poster: '/media/reels/reel-5.jpg' },
    { id: 'reel6', video: '/media/reels/reel-6.mp4', poster: '/media/reels/reel-6.jpg' },
  ],
  team: [
    { id: 'leadDentist', image: '/media/team/lead-dentist.jpg' },
    { id: 'aestheticDoctor', image: '/media/team/aesthetic-doctor.jpg' },
    { id: 'laserSpecialist', image: '/media/team/laser-specialist.jpg' },
    { id: 'coordinator', image: '/media/team/patient-coordinator.jpg' },
  ],
} as const;

export type OfferId = (typeof media.whatsNew.cards)[number]['id'];
export type ResultId = (typeof media.results)[number]['id'];
export type ServiceGroupId = keyof typeof media.services;
export type ServiceId = (typeof media.services)[ServiceGroupId][number]['id'];
export type ReelId = (typeof media.reels)[number]['id'];
export type TeamId = (typeof media.team)[number]['id'];
