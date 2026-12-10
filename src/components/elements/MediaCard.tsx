import { cn } from '@/lib/cn';
import { LazyImage } from './LazyImage';
import { Reveal } from './Reveal';

interface MediaCardProps {
  image: string;
  alt: string;
  title: string;
  subtitle?: string;
  /** CSS aspect ratio class, e.g. "aspect-square". */
  ratio?: string;
  delay?: number;
  sizes?: string;
  /** Lifts slightly on hover (used for offers). */
  lift?: boolean;
  as?: 'div' | 'article' | 'li';
  titleClassName?: string;
}

/** Photo card with its title on a soft plum shadow at the bottom (services, team, offers). */
export function MediaCard({
  image,
  alt,
  title,
  subtitle,
  ratio = 'aspect-square',
  delay = 0,
  sizes = '(min-width: 1024px) 25vw, 50vw',
  lift,
  as = 'div',
  titleClassName,
}: MediaCardProps) {
  return (
    <Reveal
      as={as}
      delay={delay}
      className={cn(
        'group relative overflow-hidden rounded-[22px]',
        ratio,
        lift && 'transition-transform duration-500 ease-brand hover:-translate-y-1.5',
      )}
    >
      <LazyImage
        src={image}
        alt={alt}
        sizes={sizes}
        imgClassName="transition-[opacity,scale] duration-700 group-hover:scale-[1.04]"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-0.5 bg-linear-to-t from-plum-night/78 to-plum-night/0 px-5 pt-16 pb-4.5 text-white">
        <h3 className={cn('text-[19px] font-bold', titleClassName)}>{title}</h3>
        {subtitle && <span className="text-[15px] text-on-plum-soft">{subtitle}</span>}
      </div>
    </Reveal>
  );
}
