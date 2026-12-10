'use client';

import { useRef, useState } from 'react';
import { Icon } from '@/components/elements';
import { useInView } from '@/hooks/useInView';
import { lazyConfig } from '@/config/ui';
import { cn } from '@/lib/cn';

interface MapEmbedProps {
  src: string;
  title: string;
  loadingLabel: string;
}

/** Google Maps, added to the page only when the visitor scrolls near it. */
export function MapEmbed({ src, title, loadingLabel }: MapEmbedProps) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { rootMargin: lazyConfig.rootMargin, once: true });
  const [loaded, setLoaded] = useState(false);

  return (
    <div ref={ref} className="absolute inset-0">
      <div
        aria-hidden={loaded}
        className={cn(
          'absolute inset-0 flex flex-col items-center justify-center gap-3 bg-mist text-plum transition-opacity duration-500',
          loaded && 'opacity-0',
        )}
      >
        <Icon name="pin" size={40} strokeWidth={1.6} className="animate-pulse" />
        <span className="text-sm font-semibold">{loadingLabel}</span>
      </div>
      {near && (
        <iframe
          src={src}
          title={title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          onLoad={() => setLoaded(true)}
          className={cn(
            'absolute inset-0 size-full border-0 transition-opacity duration-700',
            loaded ? 'opacity-100' : 'opacity-0',
          )}
        />
      )}
    </div>
  );
}
