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
  description text default '',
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

create index if not exists vendors_status_idx  on public.vendors(status);
create index if not exists products_vendor_idx on public.products(vendor_id);
create index if not exists combos_vendor_idx   on public.combos(vendor_id);

-- Optional: seed the test vendor so the live catalogue has a shop.
-- The 44 test products/combos live in data/seed.js and are shown until
-- real approved vendor data exists.
insert into public.vendors (slug, name, location, whatsapp, delivery_areas, description, image_key, status)
values (
  'featured-vendor-test',
  'Featured Vendor (Test)',
  'Ado, Nasarawa State',
  '2349159464796',
  'Ado and nearby areas',
  'Test vendor page with the first Surprise!! catalogue.',
  'p34',
  'approved'
)
on conflict (slug) do nothing;
