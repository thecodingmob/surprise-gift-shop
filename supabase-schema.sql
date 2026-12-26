-- Surprise!! database schema for Supabase.
-- Run this whole file once in Supabase Dashboard -> SQL Editor.
-- Access model: Row Level Security is ON with no public policies.
-- Only the Vercel serverless functions (service role key) can read/write,
-- after they verify the logged-in user and ownership in code.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key,               -- Supabase Auth user id
  email text not null,
  role text not null default 'vendor' check (role in ('admin','vendor')),
  vendor_id uuid,
  created_at timestamptz not null default now()
);

create table if not exists public.vendors (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  location text default '',
  whatsapp text default '',
  delivery_areas text default '',
  tagline text default '',           -- one-line profile tagline
  cover text default '',             -- profile cover colour: rose|plum|gold|olive (blank = auto)
  description text default '',       -- profile bio
  photo text default '',             -- compressed data URL (test scale) or image URL
  image_key text default '',         -- seed catalogue photo key, e.g. p34
  status text not null default 'pending' check (status in ('pending','approved','suspended','rejected')),
  owner_id uuid,
  owner_email text default '',
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  vendor_id uuid not null references public.vendors(id) on delete cascade,
  name text not null,
  category text default 'Other',
  price numeric,                     -- null = "Get price on WhatsApp"
  image text default '',             -- compressed data URL (test scale) or image URL
  image_key text default '',
  created_at timestamptz not null default now()
);

create table if not exists public.combos (
  id uuid primary key default gen_random_uuid(),
  vendor_id uuid not null references public.vendors(id) on delete cascade,
  name text not null,
  description text default '',
  image text default '',
  image_key text default '',
  items jsonb not null default '[]'::jsonb,  -- array of product ids (same vendor)
  price numeric,  -- optional vendor-set combo price; null = sum items / WhatsApp
  created_at timestamptz not null default now()
);

-- Existing installs: add combo pricing without touching data.
alter table public.combos add column if not exists price numeric;

alter table public.profiles enable row level security;
alter table public.vendors  enable row level security;
alter table public.products enable row level security;
alter table public.combos   enable row level security;

-- No anon/authenticated policies on purpose: the service role used by the
-- Vercel functions bypasses RLS; browsers never talk to these tables directly.

-- Existing installs: add profile fields if the table predates them.
alter table public.vendors add column if not exists tagline text default '';
alter table public.vendors add column if not exists cover text default '';

create index if not exists vendors_status_idx  on public.vendors(status);
create index if not exists products_vendor_idx on public.products(vendor_id);
create index if not exists combos_vendor_idx   on public.combos(vendor_id);

-- Seed Licia Stores (approved, unowned until the owner claims it by
-- signing up with the owner_email an admin sets for her in the dashboard).
-- Running this whole file again is safe: seeds use on-conflict guards and
-- never overwrite owner, prices or edits made in the dashboard.
insert into public.vendors (slug, name, location, whatsapp, delivery_areas, tagline, cover, description, image_key, status)
values (
  'licia-stores',
  'Licia Stores',
  '',
  '2349159464796',
  '',
  'Clothes, perfumes, bags and gift items for surprises',
  'rose',
  'Clothes, bags, perfumes, teddies and gadgets for birthday and special-occasion gift combos. Browse the photos, pick a combo or single item, and order on WhatsApp.',
  'p34',
  'approved'
)
on conflict (slug) do nothing;

-- Licia Stores seed catalogue: 44 products + 10 combos (idempotent).
-- Prices stay NULL on purpose: site shows "Get price on WhatsApp".
-- image_key points at data/images.js photos (p01-p44) so pictures render.
-- Combo items are product UUIDs resolved by image_key, in combo order.
-- No unique (vendor_id, name) index: vendors naturally reuse names
-- ("Up and down" in another colour). Seed idempotency below uses
-- NOT EXISTS instead. Existing databases: optional
-- supabase-allow-duplicate-names.sql drops the old indexes; the API
-- also auto-renames duplicates, so it works either way.
drop index if exists public.products_vendor_name_uidx;
drop index if exists public.combos_vendor_name_uidx;
create index if not exists products_vendor_name_idx on public.products(vendor_id, name);
create index if not exists combos_vendor_name_idx on public.combos(vendor_id, name);
create index if not exists vendors_owner_email_idx on public.vendors(lower(owner_email));

