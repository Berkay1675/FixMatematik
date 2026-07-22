-- FixMatematik — Phase 3b: homework assignments & exam (deneme) results
-- Homework mirrors the lessons enrollment-gating pattern (course_id null = visible to
-- everyone, set = gated to that course's enrollees). Exam results mirror the
-- packages/package_features and lessons/lesson_attachments parent-child pattern,
-- with a dynamic per-subject score breakdown.

-- ---------------------------------------------------------------------------
-- homework
-- ---------------------------------------------------------------------------
create table if not exists public.homework (
  id uuid primary key default gen_random_uuid(),
  course_id uuid references public.courses (id) on delete cascade,
  title text not null,
  description text not null default '',
  due_date timestamptz not null,
  resource_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists homework_course_id_idx on public.homework (course_id);

create table if not exists public.homework_completions (
  id uuid primary key default gen_random_uuid(),
  homework_id uuid not null references public.homework (id) on delete cascade,
  student_id uuid not null references public.profiles (id) on delete cascade,
  is_completed boolean not null default false,
  note text,
  completed_at timestamptz,
  unique (homework_id, student_id)
);

create index if not exists homework_completions_student_id_idx on public.homework_completions (student_id);

-- ---------------------------------------------------------------------------
-- exams / exam_results / exam_subject_scores
-- ---------------------------------------------------------------------------
create table if not exists public.exams (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  exam_date date not null,
  exam_type text,
  created_at timestamptz not null default now()
);

create table if not exists public.exam_results (
  id uuid primary key default gen_random_uuid(),
  exam_id uuid not null references public.exams (id) on delete cascade,
  student_id uuid not null references public.profiles (id) on delete cascade,
  total_net numeric(6, 2) not null default 0,
  created_at timestamptz not null default now(),
  unique (exam_id, student_id)
);

create index if not exists exam_results_student_id_idx on public.exam_results (student_id);

create table if not exists public.exam_subject_scores (
  id uuid primary key default gen_random_uuid(),
  exam_result_id uuid not null references public.exam_results (id) on delete cascade,
  subject text not null,
  correct numeric(5, 2) not null default 0,
  wrong numeric(5, 2) not null default 0,
  blank numeric(5, 2) not null default 0,
  net numeric(5, 2) not null default 0,
  sort_order int not null default 0
);

create index if not exists exam_subject_scores_exam_result_id_idx on public.exam_subject_scores (exam_result_id);

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.homework enable row level security;
alter table public.homework_completions enable row level security;
alter table public.exams enable row level security;
alter table public.exam_results enable row level security;
alter table public.exam_subject_scores enable row level security;

create policy "enrolled students read homework" on public.homework
  for select using (
    is_active = true and (
      course_id is null or exists (
        select 1 from public.enrollments e where e.course_id = homework.course_id and e.student_id = auth.uid()
      )
    )
  );

create policy "students manage own homework_completions" on public.homework_completions
  for all using (student_id = auth.uid()) with check (student_id = auth.uid());

create policy "authenticated read exams" on public.exams
  for select using (auth.uid() is not null);

create policy "students read own exam_results" on public.exam_results
  for select using (student_id = auth.uid());

create policy "students read own exam_subject_scores" on public.exam_subject_scores
  for select using (
    exists (
      select 1 from public.exam_results r where r.id = exam_subject_scores.exam_result_id and r.student_id = auth.uid()
    )
  );

create policy "admins manage homework" on public.homework for all using (public.is_admin()) with check (public.is_admin());
create policy "admins manage homework_completions" on public.homework_completions for all using (public.is_admin()) with check (public.is_admin());
create policy "admins manage exams" on public.exams for all using (public.is_admin()) with check (public.is_admin());
create policy "admins manage exam_results" on public.exam_results for all using (public.is_admin()) with check (public.is_admin());
create policy "admins manage exam_subject_scores" on public.exam_subject_scores for all using (public.is_admin()) with check (public.is_admin());
