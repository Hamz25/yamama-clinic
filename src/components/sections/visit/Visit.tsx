import { ButtonLink, Container, Reveal } from '@/components/elements';
import { sectionIds, site } from '@/content/site';
import { mapEmbedSrc, mapsHref, telHref, whatsappHref } from '@/lib/contact';
import type { Locale } from '@/lib/i18n';
import type { Dictionary } from '@/types/content';
import { MapEmbed } from './MapEmbed';

/** Embedded map and the clinic's address, hours and contact buttons. */
export function Visit({ t, locale }: { t: Dictionary; locale: Locale }) {
  const v = t.visit;
  const label =
    'text-subtle ltr:text-xs ltr:font-bold ltr:tracking-[0.12em] ltr:uppercase rtl:text-sm rtl:font-bold';
  return (
    <section id={sectionIds.visit} aria-labelledby="visit-title" className="py-[clamp(64px,9vw,104px)]">
      <Container className="flex flex-wrap items-stretch gap-10">
        <Reveal
          from="start"
          className="relative min-h-80 min-w-0 flex-[999_1_520px] overflow-hidden rounded-[28px] border border-[#e6d9e4] bg-[#efe6ee] sm:min-h-115"
        >
          <MapEmbed src={mapEmbedSrc(locale)} title={v.mapTitle} loadingLabel={v.loadMap} />
        </Reveal>

        <Reveal from="end" delay={0.15} className="flex flex-[1_1_280px] flex-col justify-between gap-8 py-2">
          <div className="flex flex-col gap-6.5">
            <h2 id="visit-title" className="text-[clamp(32px,4.4vw,46px)] leading-[1.1] font-bold">
              {v.title}
            </h2>
            <dl className="flex flex-col gap-6.5">
              <div className="flex flex-col gap-1.5">
                <dt className={label}>{v.address.label}</dt>
                <dd className="text-lg leading-normal">{v.address.value}</dd>
              </div>
              <div className="flex flex-col gap-1.5">
                <dt className={label}>{v.hours.label}</dt>
                <dd className="text-lg leading-normal">{v.hours.value}</dd>
              </div>
              <div className="flex flex-col gap-1.5">
                <dt className={label}>{v.phone}</dt>
                <dd>
                  <a href={telHref()} dir="ltr" className="text-lg leading-normal text-ink">
                    {site.contact.phone}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={whatsappHref(t.common.whatsappMessage)} icon="whatsapp">
              {v.whatsapp}
            </ButtonLink>
            <ButtonLink href={telHref()} variant="outline" icon="phone">
              {v.call}
            </ButtonLink>
            <ButtonLink href={mapsHref()} variant="outline" icon="pin">
              {v.openInMaps}
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
