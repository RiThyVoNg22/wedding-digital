import { wedding } from '@/config/wedding';

export function normalizeGuestName(value: string | null | undefined): string {
  const name = (value ?? '').replace(/\s+/g, ' ').trim();
  return name || wedding.defaultGuestName;
}

export function guestInviteTitle(guestName: string): string {
  return `${wedding.titleKm} ${wedding.inviteLineKm} ${guestName}`;
}

export function createGuestId(): string {
  const alphabet = 'abcdefghijkmnopqrstuvwxyz23456789';
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (byte) => alphabet[byte % alphabet.length]).join('');
}
