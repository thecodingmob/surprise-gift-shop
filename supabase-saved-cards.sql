-- Surprise!! account-synced saved cards.
-- Run once in Supabase SQL Editor. Until then, "Keep on this phone"
-- stays local to that device and the site keeps working.
create table if not exists public.saved_cards (
  user_email text not null,
  slug text not null,
  created_at timestamptz not null default now(),
  primary key (user_email, slug)
);
alter table public.saved_cards enable row level security;
-- No public policies: only the server (service role) reads/writes.
create index if not exists saved_cards_user_email_idx
  on public.saved_cards (user_email, created_at desc);
