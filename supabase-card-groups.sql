-- Surprise!! expanded card groups: Uncles, Aunties, Relatives and more.
-- Run once in Supabase Dashboard -> project "surprise" -> SQL Editor.
-- Safe to run again. Cards already work before this via a fallback;
-- this lets the real group be stored directly.

-- Expanded card groups (existing installs): allow all 27 groups, including WhatsApp groups.
alter table public.shared_cards drop constraint if exists shared_cards_group_name_check;
alter table public.shared_cards add constraint shared_cards_group_name_check
  check (group_name in ('friends','bestie','lovers','tech-bro','family','parents','siblings','uncles','aunties','relatives','grandparents','cousins','mentor-boss','pastor','colleagues','neighbours','tech-group','school-class-group','family-group','church-group','office-team','study-group','alumni-group','community-group','sports-group','business-group','others'));
