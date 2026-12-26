-- Surprise!! shared Christmas cards (send-a-card links) + combo pricing.
-- One run does both: creates shared_cards AND adds the optional
-- vendor-set price column to combos, so shop owners can price their
-- own combos in the dashboard.
-- Run this whole file once in Supabase Dashboard -> project "surprise"
-- -> SQL Editor -> New query -> paste -> Run. Safe to run again.
-- Access model matches the rest of the app: Row Level Security is ON
-- with no public policies. Only the Vercel serverless functions
-- (service role key) can read/write. Sender email is stored for usage
-- tracking and is never returned to card recipients.

create extension if not exists pgcrypto;

create table if not exists public.shared_cards (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,            -- unguessable short link code: /c/<slug>
  occasion text not null default 'christmas', -- christmas or boxing-day
  group_name text not null check (group_name in ('friends','bestie','lovers','tech-bro','family','parents','siblings','uncles','aunties','relatives','grandparents','cousins','mentor-boss','pastor','colleagues','neighbours','tech-group','school-class-group','family-group','church-group','office-team','study-group','alumni-group','community-group','sports-group','business-group','others')),
  headline text not null,
  message text not null,
  palette text not null default 'green',
  motif text not null default 'tree',
  recipient_name text not null default '',
  sender_name text not null default '',
  sender_email text not null,           -- tracking only, never shown to recipient
  tone text not null default 'warm',
  memory_line text not null default '',
  is_custom boolean not null default false,
  view_count integer not null default 0,
  created_at timestamptz not null default now(),
  opened_at timestamptz,
  reaction text not null default '',
  reaction_reply text not null default '',
  reaction_name text not null default '',
  reacted_at timestamptz,
  last_viewed_at timestamptz
);

alter table public.shared_cards enable row level security;

-- No anon/authenticated policies on purpose: the service role used by
-- the Vercel functions bypasses RLS; browsers never talk to this table
-- directly.

create index if not exists shared_cards_created_idx on public.shared_cards(created_at desc);
create index if not exists shared_cards_sender_email_idx on public.shared_cards(sender_email);

-- Check after running (expect 0 before the first card is sent):
-- select count(*) from public.shared_cards;

-- Combo pricing: optional vendor-set price for a whole combo.
-- Null means the site adds up the item prices, or shows
-- "Get price on WhatsApp" if any item has no price yet.
alter table public.combos add column if not exists price numeric;

-- Intentional cards (existing installs):
alter table public.shared_cards add column if not exists tone text not null default 'warm';
alter table public.shared_cards add column if not exists memory_line text not null default '';

-- Card opened + reaction tracking (existing installs):
alter table public.shared_cards add column if not exists opened_at timestamptz;
alter table public.shared_cards add column if not exists reaction text not null default '';
alter table public.shared_cards add column if not exists reaction_reply text not null default '';
alter table public.shared_cards add column if not exists reaction_name text not null default '';
alter table public.shared_cards add column if not exists reacted_at timestamptz;

-- Expanded card groups (existing installs): allow all 17 groups.
alter table public.shared_cards drop constraint if exists shared_cards_group_name_check;
alter table public.shared_cards add constraint shared_cards_group_name_check
  check (group_name in ('friends','bestie','lovers','tech-bro','family','parents','siblings','uncles','aunties','relatives','grandparents','cousins','mentor-boss','pastor','colleagues','neighbours','tech-group','school-class-group','family-group','church-group','office-team','study-group','alumni-group','community-group','sports-group','business-group','others'));
