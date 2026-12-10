'use client';

import { createContext, type ReactNode } from 'react';
import type { Direction, Locale } from '@/lib/i18n';

export interface DirectionContextValue {
  locale: Locale;
  dir: Direction;
}

export const DirectionContext = createContext<DirectionContextValue>({ locale: 'en', dir: 'ltr' });

/** Makes the page language and writing direction available to client components (carousels, sliders, motion). */
export function DirectionProvider({
  locale,
  dir,
  children,
}: DirectionContextValue & { children: ReactNode }) {
  return <DirectionContext.Provider value={{ locale, dir }}>{children}</DirectionContext.Provider>;
}
