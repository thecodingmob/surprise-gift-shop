-- Surprise!! card opened + reaction tracking.
-- Optional but recommended: the site already works before this runs
-- (reactions are stored encoded and decoded on read, opened falls
-- back to view count + last viewed). Running this gives the fields
-- proper columns. Safe to run again.
-- Supabase Dashboard -> project "surprise" -> SQL Editor -> paste -> Run.
-- Admin and sender preview opens are never counted by the API.

alter table public.shared_cards add column if not exists opened_at timestamptz;
alter table public.shared_cards add column if not exists reaction text not null default '';
alter table public.shared_cards add column if not exists reaction_reply text not null default '';
alter table public.shared_cards add column if not exists reaction_name text not null default '';
alter table public.shared_cards add column if not exists reacted_at timestamptz;

-- Check:
-- select slug, view_count, opened_at, reaction, reaction_reply, reacted_at
-- from public.shared_cards order by created_at desc limit 5;
