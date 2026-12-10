'use client';

import type { RefObject } from 'react';
import { formatTime, useVideoSeek } from '@/hooks/useVideoSeek';
import { cn } from '@/lib/cn';

interface SeekBarProps {
  videoRef: RefObject<HTMLVideoElement | null>;
  /** Screen-reader label, e.g. "Seek, Reel 3". */
  label: string;
  active?: boolean;
  /** Colour of the played part. */
  barClassName?: string;
  className?: string;
}

/**
 * Video timeline along the bottom edge. Thin while watching; grows on hover,
 * shows the time under the pointer, and can be clicked or dragged to any second.
 * Logic lives in hooks/useVideoSeek.ts.
 */
export function SeekBar({
  videoRef,
  label,
  active = true,
  barClassName = 'bg-white',
  className,
}: SeekBarProps) {
  const seek = useVideoSeek(videoRef, active);
  const showTip = seek.hover !== null && seek.duration > 0;
  const tipAt = seek.hover ?? 0;
  const expanded = seek.scrubbing || seek.hover !== null;

  return (
    <div
      dir="ltr"
      {...seek.trackProps}
      className={cn(
        'group/seek absolute inset-x-0 bottom-0 z-10 h-5 cursor-pointer touch-none select-none',
        className,
      )}
    >
      {/* Keyboard + screen readers: arrow keys move through the video. */}
      <input type="range" aria-label={label} className="peer sr-only" {...seek.rangeProps} />

      <div
        className={cn(
          'absolute inset-x-0 bottom-0 bg-white/25 transition-[height] duration-200 ease-brand',
          'peer-focus-visible:h-1.5 peer-focus-visible:outline-2 peer-focus-visible:outline-pink',
          expanded ? 'h-1.5' : 'h-0.75',
        )}
      >
        {/* Hover preview */}
        {seek.hover !== null && (
          <div className="absolute inset-y-0 left-0 bg-white/35" style={{ width: `${seek.hover * 100}%` }} />
        )}
        {/* Played part */}
        <div
          className={cn('absolute inset-y-0 left-0', barClassName)}
          style={{ width: `${seek.progress * 100}%` }}
        />
        {/* Handle */}
        <span
          aria-hidden="true"
          className={cn(
            'absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full shadow transition-transform duration-200',
            barClassName,
            expanded ? 'scale-100' : 'scale-0',
          )}
          style={{ left: `${seek.progress * 100}%` }}
        />
      </div>

      {/* Time under the pointer */}
      {showTip && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 -translate-x-1/2 rounded-md bg-ink/85 px-2 py-1 text-xs font-semibold whitespace-nowrap text-white tabular-nums"
          style={{ left: `clamp(28px, ${tipAt * 100}%, calc(100% - 28px))` }}
        >
          {formatTime(tipAt * seek.duration)} / {formatTime(seek.duration)}
        </span>
      )}
    </div>
  );
}
