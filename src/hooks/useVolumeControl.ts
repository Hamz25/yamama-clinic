'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type PointerEvent,
  type RefObject,
} from 'react';
import { volumeConfig } from '@/config/ui';

interface Options {
  /** Start with sound (true for reels the visitor chose to play, false for the hero). */
  startWithSound?: boolean;
  /** While true the control is hidden and stays collapsed (e.g. the video is paused). */
  disabled?: boolean;
}

/** Wheel distance that counts as one volume step (trackpads send many small events). */
const WHEEL_PER_STEP = 40;

/**
 * Everything the volume button needs:
 * - the video's volume (0–100) and mute state, kept in sync with the <video>;
 * - the expanded/collapsed state: opens on mouse hover, or on tap / keyboard;
 * - mouse-wheel adjustment while the pointer is over the control.
 */
export function useVolumeControl(
  videoRef: RefObject<HTMLVideoElement | null>,
  { startWithSound = false, disabled = false }: Options = {},
) {
  const [volume, setVolumeState] = useState(startWithSound ? volumeConfig.initial : 0);
  const [open, setOpen] = useState(false);
  const lastAudible = useRef<number>(volumeConfig.initial);
  const pointerType = useRef<string>('');
  const rootRef = useRef<HTMLDivElement>(null);

  // Apply to the video element.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.volume = volume / 100;
    video.muted = volume === 0;
  }, [volume, videoRef]);

  const setVolume = useCallback((value: number) => {
    const next = Math.max(0, Math.min(100, Math.round(value)));
    if (next > 0) lastAudible.current = next;
    setVolumeState(next);
  }, []);

  const up = useCallback(
    () =>
      setVolumeState((v) => {
        const next = Math.min(100, v + volumeConfig.step);
        lastAudible.current = next;
        return next;
      }),
    [],
  );
  const down = useCallback(() => setVolumeState((v) => Math.max(0, v - volumeConfig.step)), []);
  const toggleMute = useCallback(
    () => setVolumeState((v) => (v > 0 ? 0 : lastAudible.current || volumeConfig.initial)),
    [],
  );

  // Mouse wheel over the control changes the volume instead of scrolling the page.
  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    let acc = 0;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      acc += event.deltaY;
      while (Math.abs(acc) >= WHEEL_PER_STEP) {
        if (acc < 0) {
          up();
          acc += WHEEL_PER_STEP;
        } else {
          down();
          acc -= WHEEL_PER_STEP;
        }
      }
    };
    node.addEventListener('wheel', onWheel, { passive: false });
    return () => node.removeEventListener('wheel', onWheel);
  }, [up, down]);

  // A tap outside closes it on touch screens.
  useEffect(() => {
    if (!open) return;
    const onDown = (event: globalThis.PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  const rootProps = {
    ref: rootRef,
    onPointerEnter: (e: PointerEvent) => {
      if (e.pointerType === 'mouse') setOpen(true);
    },
    onPointerLeave: (e: PointerEvent) => {
      if (e.pointerType === 'mouse') setOpen(false);
    },
    onBlur: (e: FocusEvent<HTMLDivElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
    },
  };

  /** Main round button: a mouse click mutes/unmutes; a tap or Enter first opens the control. */
  const mainButtonProps = {
    onPointerDown: (e: PointerEvent) => {
      pointerType.current = e.pointerType;
    },
    onClick: () => {
      const type = pointerType.current;
      pointerType.current = '';
      if (type === 'mouse' || open) toggleMute();
      else setOpen(true);
    },
  };

  return {
    volume,
    muted: volume === 0,
    open: open && !disabled,
    up,
    down,
    toggleMute,
    rootProps,
    mainButtonProps,
    rangeProps: {
      value: volume,
      min: 0,
      max: 100,
      step: volumeConfig.step,
      onChange: (e: ChangeEvent<HTMLInputElement>) => setVolume(Number(e.target.value)),
    },
  };
}
