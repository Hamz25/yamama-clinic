import { MediaCard, Section, SectionHeader } from '@/components/elements';
import { media } from '@/content/media';
import { sectionIds } from '@/content/site';
import type { Dictionary } from '@/types/content';

/** The clinic's staff: portrait cards with name and role on a soft shadow. */
export function Team({ t }: { t: Dictionary }) {
  return (
    <Section id={sectionIds.team} aria-labelledby="team-title">
      <SectionHeader id="team-title" title={t.team.title} subtitle={t.team.subtitle} />
      <ul className="grid grid-cols-2 gap-[clamp(12px,2vw,24px)] lg:grid-cols-4">
        {media.team.map((member, i) => {
          const m = t.team.members[member.id];
          return (
            <MediaCard
              key={member.id}
              as="li"
              image={member.image}
              alt={`${m.name}, ${m.role}`}
              title={m.name}
              subtitle={m.role}
              ratio="aspect-[4/5]"
              delay={i * 0.25}
            />
          );
        })}
      </ul>
    </Section>
  );
}
