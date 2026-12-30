import { WeddingApp } from '@/components/WeddingApp';
import { guestInviteTitle } from '@/lib/guest';
import { resolveGuestName } from '@/lib/resolveGuest';

type Props = {
  searchParams: Promise<{ to?: string }>;
};

export async function generateMetadata({ searchParams }: Props) {
  const { to } = await searchParams;
  const guestName = await resolveGuestName({ to });
  return { title: guestInviteTitle(guestName) };
}

export default async function Home({ searchParams }: Props) {
  const { to } = await searchParams;
  const guestName = await resolveGuestName({ to });
  return <WeddingApp guestName={guestName} />;
}
