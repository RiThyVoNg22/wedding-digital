import { NextResponse } from 'next/server';
import { createGreeting, listGreetings } from '@/lib/store';

export async function GET() {
  try {
    const greetings = await listGreetings();
    return NextResponse.json({ greetings });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to load greetings' },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { name?: string; message?: string };
    const name = body.name?.replace(/\s+/g, ' ').trim() ?? '';
    const message = body.message?.replace(/\s+/g, ' ').trim() ?? '';
    if (!name || !message) {
      return NextResponse.json({ error: 'Name and message are required' }, { status: 400 });
    }
    if (name.length > 80 || message.length > 600) {
      return NextResponse.json({ error: 'Greeting is too long' }, { status: 400 });
    }
    const greeting = await createGreeting(name, message);
    return NextResponse.json({ greeting });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to save greeting' },
      { status: 500 },
    );
  }
}
