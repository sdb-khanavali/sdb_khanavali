-- ============================================================================
-- Shri Doddabasaveshwara Khanavali — Supabase Database & Security Setup
-- Run this once in your Supabase Dashboard -> SQL Editor
-- ============================================================================

-- 1. Create Tables
create table if not exists public.sdb_menu_items (
  id text primary key,
  section text not null check (section in ('full_meal', 'smaller_meal')),
  name_en text not null,
  name_kn text not null,
  desc_en text not null,
  desc_kn text not null,
  tag_en text default '',
  tag_kn text default '',
  price text default '',
  available boolean default true,
  photo_url text default '',
  sort_order int default 0,
  created_at timestamptz default now()
);

create table if not exists public.sdb_catering_photos (
  id text primary key,
  title_en text not null,
  title_kn text not null,
  capacity_en text not null,
  capacity_kn text not null,
  photo_url text not null,
  created_at timestamptz default now()
);

create table if not exists public.sdb_offers (
  id text primary key,
  title_en text not null,
  title_kn text not null,
  details_en text not null,
  details_kn text not null,
  badge text default 'Special Offer',
  expires_at timestamptz not null,
  created_at timestamptz default now()
);

create table if not exists public.sdb_site_settings (
  id text primary key default 'main',
  full_meal_photo_url text default '',
  announcement_en text default '',
  announcement_kn text default '',
  hours_en text default '',
  hours_kn text default '',
  updated_at timestamptz default now()
);

-- 2. Enable Row Level Security (RLS)
alter table public.sdb_menu_items enable row level security;
alter table public.sdb_catering_photos enable row level security;
alter table public.sdb_offers enable row level security;
alter table public.sdb_site_settings enable row level security;

-- 3. Public Read Policies (Everyone can view menu, active offers, and photos)
create policy "Public read menu" on public.sdb_menu_items for select using (true);
create policy "Public read catering" on public.sdb_catering_photos for select using (true);
create policy "Public read active offers" on public.sdb_offers for select using (expires_at > now());
create policy "Public read settings" on public.sdb_site_settings for select using (true);

-- 4. Strict Single-Admin Write Policies (ONLY sdbkhanavali@gmail.com)
create policy "Admin write menu" on public.sdb_menu_items
  for all using (auth.jwt() ->> 'email' = 'sdbkhanavali@gmail.com')
  with check (auth.jwt() ->> 'email' = 'sdbkhanavali@gmail.com');

create policy "Admin write catering" on public.sdb_catering_photos
  for all using (auth.jwt() ->> 'email' = 'sdbkhanavali@gmail.com')
  with check (auth.jwt() ->> 'email' = 'sdbkhanavali@gmail.com');

create policy "Admin write offers" on public.sdb_offers
  for all using (auth.jwt() ->> 'email' = 'sdbkhanavali@gmail.com')
  with check (auth.jwt() ->> 'email' = 'sdbkhanavali@gmail.com');

create policy "Admin write settings" on public.sdb_site_settings
  for all using (auth.jwt() ->> 'email' = 'sdbkhanavali@gmail.com')
  with check (auth.jwt() ->> 'email' = 'sdbkhanavali@gmail.com');

-- 5. Storage Bucket for Menu & Catering Photos
insert into storage.buckets (id, name, public)
values ('sdb-media', 'sdb-media', true)
on conflict (id) do nothing;

create policy "Public view sdb-media" on storage.objects
  for select using (bucket_id = 'sdb-media');

create policy "Admin upload sdb-media" on storage.objects
  for insert with check (
    bucket_id = 'sdb-media' and auth.jwt() ->> 'email' = 'sdbkhanavali@gmail.com'
  );

create policy "Admin delete sdb-media" on storage.objects
  for delete using (
    bucket_id = 'sdb-media' and auth.jwt() ->> 'email' = 'sdbkhanavali@gmail.com'
  );
