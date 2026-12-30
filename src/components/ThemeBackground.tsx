'use client';

import { wedding } from '@/config/wedding';

export function ThemeBackground() {
  return (
    <div className="theme-bg" aria-hidden="true">
      <video
        className="theme-video"
        src={wedding.videos.loop}
        poster={wedding.videos.loopPoster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
    </div>
  );
}
