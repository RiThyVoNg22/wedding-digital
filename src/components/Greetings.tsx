'use client';

import { FormEvent, useEffect, useState } from 'react';
import Image from 'next/image';
import type { Greeting } from '@/lib/types';

type Props = {
  guestName: string;
};

export function Greetings({ guestName }: Props) {
  const [greetings, setGreetings] = useState<Greeting[]>([]);
  const [name, setName] = useState(guestName);
  const [nameSource, setNameSource] = useState(guestName);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  if (guestName !== nameSource) {
    setNameSource(guestName);
    setName(guestName);
  }

  useEffect(() => {
    fetch('/api/greetings')
      .then((res) => res.json())
      .then((data) => setGreetings(data.greetings ?? []))
      .catch(() => setGreetings([]));
  }, []);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus('');
    const res = await fetch('/api/greetings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, message }),
    });
    const data = await res.json();
    if (!res.ok) {
      setStatus(data.error || 'Could not send greeting');
      return;
    }
    setGreetings((current) => [data.greeting, ...current]);
    setMessage('');
    setStatus('Thank you for your wishes');
  }

  return (
    <section id="messages" className="px-4 pt-8">
      <article className="glass-card rounded-[1.75rem] px-5 py-7">
        <h2 className="section-title text-center text-xl">សារជូនពរ / Greeting Message</h2>
        <form onSubmit={onSubmit} className="mt-5 space-y-3 font-kantumruy">
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="min-h-12 w-full rounded-2xl border border-blush-200 bg-white/80 px-4 font-kantumruy text-sm outline-none"
            placeholder="Your name"
            required
          />
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            className="min-h-28 w-full rounded-2xl border border-blush-200 bg-white/80 px-4 py-3 font-kantumruy text-sm outline-none"
            placeholder="Write your blessing"
            required
          />
          <button type="submit" className="block w-full border-0 bg-transparent p-0" aria-label="Send Greeting Messages">
            <Image
              src="/theme/send-greeting.png"
              alt="Send Greeting Messages"
              width={2170}
              height={725}
              className="theme-button"
            />
          </button>
          {status && <p className="text-center text-sm text-blush-600">{status}</p>}
        </form>
        <div className="mt-6 space-y-3">
          {greetings.length === 0 && (
            <p className="text-center text-sm text-blush-500">Be the first to send a blessing.</p>
          )}
          {greetings.map((greeting) => (
            <div key={greeting.id} className="rounded-2xl bg-white/70 px-4 py-3">
              <p className="font-kantumruy text-sm font-semibold text-blush-800">{greeting.name}</p>
              <p className="mt-1 font-kantumruy text-sm leading-6 text-ink">{greeting.message}</p>
              <p className="mt-2 text-[11px] text-blush-500">
                {new Date(greeting.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}
