import { cn } from '@/lib/cn';
import { LOGO_PATH, LOGO_VIEWBOX } from './logo-path';

interface LogoProps {
  /** "plum" on light backgrounds, "white" on plum or photos. */
  tone?: 'plum' | 'white';
  title?: string;
  className?: string;
}

/** The Al Yamama logo, drawn inline as SVG (sharp at any size, no extra request). */
export function Logo({ tone = 'plum', title, className }: LogoProps) {
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={cn('block h-auto', tone === 'plum' ? 'text-plum' : 'text-white', className)}
    >
      <path fillRule="evenodd" fill="currentColor" d={LOGO_PATH} />
    </svg>
  );
}
