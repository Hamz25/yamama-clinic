'use client';

import type { ReactNode } from 'react';
import type { DirectionContextValue } from './DirectionProvider';
import { DirectionProvider } from './DirectionProvider';
import { MediaGuard } from './MediaGuard';
import { MotionProvider } from './MotionProvider';

/** Every client-side provider, in one place, so the layout stays short. */
export function AppProviders({ locale, dir, children }: DirectionContextValue & { children: ReactNode }) {
  return (
    <DirectionProvider locale={locale} dir={dir}>
      <MediaGuard />
      <MotionProvider>{children}</MotionProvider>
    </DirectionProvider>
  );
}
