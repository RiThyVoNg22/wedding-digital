'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { wedding } from '@/config/wedding';

function getRemaining(target: number) {
  const diff = Math.max(0, target - Date.now());
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  return { diff, days, hours, minutes, seconds };
}

export function Countdown() {
  const target = new Date(wedding.date.iso).getTime();
  const [time, setTime] = useState(() => getRemaining(target));

  useEffect(() => {
    const id = window.setInterval(() => setTime(getRemaining(target)), 1000);
    return () => window.clearInterval(id);
  }, [target]);

  const started = time.diff <= 0;

  return (
    <section className="px-4 pt-8">
      <div className="relative overflow-hidden rounded-[1.75rem] shadow-card">
        <Image
          src={wedding.countdownPhoto}
          alt="Wedding couple"
          width={682}
          height={1024}
          className="h-[34rem] w-full object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#24301c]/80 via-[#24301c]/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 text-center font-khmer text-white">
          <h2 className="text-lg">ថ្ងៃរាប់ថយក្រោយ / COUNTDOWN</h2>
          {started ? (
            <div className="mt-4">
              <p className="text-3xl">Event Started</p>
              <p className="mt-1 text-sm">សម្រាប់ព្រឹត្តិការណ៍បានចាប់ផ្តើម</p>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-4 gap-2">
              {[
                [time.days, 'Days', 'ថ្ងៃ'],
                [time.hours, 'Hours', 'ម៉ោង'],
                [time.minutes, 'Minutes', 'នាទី'],
                [time.seconds, 'Seconds', 'វិនាទី'],
              ].map(([value, en, km]) => (
                <div key={en} className="rounded-2xl bg-white/15 px-1 py-2 backdrop-blur-sm">
                  <p className="text-2xl">{String(value).padStart(2, '0')}</p>
                  <p className="text-[10px] uppercase tracking-wide">{en}</p>
                  <p className="text-[10px]">{km}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
