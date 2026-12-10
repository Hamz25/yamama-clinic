'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type PointerEvent,
  type RefObject,
} from 'react';

/** "75" → "1:15". */
export function formatTime(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/**
 * Timeline logic for a video, like on YouTube:
 * - smooth progress while playing;
 * - click or drag anywhere on the bar to jump to that second;
 * - hover (mouse) shows which second you would jump to;
 * - arrow keys move 5 seconds (through a hidden range input).
 * The bar is always measured left → right, as media timelines are in every language.
 */
export function useVideoSeek(videoRef: RefObject<HTMLVideoElement | null>, active = true) {
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [scrubbing, setScrubbing] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  // Follow the video: smooth updates every frame while playing.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !active) return;
    let frame = 0;
    const read = () => {
      setTime(video.currentTime);
      if (Number.isFinite(video.duration)) setDuration(video.duration);
    };
    const loop = () => {
      read();
      frame = requestAnimationFrame(loop);
    };
    const onPlay = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(loop);
    };
    const onPause = () => {
      cancelAnimationFrame(frame);
      read();
    };
    video.addEventListener('loadedmetadata', read);
    video.addEventListener('durationchange', read);
    video.addEventListener('seeked', read);
    video.addEventListener('play', onPlay);
    video.addEventListener('pause', onPause);
    if (!video.paused) onPlay();
    return () => {
      cancelAnimationFrame(frame);
      video.removeEventListener('loadedmetadata', read);
      video.removeEventListener('durationchange', read);
      video.removeEventListener('seeked', read);
      video.removeEventListener('play', onPlay);
      video.removeEventListener('pause', onPause);
    };
  }, [videoRef, active]);

  const seekTo = useCallback(
    (seconds: number) => {
      const video = videoRef.current;
      if (!video || !Number.isFinite(video.duration)) return;
      const t = Math.max(0, Math.min(video.duration, seconds));
      video.currentTime = t;
      setTime(t);
    },
    [videoRef],
  );

  /** 0–1 position of the pointer along the bar. */
  const fractionAt = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return 0;
    return Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
  };

  const trackProps = {
    ref: trackRef,
    onPointerDown: (e: PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      // Keep the carousel from treating this drag as a swipe.
      e.stopPropagation();
      e.currentTarget.setPointerCapture(e.pointerId);
      setScrubbing(true);
      seekTo(fractionAt(e.clientX) * duration);
    },
    onPointerMove: (e: PointerEvent<HTMLDivElement>) => {
      const f = fractionAt(e.clientX);
      if (e.pointerType === 'mouse' || scrubbing) setHover(f);
      if (scrubbing) seekTo(f * duration);
    },
    onPointerUp: (e: PointerEvent<HTMLDivElement>) => {
      e.stopPropagation();
      setScrubbing(false);
      if (e.pointerType !== 'mouse') setHover(null);
    },
    onPointerCancel: () => {
      setScrubbing(false);
      setHover(null);
    },
    onPointerLeave: () => {
      if (!scrubbing) setHover(null);
    },
    onClick: (e: { stopPropagation: () => void }) => e.stopPropagation(),
  };

  return {
    time,
    duration,
    progress: duration ? time / duration : 0,
    /** Where the pointer is (0–1), or null when it is not over the bar. */
    hover,
    scrubbing,
    seekTo,
    trackProps,
    rangeProps: {
      min: 0,
      max: Math.max(1, Math.floor(duration)),
      step: 1,
      value: Math.floor(time),
      onChange: (e: ChangeEvent<HTMLInputElement>) => seekTo(Number(e.target.value)),
      'aria-valuetext': `${formatTime(time)} / ${formatTime(duration)}`,
    },
  };
}