insert into public.products (vendor_id, name, category, price, image, image_key)
select v.id, p.name, p.category, null, '', p.image_key
from public.vendors v
cross join (values
  ('Beaded charm bracelets', 'Jewellery & accessories', 'p01'),
  ('Stainless steel necklaces', 'Jewellery & accessories', 'p02'),
  ('Cross beanies', 'Clothes', 'p03'),
  ('Bow wide-leg jeans — light blue', 'Clothes', 'p04'),
  ('Bow wide-leg jeans — dark', 'Clothes', 'p05'),
  ('24K Pour Homme perfume 100ml', 'Perfumes & sprays', 'p06'),
  ('Afnan 9pm Rebel perfume 30ml', 'Perfumes & sprays', 'p07'),
  ('Mousuf body spray 200ml', 'Perfumes & sprays', 'p08'),
  ('Mousuf & Mousuf Wardi sprays', 'Perfumes & sprays', 'p09'),
  ('Fogg fragrance body sprays', 'Perfumes & sprays', 'p10'),
  ('Riggs London body sprays 250ml', 'Perfumes & sprays', 'p11'),
  ('Riggs London — Power, Voyage, Chief, The One', 'Perfumes & sprays', 'p12'),
  ('Dove anti-perspirant sprays', 'Perfumes & sprays', 'p13'),
  ('Nivea roll-ons — Men Fresh Active & Black & White', 'Perfumes & sprays', 'p14'),
  ('Nivea Black & White roll-ons', 'Perfumes & sprays', 'p15'),
  ('Tumblers with charms', 'Gadgets & lifestyle', 'p16'),
  ('Hello Kitty & glitter tumbler cups', 'Gadgets & lifestyle', 'p17'),
  ('Mini handheld fans', 'Gadgets & lifestyle', 'p18'),
  ('Mini fans — strawberry & carrot', 'Gadgets & lifestyle', 'p19'),
  ('Star patches', 'Gadgets & lifestyle', 'p20'),
  ('Turbo handheld fan with display', 'Gadgets & lifestyle', 'p21'),
  ('Menstrual heating belt', 'Gadgets & lifestyle', 'p22'),
  ('Ultra 3 smartwatch set with earbuds & 7 straps', 'Gadgets & lifestyle', 'p23'),
  ('Ring light with tripod & phone holder', 'Gadgets & lifestyle', 'p24'),
  ('Mea Culpa beanies', 'Clothes', 'p25'),
  ('Paisley head scarves', 'Clothes', 'p26'),
  ('Square chain sunglasses', 'Jewellery & accessories', 'p27'),
  ('That Girl beanies', 'Clothes', 'p28'),
  ('Foldable desk fans', 'Gadgets & lifestyle', 'p29'),
  ('Football jerseys', 'Clothes', 'p30'),
  ('Logo ringer crop tops', 'Clothes', 'p31'),
  ('Boxed quilted handbags', 'Bags & luggage', 'p32'),
  ('Giant brown teddy bear with scarf', 'Gifts & plush', 'p33'),
  ('I Love You teddy bears', 'Gifts & plush', 'p34'),
  ('Pink hard-shell luggage set with vanity case', 'Bags & luggage', 'p35'),
  ('Plain fitted crop tops', 'Clothes', 'p36'),
  ('Giant red teddy bear with bow', 'Gifts & plush', 'p37'),
  ('Giant panda plush', 'Gifts & plush', 'p38'),
  ('Fur-handle handbag & purse sets', 'Bags & luggage', 'p39'),
  ('Portable rechargeable blenders', 'Gadgets & lifestyle', 'p40'),
  ('Smart temperature-display vacuum flasks', 'Gadgets & lifestyle', 'p41'),
  ('Teddy bears — cream & pink with bows', 'Gifts & plush', 'p42'),
  ('Portable blenders with fruit', 'Gadgets & lifestyle', 'p43'),
  ('Red I Love You heart teddy bear', 'Gifts & plush', 'p44')
) as p(name, category, image_key)
where v.slug = 'licia-stores'
  and not exists (
    select 1 from public.products existing
    where existing.vendor_id = v.id and existing.name = p.name
  );

