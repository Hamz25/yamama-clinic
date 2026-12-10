import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Reveal } from './Reveal';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  /** For dark (plum) sections. */
  light?: boolean;
  /** Optional element on the end side, e.g. a link button. */
  action?: ReactNode;
  id?: string;
}

/** Section title on the start side, a short line or action on the end side. */
export function SectionHeader({ title, subtitle, light, action, id }: SectionHeaderProps) {
  return (
    <Reveal className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
      <h2
        id={id}
        className={cn(
          'text-[clamp(32px,4.4vw,46px)] leading-[1.1] font-bold',
          light ? 'text-white' : 'text-ink',
        )}
      >
        {title}
      </h2>
      {subtitle && <p className={cn('text-[17px]', light ? 'text-on-plum' : 'text-muted')}>{subtitle}</p>}
      {action}
    </Reveal>
  );
}
