'use client';

import { useEffect, type RefObject } from 'react';

const EVENT = 'yamama:video-play';

/** When this video starts, every other video using this hook pauses (only one reel plays at a time). */
export function useExclusivePlayback(videoRef: RefObject<HTMLVideoElement | null>, id: string) {
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onPlay = () => window.dispatchEvent(new CustomEvent(EVENT, { detail: id }));
    const onOther = (event: Event) => {
      if ((event as CustomEvent<string>).detail !== id) video.pause();
    };
    video.addEventListener('play', onPlay);
    window.addEventListener(EVENT, onOther);
    return () => {
      video.removeEventListener('play', onPlay);
      window.removeEventListener(EVENT, onOther);
    };
  }, [videoRef, id]);
}
