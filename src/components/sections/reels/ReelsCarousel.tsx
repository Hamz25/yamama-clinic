'use client';

import { CarouselControls, type VolumeLabels } from '@/components/elements';
import { carouselConfig } from '@/config/ui';
import { useCarousel } from '@/hooks/useCarousel';
import { useItemsPerView } from '@/hooks/useItemsPerView';
import { ReelCard } from './ReelCard';

export interface ReelItem {
  id: string;
  video: string;
  poster: string;
  name: string;
}

interface ReelsCarouselProps {
  items: ReelItem[];
  labels: VolumeLabels & {
    play: string;
    pause: string;
    seek: string;
    previous: string;
    next: string;
    goTo: string;
  };
}

/** Reels: 4 visible on desktop, 3 on tablet, 2 on phone. Arrows, dots and swipe. */
export function ReelsCarousel({ items, labels }: ReelsCarouselProps) {
  const perView = useItemsPerView(carouselConfig.reels);
  const carousel = useCarousel({
    count: items.length,
    perView,
    swipeThreshold: carouselConfig.swipeThreshold,
  });

  return (
    <>
      <div className="touch-pan-y overflow-hidden" {...carousel.swipeHandlers}>
        <ul className="carousel-track" style={carousel.trackStyle}>
          {items.map((item, i) => {
            const visible = i >= carousel.index && i < carousel.index + perView;
            return (
              <li key={item.id} aria-hidden={!visible} inert={!visible}>
                <ReelCard {...item} labels={labels} />
              </li>
            );
          })}
        </ul>
      </div>
      <CarouselControls carousel={carousel} labels={labels} light />
    </>
  );
}
