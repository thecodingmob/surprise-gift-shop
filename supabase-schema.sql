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
  created_at timestamptz not null default now()
);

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

-- Optional: seed Licia Stores so the live catalogue has a shop.
-- Her 44 products/combos live in data/seed.js and are shown until
-- real approved vendor data exists.
insert into public.vendors (slug, name, location, whatsapp, delivery_areas, tagline, cover, description, image_key, status)
values (
  'licia-stores',
  'Licia Stores',
  '',
  '2349159464796',
  '',
  'Clothes, perfumes, bags and gift items for surprises',
  'rose',
  'Clothes, bags, perfumes, teddies and gadgets for gift combos.',
  'p34',
  'approved'
)
on conflict (slug) do nothing;
