import { WeddingApp } from '@/components/WeddingApp';
import { inviteMetadata } from '@/lib/inviteMetadata';
import { resolveGuestName } from '@/lib/resolveGuest';

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ to?: string }>;
};

export async function generateMetadata({ params, searchParams }: Props) {
  const { id } = await params;
  const { to } = await searchParams;
  const guestName = await resolveGuestName({ id, to });
  return inviteMetadata(guestName, `/g/${id}`);
}

export default async function GuestInvitePage({ params, searchParams }: Props) {
  const { id } = await params;
  const { to } = await searchParams;
  const guestName = await resolveGuestName({ id, to });
  return <WeddingApp guestName={guestName} />;
}
