'use client';

import { useEffect, useState, type RefObject } from 'react';

/** Playback progress of a video, from 0 to 1. */
export function useVideoProgress(videoRef: RefObject<HTMLVideoElement | null>, active = true): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !active) return;
    const onTime = () => setProgress(video.duration ? video.currentTime / video.duration : 0);
    video.addEventListener('timeupdate', onTime);
    return () => video.removeEventListener('timeupdate', onTime);
  }, [videoRef, active]);

  return progress;
}
