'use client';

import { Icon, LazyImage } from '@/components/elements';
import { useBeforeAfter } from '@/hooks/useBeforeAfter';

interface BeforeAfterCardProps {
  title: string;
  before: string;
  after: string;
  labels: { before: string; after: string; sliderLabel: string };
}

/** One result: drag the line (or use the arrow keys) to compare before and after. */
export function BeforeAfterCard({ title, before, after, labels }: BeforeAfterCardProps) {
  const slider = useBeforeAfter(50);
  const sizes = '(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw';
  return (
    <figure className="flex flex-col gap-3.5">
      <div
        {...slider.surfaceHandlers}
        className="relative aspect-[4/5] cursor-ew-resize touch-pan-y overflow-hidden rounded-[22px] bg-media select-none"
      >
        <LazyImage src={before} alt={`${labels.before}: ${title}`} sizes={sizes} />
        <div className="absolute inset-0" style={{ clipPath: slider.clipPath }}>
          <LazyImage src={after} alt={`${labels.after}: ${title}`} sizes={sizes} />
        </div>

        <span className="pointer-events-none absolute start-3.5 top-3.5 rounded-full bg-plum px-3 py-1.25 text-[13px] font-bold text-white">
          {labels.after}
        </span>
        <span className="pointer-events-none absolute end-3.5 top-3.5 rounded-full bg-white px-3 py-1.25 text-[13px] font-bold text-ink">
          {labels.before}
        </span>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -ms-px w-0.5 bg-white"
          style={{ insetInlineStart: `${slider.position}%` }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -ms-5.5 -mt-5.5 flex size-11 items-center justify-center rounded-full bg-white text-plum shadow-[0_6px_18px_rgb(36_26_35/0.18)]"
          style={{ insetInlineStart: `${slider.position}%` }}
        >
          <Icon name="dragHorizontal" size={22} strokeWidth={2.2} />
        </span>

        {/* Keyboard and screen-reader access to the same slider. */}
        <input
          type="range"
          aria-label={`${labels.sliderLabel}: ${title}`}
          className="peer absolute inset-x-0 bottom-0 m-0 h-px w-full opacity-0"
          {...slider.rangeProps}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[22px] ring-pink ring-offset-2 peer-focus-visible:ring-2"
        />
      </div>
      <figcaption className="text-lg font-bold">{title}</figcaption>
    </figure>
  );
}
