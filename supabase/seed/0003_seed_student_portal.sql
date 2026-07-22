-- FixMatematik — Phase 3 seed data
-- Run after 0003_student_portal.sql. Safe to re-run (upserts by natural key).
--
-- IMPORTANT: before running the final INSERT INTO enrollments statement at
-- the bottom, replace 'STUDENT_EMAIL_HERE' with the email of a real student
-- account (e.g. one you registered through /kayit) so that account can see
-- the seeded courses.

-- ---------------------------------------------------------------------------
-- courses + lessons + attachments
-- ---------------------------------------------------------------------------
with course as (
  insert into public.courses (slug, title, description, sort_order)
  values
    ('lgs-matematik-temelleri', 'LGS Matematik Temelleri', 'LGS matematik müfredatının temel konularını kapsayan başlangıç kursu.', 1),
    ('yks-tyt-matematik', 'YKS TYT Matematik', 'TYT matematik konularını uçtan uca işleyen kapsamlı kurs.', 2)
  on conflict (slug) do nothing
  returning id, slug
),
lesson as (
  insert into public.lessons (course_id, title, description, youtube_id, duration_seconds, sort_order)
  select course.id, lesson.title, lesson.description, lesson.youtube_id, lesson.duration_seconds, lesson.sort_order
  from course
  join lateral (
    values
      ('Doğal Sayılar ve İşlemler', 'Doğal sayılarla dört işlem ve problemler.', 'dQw4w9WgXcQ', 720, 1),
      ('Kesirler', 'Kesir kavramı ve kesirlerle işlemler.', 'dQw4w9WgXcQ', 680, 2),
      ('Oran ve Orantı', 'Oran-orantı kavramı ve uygulamaları.', 'dQw4w9WgXcQ', 640, 3),
      ('Cebirsel İfadeler', 'Cebirsel ifadelere giriş ve sadeleştirme.', 'dQw4w9WgXcQ', 700, 4)
  ) as lesson(title, description, youtube_id, duration_seconds, sort_order) on course.slug = 'lgs-matematik-temelleri'
  union all
  select course.id, lesson.title, lesson.description, lesson.youtube_id, lesson.duration_seconds, lesson.sort_order
  from course
  join lateral (
    values
      ('Kümeler', 'Küme kavramı ve küme işlemleri.', 'dQw4w9WgXcQ', 750, 1),
      ('Fonksiyonlar', 'Fonksiyon kavramı ve fonksiyon çeşitleri.', 'dQw4w9WgXcQ', 800, 2),
      ('Polinomlar', 'Polinom kavramı ve polinomlarla işlemler.', 'dQw4w9WgXcQ', 770, 3)
  ) as lesson(title, description, youtube_id, duration_seconds, sort_order) on course.slug = 'yks-tyt-matematik'
  returning id, title
)
insert into public.lesson_attachments (lesson_id, label, file_url, sort_order)
select id, 'Ders Notu (PDF)', 'https://example.com/dosyalar/' || replace(lower(title), ' ', '-') || '.pdf', 1
from lesson;

-- ---------------------------------------------------------------------------
-- announcements
-- ---------------------------------------------------------------------------
insert into public.announcements (title, content, is_pinned, published_at)
values
  ('Hoş Geldiniz!', 'FixMatematik öğrenci paneline hoş geldiniz. Kurslarınıza buradan erişebilirsiniz.', true, now()),
  ('Yeni Deneme Sınavı Takvimi Yayında', 'Bu ayki deneme sınavı takvimi Takvim sayfasında paylaşıldı.', false, now() - interval '2 days'),
  ('Sistem Bakımı Tamamlandı', 'Video oynatıcıdaki performans iyileştirmeleri devreye alındı.', false, now() - interval '5 days')
on conflict do nothing;

-- ---------------------------------------------------------------------------
-- live sessions (calendar)
-- ---------------------------------------------------------------------------
insert into public.live_sessions (title, description, starts_at, meeting_url, sort_order)
values
  ('Haftalık Canlı Soru Çözümü', 'Bu haftanın soru çözüm oturumu.', now() + interval '2 days', 'https://meet.google.com/example-canli-ders', 1),
  ('LGS Deneme Değerlendirmesi', 'Son deneme sınavının detaylı değerlendirmesi.', now() + interval '5 days', 'https://meet.google.com/example-deneme-degerlendirme', 2),
  ('Geçmiş Canlı Ders Kaydı', 'Geçtiğimiz haftanın canlı dersi.', now() - interval '3 days', 'https://meet.google.com/example-gecmis-ders', 3)
on conflict do nothing;

-- ---------------------------------------------------------------------------
-- enrollment — REPLACE the email below with a real student account
-- ---------------------------------------------------------------------------
insert into public.enrollments (student_id, course_id)
select p.id, c.id
from public.profiles p
cross join public.courses c
where p.email = 'STUDENT_EMAIL_HERE'
on conflict (student_id, course_id) do nothing;