insert into public.combos (vendor_id, name, description, image, image_key, items)
select v.id, 'Her Birthday Glow', 'A soft, pretty birthday surprise.', '', 'p34',
  (select jsonb_agg(p.id::text order by u.ord) from unnest(array['p34','p32','p06','p01']) with ordinality as u(k, ord)
   join public.products p on p.vendor_id = v.id and p.image_key = u.k)
from public.vendors v where v.slug = 'licia-stores'
  and not exists (
    select 1 from public.combos existing
    where existing.vendor_id = v.id and existing.name = 'Her Birthday Glow'
  );

insert into public.combos (vendor_id, name, description, image, image_key, items)
select v.id, 'Soft Girl Surprise', 'Cute, cosy and camera-ready.', '', 'p17',
  (select jsonb_agg(p.id::text order by u.ord) from unnest(array['p36','p25','p17','p20']) with ordinality as u(k, ord)
   join public.products p on p.vendor_id = v.id and p.image_key = u.k)
from public.vendors v where v.slug = 'licia-stores'
  and not exists (
    select 1 from public.combos existing
    where existing.vendor_id = v.id and existing.name = 'Soft Girl Surprise'
  );

insert into public.combos (vendor_id, name, description, image, image_key, items)
select v.id, 'For Him', 'Sharp picks he will actually use.', '', 'p06',
  (select jsonb_agg(p.id::text order by u.ord) from unnest(array['p06','p02','p41','p30']) with ordinality as u(k, ord)
   join public.products p on p.vendor_id = v.id and p.image_key = u.k)
from public.vendors v where v.slug = 'licia-stores'
  and not exists (
    select 1 from public.combos existing
    where existing.vendor_id = v.id and existing.name = 'For Him'
  );

insert into public.combos (vendor_id, name, description, image, image_key, items)
select v.id, 'Tech Lover', 'For the gadget person in your life.', '', 'p23',
  (select jsonb_agg(p.id::text order by u.ord) from unnest(array['p23','p24','p21']) with ordinality as u(k, ord)
   join public.products p on p.vendor_id = v.id and p.image_key = u.k)
from public.vendors v where v.slug = 'licia-stores'
  and not exists (
    select 1 from public.combos existing
    where existing.vendor_id = v.id and existing.name = 'Tech Lover'
  );

insert into public.combos (vendor_id, name, description, image, image_key, items)
select v.id, 'Travel Ready', 'Everything for her next trip.', '', 'p35',
  (select jsonb_agg(p.id::text order by u.ord) from unnest(array['p35','p27','p41','p40']) with ordinality as u(k, ord)
   join public.products p on p.vendor_id = v.id and p.image_key = u.k)
from public.vendors v where v.slug = 'licia-stores'
  and not exists (
    select 1 from public.combos existing
    where existing.vendor_id = v.id and existing.name = 'Travel Ready'
  );

insert into public.combos (vendor_id, name, description, image, image_key, items)
select v.id, 'Self-Care Day', 'A gentle reset in a box.', '', 'p22',
  (select jsonb_agg(p.id::text order by u.ord) from unnest(array['p22','p13','p15','p18']) with ordinality as u(k, ord)
   join public.products p on p.vendor_id = v.id and p.image_key = u.k)
from public.vendors v where v.slug = 'licia-stores'
  and not exists (
    select 1 from public.combos existing
    where existing.vendor_id = v.id and existing.name = 'Self-Care Day'
  );

insert into public.combos (vendor_id, name, description, image, image_key, items)
select v.id, 'Content Creator', 'Ring light, watch and main-character energy.', '', 'p24',
  (select jsonb_agg(p.id::text order by u.ord) from unnest(array['p24','p23','p16','p27']) with ordinality as u(k, ord)
   join public.products p on p.vendor_id = v.id and p.image_key = u.k)
from public.vendors v where v.slug = 'licia-stores'
  and not exists (
    select 1 from public.combos existing
    where existing.vendor_id = v.id and existing.name = 'Content Creator'
  );

