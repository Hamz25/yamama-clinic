'use client';

import { useRef, useState } from 'react';
import { Icon, LazyImage, SeekBar, VolumeControl, type VolumeLabels } from '@/components/elements';
import { useExclusivePlayback } from '@/hooks/useExclusivePlayback';
import { useLazyVideo } from '@/hooks/useLazyVideo';

interface ReelCardProps {
  id: string;
  video: string;
  poster: string;
  name: string;
  labels: VolumeLabels & { play: string; pause: string; seek: string };
}

/**
 * A vertical video.
 * - Before it starts: only a play button.
 * - Playing: volume button + timeline (click or drag to jump to any second).
 * - Paused: the volume button fades away; the play button and timeline stay.
 * Only one reel plays at a time.
 */
export function ReelCard({ id, video, poster, name, labels }: ReelCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(true);
  const lazy = useLazyVideo(videoRef, video);
  useExclusivePlayback(videoRef, id);

  const start = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = false;
    setStarted(true);
    el.play().catch(() => {
      // Some browsers refuse sound without a gesture they trust: fall back to muted.
      el.muted = true;
      el.play().catch(() => undefined);
    });
  };

  const toggle = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => undefined);
    else el.pause();
  };

  return (
    <div className="relative aspect-[9/16] overflow-hidden rounded-[22px] bg-plum-soft">
      <LazyImage
        src={poster}
        alt=""
        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
        className="bg-plum-soft"
      />
      <video
        ref={videoRef}
        src={lazy.src}
        poster={lazy.loaded ? poster : undefined}
        playsInline
        loop
        preload="metadata"
        controlsList="nodownload noremoteplayback"
        disablePictureInPicture
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
        onClick={started ? toggle : undefined}
        className={
          started
            ? 'absolute inset-0 size-full cursor-pointer object-cover'
            : 'absolute inset-0 size-full object-cover opacity-0'
        }
        aria-label={name}
      />

      {(!started || paused) && (
        <button
          type="button"
          aria-label={`${labels.play} ${name}`}
          onClick={started ? toggle : start}
          className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 animate-fade-in items-center justify-center rounded-full bg-white text-plum shadow-float transition-transform duration-300 ease-brand hover:scale-110"
        >
          <Icon name="play" size={24} />
        </button>
      )}

      {started && (
        <>
          <VolumeControl
            videoRef={videoRef}
            labels={labels}
            videoName={name}
            startWithSound
            hidden={paused}
            className="end-3 bottom-7"
          />
          <SeekBar videoRef={videoRef} label={`${labels.seek}, ${name}`} />
        </>
      )}
    </div>
  );
}
