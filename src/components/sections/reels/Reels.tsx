import { ButtonLink, Reveal, Section, SectionHeader } from '@/components/elements';
import { media } from '@/content/media';
import { sectionIds, site } from '@/content/site';
import type { Dictionary } from '@/types/content';
import { ReelsCarousel } from './ReelsCarousel';

/** "Watch the work": the clinic's reels on a plum background. */
export function Reels({ t }: { t: Dictionary }) {
  const items = media.reels.map((reel, i) => ({ ...reel, name: `${t.reels.reel} ${i + 1}` }));
  return (
    <Section id={sectionIds.reels} tone="plum" aria-labelledby="reels-title">
      <SectionHeader
        id="reels-title"
        title={t.reels.title}
        light
        action={
          <ButtonLink href={site.instagram.url} variant="light" size="sm" icon="arrowEnd" iconEnd>
            {t.reels.more}
          </ButtonLink>
        }
      />
      <Reveal className="flex flex-col gap-10">
        <ReelsCarousel items={items} labels={{ ...t.common }} />
      </Reveal>
    </Section>
  );
}
