-- FixMatematik — Phase 4: admin write access
-- Every content table so far only has public/authenticated SELECT policies.
-- This migration adds an is_admin() helper and admin-only write policies
-- across the board, fixes the role-escalation trigger so admins actually can
-- change roles, opens contact_messages up for admin read/update/delete, and
-- lets admins list every profile.

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer set search_path = public
as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

-- ---------------------------------------------------------------------------
-- Phase 1 content tables
-- ---------------------------------------------------------------------------
create policy "admins manage site_settings" on public.site_settings for all using (public.is_admin()) with check (public.is_admin());
create policy "admins manage packages" on public.packages for all using (public.is_admin()) with check (public.is_admin());
create policy "admins manage package_features" on public.package_features for all using (public.is_admin()) with check (public.is_admin());
create policy "admins manage videos" on public.videos for all using (public.is_admin()) with check (public.is_admin());
create policy "admins manage whatsapp_groups" on public.whatsapp_groups for all using (public.is_admin()) with check (public.is_admin());
create policy "admins manage faq_items" on public.faq_items for all using (public.is_admin()) with check (public.is_admin());
create policy "admins manage testimonials" on public.testimonials for all using (public.is_admin()) with check (public.is_admin());
create policy "admins manage blog_categories" on public.blog_categories for all using (public.is_admin()) with check (public.is_admin());
create policy "admins manage blog_posts" on public.blog_posts for all using (public.is_admin()) with check (public.is_admin());

-- contact_messages had insert-only (public) access; admins can now read/manage them.
create policy "admins read contact_messages" on public.contact_messages for select using (public.is_admin());
create policy "admins update contact_messages" on public.contact_messages for update using (public.is_admin()) with check (public.is_admin());
create policy "admins delete contact_messages" on public.contact_messages for delete using (public.is_admin());

-- ---------------------------------------------------------------------------
-- Phase 3 student-portal tables
-- ---------------------------------------------------------------------------
create policy "admins manage courses" on public.courses for all using (public.is_admin()) with check (public.is_admin());
create policy "admins manage lessons" on public.lessons for all using (public.is_admin()) with check (public.is_admin());
create policy "admins manage lesson_attachments" on public.lesson_attachments for all using (public.is_admin()) with check (public.is_admin());
create policy "admins manage enrollments" on public.enrollments for all using (public.is_admin()) with check (public.is_admin());
create policy "admins manage announcements" on public.announcements for all using (public.is_admin()) with check (public.is_admin());
create policy "admins manage live_sessions" on public.live_sessions for all using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- profiles: admins can list everyone (still cannot bypass update RLS below)
-- ---------------------------------------------------------------------------
create policy "admins read all profiles" on public.profiles for select using (public.is_admin());

-- The existing "users update own profile" policy (auth.uid() = id) only ever
-- lets a user touch their own row, which would block an admin from changing
-- someone ELSE's role from the Users screen. Permissive policies are OR'd
-- together, so this simply adds a second path for admins.
create policy "admins update any profile" on public.profiles for update using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- allow admins to actually change roles through the API
-- ---------------------------------------------------------------------------
create or replace function public.prevent_role_escalation()
returns trigger
language plpgsql
as $$
begin
  if auth.uid() is not null and new.role is distinct from old.role and not public.is_admin() then
    new.role = old.role;
  end if;
  return new;
end;
$$;
