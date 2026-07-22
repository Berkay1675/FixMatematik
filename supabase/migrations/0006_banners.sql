-- FixMatematik — homepage banner/slider section
create table if not exists public.banners (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subtitle text,
  image_url text not null,
  link_url text,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.banners enable row level security;

create policy "public read banners" on public.banners for select using (is_active = true);
create policy "admins manage banners" on public.banners for all using (public.is_admin()) with check (public.is_admin());
