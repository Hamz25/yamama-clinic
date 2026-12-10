'use client';

import { useCallback, useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import { useDirection } from './useDirection';

interface Options {
  /** Number of cards. */
  count: number;
  /** Cards visible at once. */
  perView: number;
  /** Minimum horizontal drag (px) that counts as a swipe. */
  swipeThreshold?: number;
}

/**
 * State for a sliding carousel: which card is first, arrows, dots and swipe.
 * The UI only renders what this returns; see components/elements/CarouselControls.tsx.
 */
export function useCarousel({ count, perView, swipeThreshold = 48 }: Options) {
  const { sign } = useDirection();
  const [rawIndex, setIndex] = useState(0);
  const maxIndex = Math.max(0, count - perView);
  // If the screen grows and fewer positions exist, stay inside the range.
  const index = Math.min(rawIndex, maxIndex);

  const goTo = useCallback((i: number) => setIndex(Math.max(0, Math.min(i, maxIndex))), [maxIndex]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);
  const next = useCallback(() => goTo(index + 1), [goTo, index]);

  // Swipe: compare where the pointer went down and where it came up.
  const start = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const onPointerDown = useCallback((e: PointerEvent) => {
    start.current = { x: e.clientX, y: e.clientY };
    swiped.current = false;
  }, []);
  const onPointerUp = useCallback(
    (e: PointerEvent) => {
      const s = start.current;
      start.current = null;
      if (!s) return;
      const dx = (e.clientX - s.x) * sign; // positive = towards the "previous" side
      const dy = e.clientY - s.y;
      if (Math.abs(dx) < swipeThreshold || Math.abs(dx) < Math.abs(dy)) return;
      swiped.current = true;
      if (dx < 0) next();
      else prev();
    },
    [next, prev, sign, swipeThreshold],
  );
  const onPointerCancel = useCallback(() => {
    start.current = null;
  }, []);
  // A swipe should not also count as a click on the card under the finger.
  const onClickCapture = useCallback((e: MouseEvent) => {
    if (!swiped.current) return;
    swiped.current = false;
    e.preventDefault();
    e.stopPropagation();
  }, []);

  return {
    index,
    perView,
    positions: maxIndex + 1,
    canPrev: index > 0,
    canNext: index < maxIndex,
    prev,
    next,
    goTo,
    /** CSS variables for the track element. */
    trackStyle: { '--i': index, '--per': perView, '--dir': -sign } as Record<string, number>,
    swipeHandlers: { onPointerDown, onPointerUp, onPointerCancel, onClickCapture },
  };
}

export type CarouselState = ReturnType<typeof useCarousel>;
