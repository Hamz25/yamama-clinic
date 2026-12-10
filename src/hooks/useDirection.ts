'use client';

import { useContext } from 'react';
import { DirectionContext } from '@/providers/DirectionProvider';

/** Current language and writing direction. `sign` is +1 for left-to-right and -1 for right-to-left. */
export function useDirection() {
  const { locale, dir } = useContext(DirectionContext);
  return { locale, dir, isRtl: dir === 'rtl', sign: dir === 'rtl' ? -1 : 1 } as const;
}
