'use client';

import type { RefObject } from 'react';
import { useVolumeControl } from '@/hooks/useVolumeControl';
import { cn } from '@/lib/cn';
import { Icon } from './Icon';

export interface VolumeLabels {
  volume: string;
  volumeUp: string;
  volumeDown: string;
  mute: string;
  unmute: string;
  volumeHint: string;
}

interface VolumeControlProps {
  videoRef: RefObject<HTMLVideoElement | null>;
  labels: VolumeLabels;
  /** Names the video for screen readers, e.g. "Reel 3". */
  videoName: string;
  startWithSound?: boolean;
  /** Hide it (fades out) but keep the chosen volume, e.g. while the video is paused. */
  hidden?: boolean;
  className?: string;
}

/**
 * One round button. Hover (mouse) or tap (touch) expands it upwards into + / slider / −.
 * The mouse wheel over it changes the volume. Logic lives in hooks/useVolumeControl.ts.
 */
export function VolumeControl({
  videoRef,
  labels,
  videoName,
  startWithSound,
  hidden = false,
  className,
}: VolumeControlProps) {
  const v = useVolumeControl(videoRef, { startWithSound, disabled: hidden });
  const inner = v.open ? 0 : -1;
  const small = 'flex size-11 flex-none items-center justify-center rounded-full text-plum hover:bg-plum/8';

  return (
    <div
      {...v.rootProps}
      title={labels.volumeHint}
      inert={hidden}
      aria-hidden={hidden || undefined}
      className={cn(
        'absolute z-10 flex w-12 flex-col items-center justify-end overflow-hidden rounded-3xl bg-white/95 shadow-float',
        'transition-[height,opacity,scale] duration-350 ease-brand',
        v.open ? 'h-59' : 'h-12',
        hidden && 'pointer-events-none scale-75 opacity-0',
        className,
      )}
    >
      <button
        type="button"
        tabIndex={inner}
        aria-label={`${labels.volumeUp}, ${videoName}`}
        onClick={v.up}
        className={small}
      >
        <Icon name="plus" size={18} strokeWidth={2.2} />
      </button>
      <input
        type="range"
        tabIndex={inner}
        aria-label={`${labels.volume}, ${videoName}`}
        className="range-vertical m-0 h-24 w-11 flex-none cursor-pointer"
        {...v.rangeProps}
      />
      <button
        type="button"
        tabIndex={inner}
        aria-label={`${labels.volumeDown}, ${videoName}`}
        onClick={v.down}
        className={small}
      >
        <Icon name="minus" size={18} strokeWidth={2.2} />
      </button>
      <button
        type="button"
        aria-label={`${v.muted ? labels.unmute : labels.mute}, ${videoName}`}
        aria-expanded={v.open}
        {...v.mainButtonProps}
        className="flex size-12 flex-none items-center justify-center rounded-full text-plum"
      >
        <Icon name={v.muted ? 'speakerOff' : 'speaker'} size={22} />
      </button>
    </div>
  );
}
