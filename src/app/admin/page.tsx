'use client';

import { FormEvent, useMemo, useState } from 'react';
import type { Guest } from '@/lib/types';

export default function AdminPage() {
  const [password, setPassword] = useState('');
  const [authed, setAuthed] = useState(false);
  const [name, setName] = useState('');
  const [guests, setGuests] = useState<Guest[]>([]);
  const [storage, setStorage] = useState('');
  const [error, setError] = useState('');
  const origin = useMemo(() => (typeof window === 'undefined' ? '' : window.location.origin), []);

  async function loadGuests(nextPassword = password) {
    const res = await fetch('/api/admin/guests', {
      headers: { 'x-admin-password': nextPassword },
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Could not load guests');
    }
    setGuests(data.guests ?? []);
    setStorage(data.storage ?? '');
  }

  async function onLogin(event: FormEvent) {
    event.preventDefault();
    setError('');
    try {
      await loadGuests(password);
      setAuthed(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    }
  }

  async function onCreate(event: FormEvent) {
    event.preventDefault();
    setError('');
    const res = await fetch('/api/admin/guests', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-password': password,
      },
      body: JSON.stringify({ name }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || 'Could not create guest');
      return;
    }
    setName('');
    await loadGuests();
  }

  async function copyLink(id: string) {
    await navigator.clipboard.writeText(`${origin}/g/${id}`);
  }

  async function deleteLink(guest: Guest) {
    if (!window.confirm(`Delete the link for ${guest.name}?`)) return;
    setError('');
    const res = await fetch(`/api/admin/guests?id=${encodeURIComponent(guest.id)}`, {
      method: 'DELETE',
      headers: { 'x-admin-password': password },
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || 'Could not delete guest');
      return;
    }
    await loadGuests();
  }

  if (!authed) {
    return (
      <main className="mx-auto flex min-h-[100svh] max-w-md items-center px-4">
        <form onSubmit={onLogin} className="glass-card w-full rounded-3xl p-6">
          <h1 className="font-display text-3xl text-blush-800">Guest Admin</h1>
          <p className="mt-2 text-sm text-blush-600">Enter the admin password to create invitation links.</p>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-5 min-h-12 w-full rounded-2xl border border-blush-200 px-4"
            placeholder="Admin password"
            required
          />
          <button type="submit" className="mt-4 min-h-12 w-full rounded-full bg-blush-600 text-white">
            Open admin
          </button>
          {error && <p className="mt-3 text-sm text-blush-700">{error}</p>}
        </form>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-[100svh] max-w-2xl px-4 py-8">
      <h1 className="font-display text-3xl text-blush-800">Invitation links</h1>
      <p className="mt-2 text-sm text-blush-600">
        Add a guest name, then copy the unique link to send on Telegram.
        {storage ? ` Storage: ${storage}.` : ''}
      </p>
      <form onSubmit={onCreate} className="glass-card mt-6 flex flex-col gap-3 rounded-3xl p-5 sm:flex-row">
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="min-h-12 flex-1 rounded-2xl border border-blush-200 px-4"
          placeholder="Ms. Liya and Rith"
          required
        />
        <button type="submit" className="min-h-12 rounded-full bg-blush-600 px-5 text-white">
          Create link
        </button>
      </form>
      {error && <p className="mt-3 text-sm text-blush-700">{error}</p>}
      <div className="mt-6 space-y-3">
        {guests.map((guest) => (
          <div key={guest.id} className="glass-card rounded-2xl px-4 py-3">
            <p className="font-medium text-blush-800">{guest.name}</p>
            <p className="mt-1 break-all text-sm text-blush-600">
              {origin}/g/{guest.id}
            </p>
            <div className="mt-2 flex gap-4">
              <button
                type="button"
                onClick={() => copyLink(guest.id)}
                className="text-sm text-blush-700 underline"
              >
                Copy link
              </button>
              <button
                type="button"
                onClick={() => deleteLink(guest)}
                className="text-sm text-blush-700 underline"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
