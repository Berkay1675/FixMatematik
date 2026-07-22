-- FixMatematik — Phase 1 seed data
-- Run after 0001_init_public_content.sql. Safe to re-run (upserts by natural key).

insert into public.site_settings (id, hero_headline, hero_subtitle, hero_cta_primary_label, hero_cta_secondary_label, stat_students, stat_teachers, stat_satisfaction, phone, whatsapp_number, email, address, instagram_url, youtube_url, map_embed_url)
values (
  1,
  'Yeni Nesil Canlı Matematik Ekosistemi',
  'Butik sınıflarda canlı ders, gerçek seviye analizi, uzman PDR desteği ve eksiksiz hazırlık sistemi.',
  'Hemen Başla',
  'Sizi Arayalım',
  12400,
  42,
  98,
  '+90 555 000 00 00',
  '905550000000',
  'info@fixmatematik.com',
  'Kadıköy, İstanbul',
  'https://instagram.com/fixmatematik',
  'https://youtube.com/@fixmatematik',
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3011.9!2d29.03!3d40.99!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDU5JzI0LjAiTiAyOcKwMDEnNDguMCJF!5e0!3m2!1str!2str'
)
on conflict (id) do update set
  hero_headline = excluded.hero_headline,
  hero_subtitle = excluded.hero_subtitle,
  updated_at = now();

-- ---------------------------------------------------------------------------
-- packages
-- ---------------------------------------------------------------------------
with pkg as (
  insert into public.packages (slug, name, description, price, campaign_price, billing_period, is_popular, is_recommended, cta_label, sort_order)
  values
    ('lgs-baslangic', 'LGS Başlangıç', 'LGS''ye yeni başlayan öğrenciler için temel kazanım ve alışkanlık paketi.', 1499.00, 1199.00, 'aylık', false, false, 'Paketi Seç', 1),
    ('lgs-yogun', 'LGS Yoğun Kamp', 'Sınava az kalan öğrenciler için haftada 5 gün canlı ders ve soru çözümü.', 2499.00, 1999.00, 'aylık', true, true, 'Paketi Seç', 2),
    ('yks-tyt-ayt', 'YKS TYT-AYT Matematik', 'TYT ve AYT matematik müfredatını uçtan uca kapsayan tam kapsamlı program.', 2999.00, null, 'aylık', false, false, 'Paketi Seç', 3)
  on conflict (slug) do nothing
  returning id, slug
)
insert into public.package_features (package_id, label, sort_order)
select pkg.id, feature.label, feature.sort_order
from pkg
join lateral (
  values
    ('Haftada 2 canlı ders', 1),
    ('Konu takip paneli', 2),
    ('WhatsApp soru-cevap desteği', 3)
) as feature(label, sort_order) on pkg.slug = 'lgs-baslangic'
union all
select pkg.id, feature.label, feature.sort_order
from pkg
join lateral (
  values
    ('Haftada 5 canlı ders', 1),
    ('Haftalık deneme analizi', 2),
    ('Birebir PDR görüşmesi', 3),
    ('Video ders arşivi', 4),
    ('Öncelikli soru çözümü', 5)
) as feature(label, sort_order) on pkg.slug = 'lgs-yogun'
union all
select pkg.id, feature.label, feature.sort_order
from pkg
join lateral (
  values
    ('TYT + AYT tam müfredat', 1),
    ('Aylık genel deneme', 2),
    ('Konu bazlı video arşivi', 3),
    ('Üniversite tercih danışmanlığı', 4)
) as feature(label, sort_order) on pkg.slug = 'yks-tyt-ayt';

-- ---------------------------------------------------------------------------
-- videos
-- ---------------------------------------------------------------------------
insert into public.videos (title, description, youtube_id, thumbnail_url, sort_order)
values
  ('FixMatematik Nedir?', 'Sistemimizi ve canlı ders akışımızı 3 dakikada tanıyın.', 'dQw4w9WgXcQ', null, 1),
  ('Bir Canlı Dersten Kesit', 'Örnek bir LGS matematik canlı dersinden kısa bir kesit.', 'dQw4w9WgXcQ', null, 2),
  ('Öğrenci Deneyimi', 'Programımızı tamamlayan bir öğrencinin yorumları.', 'dQw4w9WgXcQ', null, 3)
on conflict do nothing;

