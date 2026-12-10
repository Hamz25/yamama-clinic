import type { ComponentPropsWithoutRef } from 'react';
import { cn } from '@/lib/cn';
import { Container } from './Container';

const tones = {
  white: 'bg-white text-ink',
  tint: 'bg-tint text-ink',
  plum: 'bg-plum text-white',
} as const;

interface SectionProps extends ComponentPropsWithoutRef<'section'> {
  tone?: keyof typeof tones;
  /** Classes for the inner container (gap between header and content, etc.). */
  innerClassName?: string;
}

/** A page section: background tone, vertical rhythm and a centred container. */
export function Section({ tone = 'white', className, innerClassName, children, ...rest }: SectionProps) {
  return (
    <section className={cn('py-[clamp(64px,9vw,104px)]', tones[tone], className)} {...rest}>
      <Container className={cn('flex flex-col gap-10', innerClassName)}>{children}</Container>
    </section>
  );
}
