create table if not exists guests (
  id text primary key,
  name text not null,
  created_at timestamptz not null default now()
);

create table if not exists greetings (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table guests enable row level security;
alter table greetings enable row level security;
