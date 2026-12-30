import { WeddingApp } from '@/components/WeddingApp';
import { inviteMetadata } from '@/lib/inviteMetadata';
import { resolveGuestName } from '@/lib/resolveGuest';

type Props = {
  searchParams: Promise<{ to?: string }>;
};

export async function generateMetadata({ searchParams }: Props) {
  const { to } = await searchParams;
  const guestName = await resolveGuestName({ to });
  const query = to ? `/?to=${encodeURIComponent(to)}` : '/';
  return inviteMetadata(guestName, query);
}

export default async function Home({ searchParams }: Props) {
  const { to } = await searchParams;
  const guestName = await resolveGuestName({ to });
  return <WeddingApp guestName={guestName} />;
}
