import { WeddingApp } from '@/components/WeddingApp';
import { guestInviteTitle } from '@/lib/guest';
import { resolveGuestName } from '@/lib/resolveGuest';

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ to?: string }>;
};

export async function generateMetadata({ params, searchParams }: Props) {
  const { id } = await params;
  const { to } = await searchParams;
  const guestName = await resolveGuestName({ id, to });
  return { title: guestInviteTitle(guestName) };
}

export default async function GuestInvitePage({ params, searchParams }: Props) {
  const { id } = await params;
  const { to } = await searchParams;
  const guestName = await resolveGuestName({ id, to });
  return <WeddingApp guestName={guestName} />;
}