insert into public.combos (vendor_id, name, description, image, image_key, items)
select v.id, 'Big Love', 'Go big or go home.', '', 'p37',
  (select jsonb_agg(p.id::text order by u.ord) from unnest(array['p33','p39','p07']) with ordinality as u(k, ord)
   join public.products p on p.vendor_id = v.id and p.image_key = u.k)
from public.vendors v where v.slug = 'licia-stores'
  and not exists (
    select 1 from public.combos existing
    where existing.vendor_id = v.id and existing.name = 'Big Love'
  );

insert into public.combos (vendor_id, name, description, image, image_key, items)
select v.id, 'Fresh and Fit', 'Smoothies, hydration and match day.', '', 'p43',
  (select jsonb_agg(p.id::text order by u.ord) from unnest(array['p43','p41','p30','p10']) with ordinality as u(k, ord)
   join public.products p on p.vendor_id = v.id and p.image_key = u.k)
from public.vendors v where v.slug = 'licia-stores'
  and not exists (
    select 1 from public.combos existing
    where existing.vendor_id = v.id and existing.name = 'Fresh and Fit'
  );

insert into public.combos (vendor_id, name, description, image, image_key, items)
select v.id, 'Sweet and Simple', 'Small, sweet and thoughtful.', '', 'p42',
  (select jsonb_agg(p.id::text order by u.ord) from unnest(array['p42','p09','p01','p28']) with ordinality as u(k, ord)
   join public.products p on p.vendor_id = v.id and p.image_key = u.k)
from public.vendors v where v.slug = 'licia-stores'
  and not exists (
    select 1 from public.combos existing
    where existing.vendor_id = v.id and existing.name = 'Sweet and Simple'
  );

-- Check after running (expect licia products = 44, combos = 10):
-- select count(*) from public.products p join public.vendors v on v.id=p.vendor_id where v.slug='licia-stores';
-- select count(*) from public.combos c join public.vendors v on v.id=c.vendor_id where v.slug='licia-stores';

-- Shared Christmas cards (send-a-card links). Same definition as
-- supabase-shared-cards.sql; included here so a fresh install gets
-- everything in one run. Sender email is tracking-only.
create table if not exists public.shared_cards (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  occasion text not null default 'christmas', -- christmas or boxing-day
  group_name text not null check (group_name in ('friends','bestie','lovers','tech-bro','family','parents','siblings','uncles','aunties','relatives','grandparents','cousins','mentor-boss','pastor','colleagues','neighbours','tech-group','school-class-group','family-group','church-group','office-team','study-group','alumni-group','community-group','sports-group','business-group','others')),
  headline text not null,
  message text not null,
  palette text not null default 'green',
  motif text not null default 'tree',
  recipient_name text not null default '',
  sender_name text not null default '',
  sender_email text not null,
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
create index if not exists shared_cards_created_idx on public.shared_cards(created_at desc);
create index if not exists shared_cards_sender_email_idx on public.shared_cards(sender_email);

-- Intentional cards (existing installs):
alter table public.shared_cards add column if not exists tone text not null default 'warm';
alter table public.shared_cards add column if not exists memory_line text not null default '';

-- Card opened + reaction tracking (existing installs):
alter table public.shared_cards add column if not exists opened_at timestamptz;
alter table public.shared_cards add column if not exists reaction text not null default '';
alter table public.shared_cards add column if not exists reaction_reply text not null default '';
alter table public.shared_cards add column if not exists reaction_name text not null default '';
alter table public.shared_cards add column if not exists reacted_at timestamptz;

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

-- Expanded card groups (existing installs): allow all 17 groups.
alter table public.shared_cards drop constraint if exists shared_cards_group_name_check;
alter table public.shared_cards add constraint shared_cards_group_name_check
  check (group_name in ('friends','bestie','lovers','tech-bro','family','parents','siblings','uncles','aunties','relatives','grandparents','cousins','mentor-boss','pastor','colleagues','neighbours','tech-group','school-class-group','family-group','church-group','office-team','study-group','alumni-group','community-group','sports-group','business-group','others'));
