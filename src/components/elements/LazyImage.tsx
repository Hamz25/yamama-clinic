'use client';

import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';
import { cn } from '@/lib/cn';

interface LazyImageProps extends Omit<ImageProps, 'fill' | 'onLoad' | 'draggable'> {
  /** Extra classes for the <img> itself. */
  imgClassName?: string;
}

/**
 * Fills its (relatively positioned) parent with an optimised photo.
 * Loads lazily (only near the screen) unless `priority` is set, and fades in once downloaded.
 */
export function LazyImage({ className, imgClassName, sizes = '100vw', alt, ...rest }: LazyImageProps) {
  const [loaded, setLoaded] = useState(false);
  return (
    <span className={cn('absolute inset-0 block overflow-hidden bg-media', className)}>
      <Image
        fill
        sizes={sizes}
        alt={alt}
        quality={80}
        draggable={false}
        onLoad={() => setLoaded(true)}
        className={cn(
          'object-cover transition-opacity duration-700 ease-brand',
          loaded ? 'opacity-100' : 'opacity-0',
          imgClassName,
        )}
        {...rest}
      />
    </span>
  );
}
