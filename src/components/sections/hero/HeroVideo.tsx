'use client';

import { useRef } from 'react';
import { SeekBar, VolumeControl, type VolumeLabels } from '@/components/elements';
import { lazyConfig } from '@/config/ui';
import { useLazyVideo } from '@/hooks/useLazyVideo';

interface HeroVideoProps {
  src: string;
  labels: VolumeLabels & { seek: string };
  videoName: string;
}

/**
 * Background film: starts muted and on its own (browsers only allow silent autoplay),
 * loads just after the page paints. The volume button turns the sound up, and the
 * timeline along the bottom can be clicked or dragged to any second.
 */
export function HeroVideo({ src, labels, videoName }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const video = useLazyVideo(videoRef, src, { autoPlay: true, delay: lazyConfig.heroVideoDelay });

  return (
    <>
      <div className="absolute inset-0 animate-ken-burns">
        <video
          ref={videoRef}
          src={video.src}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          controlsList="nodownload noremoteplayback"
          disablePictureInPicture
          aria-hidden="true"
          className="absolute inset-0 size-full animate-fade-in object-cover"
        />
      </div>
      <VolumeControl
        videoRef={videoRef}
        labels={labels}
        videoName={videoName}
        className="end-[clamp(20px,4vw,32px)] bottom-8"
      />
      <SeekBar
        videoRef={videoRef}
        label={`${labels.seek}, ${videoName}`}
        active={video.loaded}
        barClassName="bg-blush"
      />
    </>
  );
}
