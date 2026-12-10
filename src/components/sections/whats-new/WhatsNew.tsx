import { ButtonLink, LazyImage, MediaCard, Reveal, Section, SectionHeader } from '@/components/elements';
import { media } from '@/content/media';
import { sectionIds } from '@/content/site';
import { whatsappHref } from '@/lib/contact';
import type { Dictionary } from '@/types/content';

/** Featured device / news with two overlapping framed photos, then the current offer and event. */
export function WhatsNew({ t }: { t: Dictionary }) {
  const w = t.whatsNew;
  return (
    <Section id={sectionIds.whatsNew} aria-labelledby="new-title" innerClassName="gap-12">
      <SectionHeader id="new-title" title={w.title} subtitle={w.subtitle} />

      <div className="flex flex-wrap items-center gap-x-14 gap-y-12">
        <Reveal from="start" className="flex flex-[1_1_320px] flex-col items-start gap-5">
          <h3 className="text-[clamp(30px,3.6vw,40px)] leading-[1.1] font-bold">{w.feature.title}</h3>
          <p className="max-w-110 text-[19px] leading-[1.55] text-muted">{w.feature.text}</p>
          <ButtonLink href={whatsappHref(t.common.whatsappMessage)} icon="whatsapp">
            {w.feature.cta}
          </ButtonLink>
        </Reveal>

        {/* Two overlapping photos with a pink outline frame behind them. */}
        <Reveal from="end" delay={0.15} className="relative aspect-[16/11] min-w-0 flex-[999_1_460px]">
          <div
            aria-hidden="true"
            className="absolute start-[18%] top-[12%] h-[76%] w-[58%] rounded-md border-3 border-pink"
          />
          <div className="absolute start-0 top-0 aspect-[4/3] w-[62%] overflow-hidden rounded-[18px] shadow-photo">
            <LazyImage
              src={media.whatsNew.feature.main}
              alt={w.feature.mainAlt}
              sizes="(min-width: 1024px) 480px, 62vw"
            />
          </div>
          <Reveal
            delay={0.45}
            className="absolute end-0 bottom-0 aspect-[4/3] w-[52%] overflow-hidden rounded-[18px] border-6 border-white shadow-[0_18px_40px_rgb(58_16_56/0.22)]"
          >
            <LazyImage
              src={media.whatsNew.feature.secondary}
              alt={w.feature.secondaryAlt}
              sizes="(min-width: 1024px) 400px, 52vw"
            />
          </Reveal>
        </Reveal>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-6">
        {media.whatsNew.cards.map((card, i) => (
          <MediaCard
            key={card.id}
            as="article"
            image={card.image}
            alt={w.cards[card.id].alt}
            title={w.cards[card.id].title}
            subtitle={w.cards[card.id].dates}
            ratio="aspect-video"
            sizes="(min-width: 768px) 50vw, 100vw"
            delay={i * 0.25}
            titleClassName="text-[22px]"
            lift
          />
        ))}
      </div>
    </Section>
  );
}
