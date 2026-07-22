-- FixMatematik — direct image uploads for the homepage banner slider
-- Creates a public Storage bucket for banner images so admins can upload
-- files instead of pasting external URLs.
insert into storage.buckets (id, name, public)
values ('banners', 'banners', true)
on conflict (id) do nothing;

create policy "public read banner images" on storage.objects
  for select using (bucket_id = 'banners');

create policy "admins manage banner images" on storage.objects
  for all using (bucket_id = 'banners' and public.is_admin())
  with check (bucket_id = 'banners' and public.is_admin());
