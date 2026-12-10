import type { ComponentPropsWithoutRef, ElementType } from 'react';
import { cn } from '@/lib/cn';

type ContainerProps<T extends ElementType> = { as?: T } & ComponentPropsWithoutRef<T>;

/** Centres content and gives it the site's side padding (max 1280px wide). */
export function Container<T extends ElementType = 'div'>({ as, className, ...rest }: ContainerProps<T>) {
  const Tag: ElementType = as ?? 'div';
  return <Tag className={cn('mx-auto w-full max-w-7xl px-[clamp(20px,4vw,32px)]', className)} {...rest} />;
}
