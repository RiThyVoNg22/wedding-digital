import { mkdir, readFile, writeFile } from 'fs/promises';
import path from 'path';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { createGuestId } from '@/lib/guest';
import type { Greeting, Guest } from '@/lib/types';

type StoreData = {
  guests: Guest[];
  greetings: Greeting[];
};

const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'store.json');

function getSupabase(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

async function readLocal(): Promise<StoreData> {
  try {
    const raw = await readFile(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw) as StoreData;
    return {
      guests: parsed.guests ?? [],
      greetings: parsed.greetings ?? [],
    };
  } catch {
    return { guests: [], greetings: [] };
  }
}

async function writeLocal(data: StoreData) {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

export async function listGuests(): Promise<Guest[]> {
  const supabase = getSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from('guests')
      .select('id, name, created_at')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return (data ?? []).map((row) => ({
      id: row.id,
      name: row.name,
      createdAt: row.created_at,
    }));
  }
  const local = await readLocal();
  return [...local.guests].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getGuest(id: string): Promise<Guest | null> {
  const supabase = getSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from('guests')
      .select('id, name, created_at')
      .eq('id', id)
      .maybeSingle();
    if (error) throw error;
    if (!data) return null;
    return { id: data.id, name: data.name, createdAt: data.created_at };
  }
  const local = await readLocal();
  return local.guests.find((guest) => guest.id === id) ?? null;
}

export async function createGuest(name: string): Promise<Guest> {
  const guest: Guest = {
    id: createGuestId(),
    name,
    createdAt: new Date().toISOString(),
  };
  const supabase = getSupabase();
  if (supabase) {
    const { error } = await supabase.from('guests').insert({
      id: guest.id,
      name: guest.name,
      created_at: guest.createdAt,
    });
    if (error) throw error;
    return guest;
  }
  const local = await readLocal();
  local.guests.push(guest);
  await writeLocal(local);
  return guest;
}

export async function deleteGuest(id: string): Promise<boolean> {
  const supabase = getSupabase();
  if (supabase) {
    const { data, error } = await supabase.from('guests').delete().eq('id', id).select('id');
    if (error) throw error;
    return (data ?? []).length > 0;
  }
  const local = await readLocal();
  const nextGuests = local.guests.filter((guest) => guest.id !== id);
  if (nextGuests.length === local.guests.length) return false;
  local.guests = nextGuests;
  await writeLocal(local);
  return true;
}

export async function listGreetings(): Promise<Greeting[]> {
  const supabase = getSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from('greetings')
      .select('id, name, message, created_at')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return (data ?? []).map((row) => ({
      id: row.id,
      name: row.name,
      message: row.message,
      createdAt: row.created_at,
    }));
  }
  const local = await readLocal();
  return [...local.greetings].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function createGreeting(name: string, message: string): Promise<Greeting> {
  const greeting: Greeting = {
    id: crypto.randomUUID(),
    name,
    message,
    createdAt: new Date().toISOString(),
  };
  const supabase = getSupabase();
  if (supabase) {
    const { error } = await supabase.from('greetings').insert({
      id: greeting.id,
      name: greeting.name,
      message: greeting.message,
      created_at: greeting.createdAt,
    });
    if (error) throw error;
    return greeting;
  }
  const local = await readLocal();
  local.greetings.unshift(greeting);
  await writeLocal(local);
  return greeting;
}

export function isAdminPassword(password: string | null | undefined): boolean {
  const expected = process.env.ADMIN_PASSWORD || 'wedding-admin';
  return Boolean(password) && password === expected;
}

export function usingSupabase(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}
