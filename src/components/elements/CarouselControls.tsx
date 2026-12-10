'use client';

import type { CarouselState } from '@/hooks/useCarousel';
import { cn } from '@/lib/cn';
import { Icon } from './Icon';

interface CarouselControlsProps {
  carousel: CarouselState;
  labels: { previous: string; next: string; goTo: string };
  /** For dark (plum) backgrounds. */
  light?: boolean;
  className?: string;
}

/** Previous / next arrows with dots between them. The current dot is wider. */
export function CarouselControls({ carousel, labels, light, className }: CarouselControlsProps) {
  const arrow = cn(
    'flex size-12 items-center justify-center rounded-full border-[1.5px] transition-[opacity,background-color] duration-300',
    'disabled:cursor-default disabled:opacity-35',
    light
      ? 'border-white/55 text-white enabled:hover:bg-white/10'
      : 'border-line text-plum enabled:hover:bg-plum/8',
  );
  return (
    <div className={cn('flex items-center justify-center gap-4', className)}>
      <button
        type="button"
        className={arrow}
        aria-label={labels.previous}
        disabled={!carousel.canPrev}
        onClick={carousel.prev}
      >
        <Icon name="chevronStart" strokeWidth={2.2} />
      </button>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: carousel.positions }, (_, i) => {
          const current = i === carousel.index;
          return (
            <button
              key={i}
              type="button"
              aria-label={`${labels.goTo} ${i + 1}`}
              aria-current={current ? 'true' : undefined}
              onClick={() => carousel.goTo(i)}
              className="flex px-1 py-4.5"
            >
              <span
                className={cn(
                  'block h-2 rounded-full transition-[width,background-color] duration-350 ease-brand',
                  current ? 'w-7' : 'w-2',
                  light ? (current ? 'bg-white' : 'bg-white/40') : current ? 'bg-plum' : 'bg-line',
                )}
              />
            </button>
          );
        })}
      </div>
      <button
        type="button"
        className={arrow}
        aria-label={labels.next}
        disabled={!carousel.canNext}
        onClick={carousel.next}
      >
        <Icon name="chevronEnd" strokeWidth={2.2} />
      </button>
    </div>
  );
}
