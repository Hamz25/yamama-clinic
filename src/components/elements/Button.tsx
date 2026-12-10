import type { ComponentPropsWithoutRef } from 'react';
import { cn } from '@/lib/cn';
import { Icon, type IconName } from './Icon';

const variants = {
  primary: 'bg-plum text-white hover:bg-plum-hover hover:text-white',
  outline: 'border-[1.5px] border-line text-plum hover:border-plum hover:text-plum',
  light: 'bg-white text-plum hover:bg-on-plum-soft hover:text-plum',
  outlineLight: 'border-[1.5px] border-white/70 text-white hover:bg-white/10 hover:text-white',
} as const;

const sizes = {
  md: 'min-h-12 px-6.5 text-base',
  sm: 'min-h-11 px-5 text-base',
} as const;

export interface ButtonStyleProps {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  icon?: IconName;
  /** Icon after the text instead of before it. */
  iconEnd?: boolean;
}

export const buttonClass = ({ variant = 'primary', size = 'md' }: ButtonStyleProps = {}) =>
  cn(
    'inline-flex items-center justify-center gap-2 rounded-full font-bold whitespace-nowrap',
    'transition-[background-color,color,border-color,scale] duration-300 ease-brand active:scale-[0.98]',
    variants[variant],
    sizes[size],
  );

type ButtonLinkProps = ButtonStyleProps & ComponentPropsWithoutRef<'a'>;

/** A link that looks like a button (all calls-to-action on the site are links). */
export function ButtonLink({ variant, size, icon, iconEnd, className, children, ...rest }: ButtonLinkProps) {
  const external = typeof rest.href === 'string' && /^https?:/.test(rest.href);
  return (
    <a
      className={cn(buttonClass({ variant, size }), className)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {icon && !iconEnd && <Icon name={icon} size={18} />}
      {children}
      {icon && iconEnd && <Icon name={icon} size={16} strokeWidth={2.2} />}
    </a>
  );
}
