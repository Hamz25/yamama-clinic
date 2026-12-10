'use client';

import { useEffect, useState, type RefObject } from 'react';

interface Options {
  /** Grow (or shrink) the viewport by this margin, e.g. "300px 0px" to start early. */
  rootMargin?: string;
  threshold?: number;
  /** Stop watching after the first time it is seen. */
  once?: boolean;
}

/** True while the element is on (or near) the screen. */
export function useInView<T extends Element>(
  ref: RefObject<T | null>,
  { rootMargin = '0px', threshold = 0, once = false }: Options = {},
): boolean {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && once) observer.disconnect();
      },
      { rootMargin, threshold },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, rootMargin, threshold, once]);

  return inView;
}
