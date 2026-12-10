'use client';

import { useEffect } from 'react';

const PROTECTED = 'img, video, picture, [data-protected]';

/**
 * Blocks the right-click menu ("Save image as…") and dragging on every photo and video,
 * including ones added later. One listener on the document covers the whole site.
 */
export function useMediaProtection(enabled = true) {
  useEffect(() => {
    if (!enabled) return;
    const block = (event: Event) => {
      const target = event.target;
      if (target instanceof Element && target.closest(PROTECTED)) event.preventDefault();
    };
    document.addEventListener('contextmenu', block);
    document.addEventListener('dragstart', block);
    return () => {
      document.removeEventListener('contextmenu', block);
      document.removeEventListener('dragstart', block);
    };
  }, [enabled]);
}
