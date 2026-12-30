'use client';

import Image from 'next/image';
import { wedding } from '@/config/wedding';

type Props = {
  guestName: string;
  opening: boolean;
  onOpen: () => void;
};

export function Envelope({ guestName, opening, onOpen }: Props) {
  return (
    <div className={`cover-stage ${opening ? 'is-opening' : ''}`}>
      <video
        className="theme-video"
        src={wedding.videos.cover}
        poster={wedding.videos.coverPoster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
      <div className="cover-overlay">
        <h1 className="cover-guest">{guestName}</h1>
        <Image src={wedding.lineName} alt="" width={287} height={14} className="cover-line" />
        <button type="button" onClick={onOpen} aria-label="Open invitation" className="cover-open">
          <Image src={wedding.openButton} alt="Click to Open The Invitation" width={280} height={94} />
        </button>
      </div>
    </div>
  );
}
