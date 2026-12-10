/**
 * Behaviour settings for the interface. Change a number here and the whole site follows.
 * All distances are in CSS pixels, all durations in seconds unless noted.
 */

export const navbarConfig = {
  /** Once the page is scrolled further than this, scrolling down fades the navbar out. */
  hideAfter: 500,
  /** After the navbar is hidden, scrolling back up by this much brings it back. */
  revealAfterScrollUp: 50,
  /** How long (ms) the navbar takes to slide and fade out or back in. */
  transitionMs: 500,
} as const;

export const mediaConfig = {
  /**
   * Stop photos and videos being dragged out of the page, saved from the right-click menu,
   * or saved with a long-press on phones. (Nothing on the web can block screenshots or
   * developer tools; this removes the easy ways.)
   */
  protect: true,
} as const;

export const motionConfig = {
  /** Play each reveal animation only the first time it enters the screen. */
  revealOnce: true,
  /** How much of an element must be visible before it animates in (0–1). */
  revealAmount: 0.2,
  /** Length of a reveal animation. */
  duration: 0.9,
  /** Distance, in pixels, that elements travel while fading in. */
  distance: 48,
  /** Gap between items in a staggered group. */
  stagger: 0.15,
} as const;

export const lazyConfig = {
  /** Start loading videos and the map this far before they scroll into view. */
  rootMargin: '300px 0px',
  /** Wait this long (ms) after the page loads before fetching the hero video. */
  heroVideoDelay: 300,
} as const;

/** Cards visible at once, per screen width (Tailwind breakpoints: md = 768px, lg = 1024px). */
export const carouselConfig = {
  results: { base: 1, md: 2, lg: 3 },
  reels: { base: 2, md: 3, lg: 4 },
  /** Space between cards, in pixels. Keep in sync with the `gap-6` class on the track. */
  gap: 24,
  /** Minimum swipe distance (px) on touch screens. */
  swipeThreshold: 48,
} as const;

export const volumeConfig = {
  /** Volume (0–100) set the first time someone unmutes a video. */
  initial: 60,
  /** Change per click on + / − and per mouse-wheel notch. */
  step: 5,
} as const;
