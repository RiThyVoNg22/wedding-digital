'use client';

import { useEffect, useRef } from 'react';
import { wedding } from '@/config/wedding';

type Props = {
  onEnded: () => void;
};

export function OpeningSequence({ onEnded }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    const play = video.play();
    if (play) {
      play.catch(() => onEnded());
    }
    const fallback = window.setTimeout(onEnded, 14000);
    return () => {
      window.clearTimeout(fallback);
    };
  }, [onEnded]);

  return (
    <div className="opening-stage">
      <video
        ref={videoRef}
        className="theme-video"
        src={wedding.videos.open}
        poster={wedding.videos.openPoster}
        muted
        playsInline
        preload="auto"
        onEnded={onEnded}
        onError={onEnded}
      />
    </div>
  );
}
