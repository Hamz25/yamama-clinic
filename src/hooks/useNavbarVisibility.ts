'use client';

import { useEffect, useRef, useState } from 'react';

interface Options {
  /** Scroll position (px) after which scrolling down hides the navbar. */
  hideAfter: number;
  /** Distance (px) the visitor must scroll back up before the navbar returns. */
  revealAfterScrollUp: number;
  /** Keep the navbar visible regardless of scrolling (open menu, keyboard focus inside it). */
  forceVisible?: boolean;
}

/**
 * Hides the navbar while the visitor scrolls down past `hideAfter`,
 * and shows it again once they have scrolled up by `revealAfterScrollUp`.
 * Also reports whether the page has left the very top (for the navbar shadow).
 */
export function useNavbarVisibility({ hideAfter, revealAfterScrollUp, forceVisible = false }: Options) {
  const [hidden, setHidden] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const forceRef = useRef(forceVisible);

  useEffect(() => {
    forceRef.current = forceVisible;
  }, [forceVisible]);

  useEffect(() => {
    let lastY = window.scrollY;
    // Lowest point reached before the visitor started scrolling up.
    let turnY = lastY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      setAtTop(y < 8);

      if (forceRef.current || y <= hideAfter) {
        setHidden(false);
        turnY = y;
      } else if (y > lastY) {
        setHidden(true);
        turnY = y;
      } else if (y < lastY && turnY - y >= revealAfterScrollUp) {
        setHidden(false);
      }
      lastY = y;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [hideAfter, revealAfterScrollUp]);

  return { hidden: hidden && !forceVisible, atTop };
}
