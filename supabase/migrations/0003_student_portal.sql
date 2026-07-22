-- FixMatematik — Phase 3: student portal (core)
-- Courses/lessons are access-gated via enrollments (no payments yet — access
-- is granted manually via SQL until the admin panel exists).

-- ---------------------------------------------------------------------------
-- courses / lessons / attachments
-- ---------------------------------------------------------------------------
create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null default '',
  cover_image_url text,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses (id) on delete cascade,
  title text not null,
  description text not null default '',
  youtube_id text not null,
  duration_seconds int not null default 0,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists lessons_course_id_idx on public.lessons (course_id);

create table if not exists public.lesson_attachments (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons (id) on delete cascade,
  label text not null,
  file_url text not null,
  sort_order int not null default 0
);

create index if not exists lesson_attachments_lesson_id_idx on public.lesson_attachments (lesson_id);

-- ---------------------------------------------------------------------------
-- enrollments (access grant)
-- ---------------------------------------------------------------------------
create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles (id) on delete cascade,
  course_id uuid not null references public.courses (id) on delete cascade,
  enrolled_at timestamptz not null default now(),
  unique (student_id, course_id)
);

create index if not exists enrollments_student_id_idx on public.enrollments (student_id);

-- ---------------------------------------------------------------------------
-- lesson_progress (resume watching / watch history / completion)
-- ---------------------------------------------------------------------------
create table if not exists public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles (id) on delete cascade,
  lesson_id uuid not null references public.lessons (id) on delete cascade,
  progress_seconds numeric(10, 2) not null default 0,
  is_completed boolean not null default false,
  last_watched_at timestamptz not null default now(),
  unique (student_id, lesson_id)
);

create index if not exists lesson_progress_student_id_idx on public.lesson_progress (student_id);

-- ---------------------------------------------------------------------------
-- lesson_notes (timestamped notes while watching)
-- ---------------------------------------------------------------------------
create table if not exists public.lesson_notes (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles (id) on delete cascade,
  lesson_id uuid not null references public.lessons (id) on delete cascade,
  timestamp_seconds numeric(10, 2),
  content text not null,
  created_at timestamptz not null default now()
);

create index if not exists lesson_notes_student_lesson_idx on public.lesson_notes (student_id, lesson_id);

-- ---------------------------------------------------------------------------
-- announcements
-- ---------------------------------------------------------------------------
create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  content text not null,
  is_pinned boolean not null default false,
  published_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- live_sessions (calendar / Zoom-style links)
-- ---------------------------------------------------------------------------
create table if not exists public.live_sessions (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  course_id uuid references public.courses (id) on delete set null,
  starts_at timestamptz not null,
  meeting_url text not null,
  sort_order int not null default 0
);

create index if not exists live_sessions_starts_at_idx on public.live_sessions (starts_at);

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.courses enable row level security;
alter table public.lessons enable row level security;
alter table public.lesson_attachments enable row level security;
alter table public.enrollments enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.lesson_notes enable row level security;
alter table public.announcements enable row level security;
alter table public.live_sessions enable row level security;

create policy "enrolled students read courses" on public.courses
  for select using (
    is_active = true and exists (
      select 1 from public.enrollments e where e.course_id = courses.id and e.student_id = auth.uid()
    )
  );

create policy "enrolled students read lessons" on public.lessons
  for select using (
    is_active = true and exists (
      select 1 from public.enrollments e where e.course_id = lessons.course_id and e.student_id = auth.uid()
    )
  );

create policy "enrolled students read lesson_attachments" on public.lesson_attachments
  for select using (
    exists (
      select 1 from public.lessons l
      join public.enrollments e on e.course_id = l.course_id
      where l.id = lesson_attachments.lesson_id and e.student_id = auth.uid()
    )
  );

create policy "students read own enrollments" on public.enrollments
  for select using (student_id = auth.uid());

create policy "students manage own lesson_progress" on public.lesson_progress
  for all using (student_id = auth.uid()) with check (student_id = auth.uid());

create policy "students manage own lesson_notes" on public.lesson_notes
  for all using (student_id = auth.uid()) with check (student_id = auth.uid());

create policy "authenticated read announcements" on public.announcements
  for select using (auth.uid() is not null and published_at <= now());

create policy "authenticated read live_sessions" on public.live_sessions
  for select using (auth.uid() is not null);
