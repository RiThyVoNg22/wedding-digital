'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { wedding } from '@/config/wedding';
import { Envelope } from '@/components/Envelope';
import { OpeningSequence } from '@/components/OpeningSequence';
import { ThemeBackground } from '@/components/ThemeBackground';
import { Petals } from '@/components/Petals';
import { InvitationCards } from '@/components/InvitationCards';
import { Countdown } from '@/components/Countdown';
import { Agenda } from '@/components/Agenda';
import { Location } from '@/components/Location';
import { Gallery } from '@/components/Gallery';
import { ThankYou } from '@/components/ThankYou';
import { Greetings } from '@/components/Greetings';
import { Footer } from '@/components/Footer';
import { BottomDock } from '@/components/BottomDock';
import { MusicToggle } from '@/components/MusicToggle';
import { SwipeHint } from '@/components/SwipeHint';
import { Reveal } from '@/components/Reveal';

type Props = {
  guestName: string;
};

type Phase = 'cover' | 'opening' | 'invite';

export function WeddingApp({ guestName }: Props) {
  const [phase, setPhase] = useState<Phase>('cover');
  const [muted, setMuted] = useState(false);
  const [warmOpening, setWarmOpening] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const finishedRef = useRef(false);

  useEffect(() => {
    if (phase !== 'cover') return;
    const id = window.setTimeout(() => setWarmOpening(true), 1500);
    return () => window.clearTimeout(id);
  }, [phase]);

  useEffect(() => {
    document.title = `${wedding.titleKm} ${guestName}`;
  }, [guestName]);

  useEffect(() => {
    document.body.style.overflow = phase === 'invite' ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [phase]);

  const finishOpening = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setPhase('invite');
  }, []);

  async function openInvite() {
    if (phase !== 'cover') return;
    setPhase('opening');
    const audio = audioRef.current;
    if (!audio) return;
    try {
      audio.muted = false;
      await audio.play();
      setMuted(false);
    } catch {
      setMuted(true);
    }
  }

  function toggleMute() {
    const audio = audioRef.current;
    if (!audio) return;
    const next = !muted;
    audio.muted = next;
    if (!next) {
      void audio.play();
    }
    setMuted(next);
  }

  return (
    <>
      <audio ref={audioRef} src={wedding.music} loop preload="none" />
      {phase !== 'invite' ? (
        <div className="stage-shell">
          <Envelope guestName={guestName} opening={phase === 'opening'} onOpen={openInvite} />
          <video
            src={wedding.videos.open}
            preload={warmOpening || phase === 'opening' ? 'auto' : 'none'}
            muted
            playsInline
            className="hidden"
          />
          {phase === 'opening' && <OpeningSequence onEnded={finishOpening} />}
        </div>
      ) : (
        <div className="invite-shell">
          <ThemeBackground />
          <Petals />
          <MusicToggle muted={muted} onToggle={toggleMute} />
          <main className="invite-column dock-safe">
            <Reveal immediate>
              <InvitationCards />
            </Reveal>
            <Reveal>
              <Countdown />
            </Reveal>
            <Reveal>
              <Agenda />
            </Reveal>
            <Reveal>
              <Gallery />
            </Reveal>
            <Reveal>
              <Location />
            </Reveal>
            <Reveal>
              <ThankYou />
            </Reveal>
            <Reveal>
              <Greetings guestName={guestName} />
            </Reveal>
            <Reveal>
              <Footer />
            </Reveal>
          </main>
          <SwipeHint />
          <BottomDock />
        </div>
      )}
    </>
  );
}
