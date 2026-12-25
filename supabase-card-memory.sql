-- Surprise!! intentional cards: tone + one shared memory line.
-- Optional but recommended. The site already works before this runs
-- (memory is stored encoded and decoded on read); running this gives
-- the fields proper columns. Safe to run again.
-- Supabase Dashboard -> project "surprise" -> SQL Editor -> paste -> Run.

alter table public.shared_cards add column if not exists tone text not null default 'warm';
alter table public.shared_cards add column if not exists memory_line text not null default '';

-- Check:
-- select slug, tone, memory_line from public.shared_cards order by created_at desc limit 5;
