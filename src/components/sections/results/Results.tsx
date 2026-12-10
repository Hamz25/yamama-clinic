import { Reveal, Section, SectionHeader } from '@/components/elements';
import { media } from '@/content/media';
import { sectionIds } from '@/content/site';
import type { Dictionary } from '@/types/content';
import { ResultsCarousel } from './ResultsCarousel';

/** Before & after results, beauty and dental. */
export function Results({ t }: { t: Dictionary }) {
  const r = t.results;
  const items = media.results.map((item) => ({ ...item, title: r.items[item.id] }));
  return (
    <Section id={sectionIds.results} tone="tint" aria-labelledby="results-title">
      <SectionHeader id="results-title" title={r.title} subtitle={r.subtitle} />
      <Reveal className="flex flex-col gap-10">
        <ResultsCarousel
          items={items}
          labels={{
            before: r.before,
            after: r.after,
            sliderLabel: r.sliderLabel,
            previous: t.common.previous,
            next: t.common.next,
            goTo: t.common.goTo,
          }}
        />
      </Reveal>
    </Section>
  );
}
