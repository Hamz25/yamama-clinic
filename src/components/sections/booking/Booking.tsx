import { Reveal, Section, SectionHeader, type IconName } from '@/components/elements';
import { sectionIds } from '@/content/site';
import type { Dictionary } from '@/types/content';
import { BookingStep } from './BookingStep';

const stepIcons: IconName[] = ['chat', 'user', 'clipboard', 'star'];

/** How booking works, then what to expect on the first visit. */
export function Booking({ t }: { t: Dictionary }) {
  const b = t.booking;
  return (
    <Section id={sectionIds.booking} tone="tint" aria-labelledby="booking-title" innerClassName="gap-14">
      <SectionHeader id="booking-title" title={b.title} subtitle={b.subtitle} />
      <ol className="grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4">
        {b.steps.map((step, i) => (
          <BookingStep
            key={step.title}
            number={i + 1}
            icon={stepIcons[i] ?? 'star'}
            title={step.title}
            text={step.text}
            delay={i * 0.25}
          />
        ))}
      </ol>
      <Reveal className="flex flex-wrap items-center justify-center gap-3">
        <span className="me-2 text-base font-bold">{b.firstVisit.title}</span>
        {b.firstVisit.items.map((item) => (
          <span key={item} className="rounded-full border border-[#e6d9e4] bg-white px-4 py-2.5 text-[15px]">
            {item}
          </span>
        ))}
      </Reveal>
    </Section>
  );
}
