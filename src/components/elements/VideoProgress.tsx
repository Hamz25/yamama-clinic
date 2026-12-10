import { cn } from '@/lib/cn';

/** Thin progress line along the bottom of a video. Grows from the start side. */
export function VideoProgress({
  value,
  className,
  barClassName,
}: {
  value: number;
  className?: string;
  barClassName?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-x-0 bottom-0 h-0.75 bg-white/25', className)}
    >
      <div
        className={cn('h-full origin-left bg-white rtl:origin-right', barClassName)}
        style={{ transform: `scaleX(${value})` }}
      />
    </div>
  );
}
