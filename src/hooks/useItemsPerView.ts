'use client';

import { useMediaQuery } from './useMediaQuery';

export interface ItemsPerView {
  base: number;
  md: number;
  lg: number;
}

/** How many carousel cards fit on the current screen (Tailwind md = 768px, lg = 1024px). */
export function useItemsPerView({ base, md, lg }: ItemsPerView): number {
  const isMd = useMediaQuery('(min-width: 768px)', true);
  const isLg = useMediaQuery('(min-width: 1024px)', true);
  if (isLg) return lg;
  if (isMd) return md;
  return base;
}