-- ---------------------------------------------------------------------------
-- whatsapp groups
-- ---------------------------------------------------------------------------
insert into public.whatsapp_groups (title, description, join_url, sort_order)
values
  ('LGS 2027 Öğrenci', 'LGS 2027''ye hazırlanan öğrenciler için ücretsiz destek grubu.', 'https://chat.whatsapp.com/example-lgs-ogrenci', 1),
  ('LGS 2027 Veli', 'LGS 2027 velileri için bilgilendirme ve duyuru grubu.', 'https://chat.whatsapp.com/example-lgs-veli', 2),
  ('YKS 2027 Öğrenci', 'YKS 2027''ye hazırlanan öğrenciler için ücretsiz destek grubu.', 'https://chat.whatsapp.com/example-yks-ogrenci', 3),
  ('YKS 2027 Veli', 'YKS 2027 velileri için bilgilendirme ve duyuru grubu.', 'https://chat.whatsapp.com/example-yks-veli', 4)
on conflict do nothing;

-- ---------------------------------------------------------------------------
-- faq
-- ---------------------------------------------------------------------------
insert into public.faq_items (question, answer, sort_order)
values
  ('Canlı dersler nasıl işliyor?', 'Butik sınıflarda haftalık planlanan canlı dersler, uzman öğretmenler eşliğinde interaktif olarak işlenir. Tüm dersler kayıt altına alınır ve video arşivinden tekrar izlenebilir.', 1),
  ('Deneme sınavı analizleri nasıl yapılıyor?', 'Her deneme sonrası konu ve kazanım bazlı detaylı analiz raporu hazırlanır, gelişim alanları PDR ekibiyle birlikte planlanır.', 2),
  ('Paketimi istediğim zaman değiştirebilir miyim?', 'Evet, öğrenci panelinizden veya destek ekibimizle iletişime geçerek paketinizi ihtiyacınıza göre yükseltebilir veya değiştirebilirsiniz.', 3),
  ('Derslere kaçırırsam ne olur?', 'Tüm canlı dersler kaydedilir ve video arşivine eklenir; dilediğiniz zaman kendi hızınızda izleyebilirsiniz.', 4)
on conflict do nothing;

-- ---------------------------------------------------------------------------
-- testimonials
-- ---------------------------------------------------------------------------
insert into public.testimonials (name, role, rating, comment, sort_order)
values
  ('Elif Yıldız', 'LGS 2025 Mezunu', 5, 'FixMatematik sayesinde matematik korkumu yendim, hedeflediğim liseye yerleştim!', 1),
  ('Mert Kaya', 'YKS 2025 Mezunu', 5, 'Deneme analizleri gerçekten çok detaylı, eksik konularımı net görebildim.', 2),
  ('Ayşe Demir', 'Veli', 5, 'Öğretmenlerin ilgisi ve düzenli bilgilendirmeler için çok teşekkür ederiz.', 3)
on conflict do nothing;

-- ---------------------------------------------------------------------------
-- blog
-- ---------------------------------------------------------------------------
with cat as (
  insert into public.blog_categories (name, slug)
  values
    ('LGS', 'lgs'),
    ('YKS', 'yks'),
    ('Çalışma Teknikleri', 'calisma-teknikleri')
  on conflict (slug) do nothing
  returning id, slug
)
insert into public.blog_posts (title, slug, excerpt, content, category_id, seo_title, seo_description, published_at)
select
  v.title, v.slug, v.excerpt, v.content, cat.id, v.title, v.excerpt, now() - (v.days_ago || ' days')::interval
from (
  values
    ('LGS Matematik Netlerini Artırmanın 7 Yolu', 'lgs-matematik-netlerini-artirmanin-7-yolu', 'LGS matematik sınavında netlerinizi hızla artıracak 7 pratik strateji.', 'İçerik yakında...', 'lgs', 3),
    ('YKS TYT Matematik Konu Sıralaması Nasıl Olmalı?', 'yks-tyt-matematik-konu-siralamasi', 'TYT matematik çalışmasına nereden başlamalısınız? Önerilen konu sıralaması.', 'İçerik yakında...', 'yks', 7),
    ('Etkili Ders Çalışma Teknikleri', 'etkili-ders-calisma-teknikleri', 'Pomodoro, aktif hatırlama ve daha fazlası ile verimli çalışma rehberi.', 'İçerik yakında...', 'calisma-teknikleri', 12)
) as v(title, slug, excerpt, content, cat_slug, days_ago)
join cat on cat.slug = v.cat_slug
on conflict (slug) do nothing;
