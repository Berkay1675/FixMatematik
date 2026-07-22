-- FixMatematik — LGS/YKS countdown on the student dashboard
-- Admin-configurable exam dates (yearly, so they must stay editable rather
-- than hardcoded) live alongside the rest of the site-wide settings.
alter table public.site_settings
  add column if not exists lgs_exam_date date,
  add column if not exists yks_exam_date date;
