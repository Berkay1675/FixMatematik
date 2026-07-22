-- FixMatematik — fix a bug in the Phase 3 courses RLS policy.
--
-- The original policy compared `e.course_id = id`, where the unqualified
-- `id` inside the EXISTS subquery resolved to `enrollments.id` (enrollments
-- has its own `id` primary key) instead of the intended `courses.id`,
-- because Postgres resolves unqualified columns against the innermost
-- FROM clause first. That made the policy always false, so enrolled
-- students could never actually see their courses.

drop policy if exists "enrolled students read courses" on public.courses;

create policy "enrolled students read courses" on public.courses
  for select using (
    is_active = true and exists (
      select 1 from public.enrollments e where e.course_id = courses.id and e.student_id = auth.uid()
    )
  );
