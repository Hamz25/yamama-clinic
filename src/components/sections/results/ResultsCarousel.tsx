'use client';

import { CarouselControls } from '@/components/elements';
import { carouselConfig } from '@/config/ui';
import { useCarousel } from '@/hooks/useCarousel';
import { useItemsPerView } from '@/hooks/useItemsPerView';
import { BeforeAfterCard } from './BeforeAfterCard';

export interface ResultItem {
  id: string;
  title: string;
  before: string;
  after: string;
}

interface ResultsCarouselProps {
  items: ResultItem[];
  labels: {
    before: string;
    after: string;
    sliderLabel: string;
    previous: string;
    next: string;
    goTo: string;
  };
}

/** Before/after cards: 3 visible on desktop, 2 on tablet, 1 on phone, with arrows and dots underneath. */
export function ResultsCarousel({ items, labels }: ResultsCarouselProps) {
  const perView = useItemsPerView(carouselConfig.results);
  const carousel = useCarousel({ count: items.length, perView });

  return (
    <>
      <div className="-m-3 overflow-hidden p-3">
        <ul className="carousel-track" style={carousel.trackStyle}>
          {items.map((item, i) => {
            const visible = i >= carousel.index && i < carousel.index + perView;
            return (
              <li key={item.id} aria-hidden={!visible} inert={!visible}>
                <BeforeAfterCard title={item.title} before={item.before} after={item.after} labels={labels} />
              </li>
            );
          })}
        </ul>
      </div>
      <CarouselControls carousel={carousel} labels={labels} />
    </>
  );
}
