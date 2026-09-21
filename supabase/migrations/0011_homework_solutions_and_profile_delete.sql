-- FixMatematik — homework solution links + admin student deletion
-- 1) Admins can now attach a solution link to a homework item, shown to
--    students alongside the original assignment resource.
-- 2) Admins can delete a student's profile row from the Users screen; every
--    student-owned table already cascades from public.profiles (id) on
--    delete, so this cleanly removes their enrollments, progress, homework
--    completions, and exam results in one statement.

alter table public.homework add column if not exists solution_url text;

create policy "admins delete profiles" on public.profiles for delete using (public.is_admin());
