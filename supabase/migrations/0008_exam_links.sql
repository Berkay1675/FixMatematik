-- FixMatematik — "Sınavlarım" (exam links)
-- A direct clone of the homework/homework_completions pattern from 0007, just
-- scoped to exam links (an admin-pasted exam URL) instead of assignments.

create table if not exists public.exam_links (
  id uuid primary key default gen_random_uuid(),
  course_id uuid references public.courses (id) on delete cascade,
  title text not null,
  description text not null default '',
  exam_date timestamptz not null,
  resource_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists exam_links_course_id_idx on public.exam_links (course_id);

create table if not exists public.exam_link_completions (
  id uuid primary key default gen_random_uuid(),
  exam_link_id uuid not null references public.exam_links (id) on delete cascade,
  student_id uuid not null references public.profiles (id) on delete cascade,
  is_completed boolean not null default false,
  note text,
  completed_at timestamptz,
  unique (exam_link_id, student_id)
);

create index if not exists exam_link_completions_student_id_idx on public.exam_link_completions (student_id);

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.exam_links enable row level security;
alter table public.exam_link_completions enable row level security;

create policy "enrolled students read exam_links" on public.exam_links
  for select using (
    is_active = true and (
      course_id is null or exists (
        select 1 from public.enrollments e where e.course_id = exam_links.course_id and e.student_id = auth.uid()
      )
    )
  );

create policy "students manage own exam_link_completions" on public.exam_link_completions
  for all using (student_id = auth.uid()) with check (student_id = auth.uid());

create policy "admins manage exam_links" on public.exam_links for all using (public.is_admin()) with check (public.is_admin());
create policy "admins manage exam_link_completions" on public.exam_link_completions for all using (public.is_admin()) with check (public.is_admin());
