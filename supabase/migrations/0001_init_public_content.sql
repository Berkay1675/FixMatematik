-- FixMatematik — Phase 1: public content schema
-- Public, admin-editable content for the marketing site.
-- Write access will be locked down to the `admin` role once Supabase Auth
-- (Phase 2) and the admin panel (Phase 4) land; for now all tables are
-- publicly readable (published rows only) and writes are closed to anon.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- site_settings (singleton row)
-- ---------------------------------------------------------------------------
create table if not exists public.site_settings (
  id int primary key default 1,
  hero_headline text not null default 'Yeni Nesil Canlı Matematik Ekosistemi',
  hero_subtitle text not null default 'Butik sınıflarda canlı ders, gerçek seviye analizi, uzman PDR desteği ve eksiksiz hazırlık sistemi.',
  hero_cta_primary_label text not null default 'Hemen Başla',
  hero_cta_secondary_label text not null default 'Sizi Arayalım',
  stat_students int not null default 12000,
  stat_teachers int not null default 40,
  stat_satisfaction int not null default 98,
  phone text not null default '+90 555 000 00 00',
  whatsapp_number text not null default '905550000000',
  email text not null default 'info@fixmatematik.com',
  address text not null default 'Istanbul, Türkiye',
  instagram_url text,
  youtube_url text,
  map_embed_url text,
  updated_at timestamptz not null default now(),
  constraint site_settings_singleton check (id = 1)
);

-- ---------------------------------------------------------------------------
-- packages
-- ---------------------------------------------------------------------------
create table if not exists public.packages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text not null default '',
  price numeric(10, 2) not null,
  campaign_price numeric(10, 2),
  billing_period text not null default 'aylık',
  is_popular boolean not null default false,
  is_recommended boolean not null default false,
  cta_label text not null default 'Paketi Seç',
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.package_features (
  id uuid primary key default gen_random_uuid(),
  package_id uuid not null references public.packages (id) on delete cascade,
  label text not null,
  sort_order int not null default 0
);

create index if not exists package_features_package_id_idx on public.package_features (package_id);

-- ---------------------------------------------------------------------------
-- videos
-- ---------------------------------------------------------------------------
create table if not exists public.videos (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  youtube_id text not null,
  thumbnail_url text,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- whatsapp_groups
-- ---------------------------------------------------------------------------
create table if not exists public.whatsapp_groups (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  image_url text,
  join_url text not null,
  sort_order int not null default 0,
  is_active boolean not null default true
);

-- ---------------------------------------------------------------------------
-- faq_items
-- ---------------------------------------------------------------------------
create table if not exists public.faq_items (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  sort_order int not null default 0,
  is_active boolean not null default true
);

-- ---------------------------------------------------------------------------
-- testimonials
-- ---------------------------------------------------------------------------
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,
  photo_url text,
  rating smallint not null default 5 check (rating between 1 and 5),
  comment text not null,
  sort_order int not null default 0,
  is_active boolean not null default true
);

-- ---------------------------------------------------------------------------
-- blog
-- ---------------------------------------------------------------------------
create table if not exists public.blog_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique
);

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text not null default '',
  content text not null default '',
  cover_image_url text,
  category_id uuid references public.blog_categories (id) on delete set null,
  seo_title text,
  seo_description text,
  published_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists blog_posts_category_id_idx on public.blog_posts (category_id);
create index if not exists blog_posts_published_at_idx on public.blog_posts (published_at);

-- ---------------------------------------------------------------------------
-- contact_messages (write-only from the public contact form)
-- ---------------------------------------------------------------------------
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  subject text not null default 'Genel',
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.site_settings enable row level security;
alter table public.packages enable row level security;
alter table public.package_features enable row level security;
alter table public.videos enable row level security;
alter table public.whatsapp_groups enable row level security;
alter table public.faq_items enable row level security;
alter table public.testimonials enable row level security;
alter table public.blog_categories enable row level security;
alter table public.blog_posts enable row level security;
alter table public.contact_messages enable row level security;

create policy "public read site_settings" on public.site_settings for select using (true);
create policy "public read packages" on public.packages for select using (is_active = true);
create policy "public read package_features" on public.package_features for select using (
  exists (select 1 from public.packages p where p.id = package_id and p.is_active = true)
);
create policy "public read videos" on public.videos for select using (is_active = true);
create policy "public read whatsapp_groups" on public.whatsapp_groups for select using (is_active = true);
create policy "public read faq_items" on public.faq_items for select using (is_active = true);
create policy "public read testimonials" on public.testimonials for select using (is_active = true);
create policy "public read blog_categories" on public.blog_categories for select using (true);
create policy "public read blog_posts" on public.blog_posts for select using (published_at is not null and published_at <= now());

create policy "public insert contact_messages" on public.contact_messages for insert with check (true);
-- no select/update/delete policy on contact_messages for anon — only accessible via service role / future admin role
