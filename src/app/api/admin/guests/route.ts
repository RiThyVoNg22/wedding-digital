import { NextResponse } from 'next/server';
import { createGuest, isAdminPassword, listGuests, usingSupabase } from '@/lib/store';

function unauthorized() {
  return NextResponse.json({ error: 'Invalid admin password' }, { status: 401 });
}

export async function GET(request: Request) {
  const password = request.headers.get('x-admin-password');
  if (!isAdminPassword(password)) return unauthorized();
  try {
    const guests = await listGuests();
    return NextResponse.json({ guests, storage: usingSupabase() ? 'supabase' : 'local' });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to load guests' },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  const password = request.headers.get('x-admin-password');
  if (!isAdminPassword(password)) return unauthorized();
  try {
    const body = (await request.json()) as { name?: string };
    const name = body.name?.replace(/\s+/g, ' ').trim() ?? '';
    if (!name) {
      return NextResponse.json({ error: 'Guest name is required' }, { status: 400 });
    }
    if (name.length > 80) {
      return NextResponse.json({ error: 'Guest name is too long' }, { status: 400 });
    }
    const guest = await createGuest(name);
    return NextResponse.json({ guest });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to create guest' },
      { status: 500 },
    );
  }
}
