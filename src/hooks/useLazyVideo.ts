'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';
import { lazyConfig } from '@/config/ui';
import { useInView } from './useInView';

interface Options {
  /** Start playing (muted) as soon as it is loaded and on screen. */
  autoPlay?: boolean;
  /** Extra wait before loading, in ms (used for the hero so the page paints first). */
  delay?: number;
}

/**
 * Loads a video only when it comes near the screen, and pauses it when it leaves
 * so off-screen videos do not use battery or bandwidth.
 * Returns the `src` to give the <video> (undefined until it should load).
 */
export function useLazyVideo(
  videoRef: RefObject<HTMLVideoElement | null>,
  src: string,
  { autoPlay = false, delay = 0 }: Options = {},
) {
  const nearScreen = useInView(videoRef, { rootMargin: lazyConfig.rootMargin });
  const onScreen = useInView(videoRef);
  const [load, setLoad] = useState(false);
  const wasPlaying = useRef(autoPlay);

  // Load once, the first time it comes near the screen.
  useEffect(() => {
    if (load || !nearScreen) return;
    const id = window.setTimeout(() => setLoad(true), delay);
    return () => window.clearTimeout(id);
  }, [nearScreen, load, delay]);

  // Pause while off screen; resume when back if it was playing.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !load) return;
    if (onScreen) {
      if (wasPlaying.current) video.play().catch(() => undefined);
    } else {
      wasPlaying.current = !video.paused;
      video.pause();
    }
  }, [onScreen, load, videoRef]);

  return { src: load ? src : undefined, loaded: load };
}
