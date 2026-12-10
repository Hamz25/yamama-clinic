import { MediaCard, Reveal, Section, SectionHeader } from '@/components/elements';
import { media, type ServiceGroupId } from '@/content/media';
import { sectionIds } from '@/content/site';
import type { Dictionary } from '@/types/content';

const groups: ServiceGroupId[] = ['dental', 'beauty'];

/** Dental and beauty services, four photo tiles each, titles on a light plum shadow. */
export function Services({ t }: { t: Dictionary }) {
  const s = t.services;
  return (
    <Section id={sectionIds.services} aria-labelledby="services-title">
      <SectionHeader id="services-title" title={s.title} subtitle={s.subtitle} />
      {groups.map((group) => (
        <div key={group} className="flex flex-col gap-4.5">
          <Reveal as="h3" className="text-2xl font-bold text-plum">
            {s.groups[group]}
          </Reveal>
          <ul className="grid grid-cols-2 gap-[clamp(12px,2vw,24px)] lg:grid-cols-4">
            {media.services[group].map((service, i) => (
              <MediaCard
                key={service.id}
                as="li"
                image={service.image}
                alt={s.items[service.id]}
                title={s.items[service.id]}
                delay={i * 0.25}
              />
            ))}
          </ul>
        </div>
      ))}
    </Section>
  );
}
