import { normalizeGuestName } from '@/lib/guest';
import { getGuest } from '@/lib/store';

export async function resolveGuestName(options: {
  id?: string;
  to?: string | string[];
}): Promise<string> {
  if (options.id) {
    const guest = await getGuest(options.id);
    if (guest?.name) return normalizeGuestName(guest.name);
  }
  const to = Array.isArray(options.to) ? options.to[0] : options.to;
  return normalizeGuestName(to);
}
