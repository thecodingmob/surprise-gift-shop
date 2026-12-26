-- Optional: allow vendors to reuse product/combo names.
-- Run once in Supabase SQL Editor. NOT required for the fix:
-- api/manage.js already retries duplicate creates as "Name (2)",
-- "Name (3)", ... while these indexes exist. Running this simply
-- lets exact duplicate names save as typed.
drop index if exists public.products_vendor_name_uidx;
drop index if exists public.combos_vendor_name_uidx;
create index if not exists products_vendor_name_idx on public.products(vendor_id, name);
create index if not exists combos_vendor_name_idx on public.combos(vendor_id, name);
