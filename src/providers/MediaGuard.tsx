'use client';

import { mediaConfig } from '@/config/ui';
import { useMediaProtection } from '@/hooks/useMediaProtection';

/** Turns on photo/video protection for the whole site (switch in config/ui.ts). Renders nothing. */
export function MediaGuard() {
  useMediaProtection(mediaConfig.protect);
  return null;
}
