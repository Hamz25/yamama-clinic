'use client';

import { m, type Variants } from 'motion/react';
import type { CSSProperties, ReactNode } from 'react';
import { motionConfig } from '@/config/ui';
import { useDirection } from '@/hooks/useDirection';

/** Where the element comes from: below, the start side, the end side, a scale "pop", or a plain fade. */
export type RevealFrom = 'up' | 'start' | 'end' | 'pop' | 'fade';

const tags = {
  div: m.div,
  section: m.section,
  article: m.article,
  figure: m.figure,
  header: m.header,
  li: m.li,
  ol: m.ol,
  ul: m.ul,
  span: m.span,
  p: m.p,
  h1: m.h1,
  h2: m.h2,
  h3: m.h3,
} as const;

interface RevealProps {
  as?: keyof typeof tags;
  from?: RevealFrom;
  /** Seconds to wait before animating (use for staggered groups). */
  delay?: number;
  /** Animate right away on page load instead of when scrolled into view (hero). */
  immediate?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  id?: string;
}

const EASE = [0.2, 0.7, 0.2, 1] as const;
const EASE_POP = [0.34, 1.56, 0.64, 1] as const;

/**
 * Fades and slides its content in when it scrolls into view ("lazy" reveal for text, photos and videos).
 * Mirrors left/right automatically in Arabic. Respects reduced-motion settings (see MotionProvider).
 */
export function Reveal({
  as = 'div',
  from = 'up',
  delay = 0,
  immediate = false,
  children,
  ...rest
}: RevealProps) {
  const { sign } = useDirection();
  const d = motionConfig.distance;
  const hidden =
    from === 'up'
      ? { opacity: 0, y: d }
      : from === 'start'
        ? { opacity: 0, x: -60 * sign }
        : from === 'end'
          ? { opacity: 0, x: 60 * sign }
          : from === 'pop'
            ? { opacity: 0, scale: 0.4 }
            : { opacity: 0 };

  const variants: Variants = {
    hidden,
    shown: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: { duration: motionConfig.duration, delay, ease: from === 'pop' ? EASE_POP : EASE },
    },
  };

  const Tag = tags[as];
  const trigger = immediate
    ? { animate: 'shown' }
    : {
        whileInView: 'shown',
        viewport: { once: motionConfig.revealOnce, amount: motionConfig.revealAmount },
      };

  return (
    <Tag data-reveal="" initial="hidden" variants={variants} {...trigger} {...rest}>
      {children}
    </Tag>
  );
}
