import { ButtonLink, Container, LazyImage, Reveal } from '@/components/elements';
import { media } from '@/content/media';
import { sectionIds, site } from '@/content/site';
import type { Dictionary } from '@/types/content';
import { HeroVideo } from './HeroVideo';

/** Full-width clinic film with the headline on the start side. */
export function Hero({ t }: { t: Dictionary }) {
  const volumeLabels = { ...t.common };
  return (
    <section
      id={sectionIds.top}
      aria-labelledby="hero-title"
      className="relative flex min-h-[620px] items-center overflow-hidden bg-plum-deep sm:min-h-[720px]"
    >
      {/* Poster: the first thing visitors see, so it loads with priority (not lazily). */}
      <div className="absolute inset-0 animate-ken-burns">
        <LazyImage src={media.hero.poster} alt="" priority sizes="100vw" />
      </div>
      <HeroVideo src={media.hero.video} labels={volumeLabels} videoName={t.hero.videoLabel} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-r from-plum-night/82 via-plum-night/35 via-55% to-plum-night/5 rtl:bg-linear-to-l"
      />

      <Container className="pointer-events-none relative">
        <div className="pointer-events-auto flex max-w-135 flex-col gap-6">
          <h1 id="hero-title" className="text-5xl leading-[1.02] font-bold text-white sm:text-[76px]">
            {t.hero.titleLines.map((line, i) => (
              <Reveal as="span" immediate delay={0.2 + i * 0.12} key={line} className="block">
                {line}
              </Reveal>
            ))}
          </h1>
          <Reveal as="p" immediate delay={0.45} className="text-xl leading-normal text-on-plum-soft">
            {t.hero.text}
          </Reveal>
          <Reveal immediate delay={0.7} className="flex flex-wrap gap-3">
            <ButtonLink href={`#${sectionIds.booking}`} variant="light">
              {t.common.book}
            </ButtonLink>
            <ButtonLink href={site.instagram.url} variant="outlineLight" icon="instagram">
              <span dir="ltr">@{site.instagram.handle}</span>
            </ButtonLink>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
