-- FixMatematik — Phase: homepage banner slider seed
-- 3 placeholder banners with inline SVG artwork (no external image hosting
-- needed yet). Replace image_url with real hosted images anytime via
-- /admin/banners.

insert into public.banners (title, subtitle, image_url, link_url, sort_order, is_active)
values
  (
    'LGS 2027 Kayıtları Açıldı',
    'Butik sınıflarda canlı derslerle hedefine bir adım daha yaklaş.',
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201600%20600%22%3E%20%3Cdefs%3E%20%3ClinearGradient%20id%3D%22g1%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%231d4ed8%22%2F%3E%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%233b82f6%22%2F%3E%20%3C%2FlinearGradient%3E%20%3C%2Fdefs%3E%20%3Crect%20width%3D%221600%22%20height%3D%22600%22%20fill%3D%22url(%23g1)%22%2F%3E%20%3Ccircle%20cx%3D%221300%22%20cy%3D%22120%22%20r%3D%22220%22%20fill%3D%22%23ffffff%22%20opacity%3D%220.08%22%2F%3E%20%3Ccircle%20cx%3D%221460%22%20cy%3D%22430%22%20r%3D%22170%22%20fill%3D%22%23ffffff%22%20opacity%3D%220.10%22%2F%3E%20%3Ccircle%20cx%3D%22140%22%20cy%3D%22480%22%20r%3D%22260%22%20fill%3D%22%23ffffff%22%20opacity%3D%220.06%22%2F%3E%20%3Ctext%20x%3D%221180%22%20y%3D%22420%22%20font-size%3D%22320%22%20font-family%3D%22Georgia%2Cserif%22%20fill%3D%22%23ffffff%22%20opacity%3D%220.12%22%3E%26%238721%3B%3C%2Ftext%3E%20%3C%2Fsvg%3E',
    '/paketler',
    1,
    true
  ),
  (
    'Ücretsiz Deneme Sınavı Analizi',
    'Konu ve kazanım bazlı detaylı raporlarla eksiklerini netleştir.',
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201600%20600%22%3E%20%3Cdefs%3E%20%3ClinearGradient%20id%3D%22g2%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%220%22%3E%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%231e3a8a%22%2F%3E%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%236366f1%22%2F%3E%20%3C%2FlinearGradient%3E%20%3C%2Fdefs%3E%20%3Crect%20width%3D%221600%22%20height%3D%22600%22%20fill%3D%22url(%23g2)%22%2F%3E%20%3Ccircle%20cx%3D%22220%22%20cy%3D%22150%22%20r%3D%22200%22%20fill%3D%22%23ffffff%22%20opacity%3D%220.08%22%2F%3E%20%3Ccircle%20cx%3D%22430%22%20cy%3D%22480%22%20r%3D%22150%22%20fill%3D%22%23ffffff%22%20opacity%3D%220.10%22%2F%3E%20%3Ccircle%20cx%3D%221420%22%20cy%3D%22500%22%20r%3D%22240%22%20fill%3D%22%23ffffff%22%20opacity%3D%220.07%22%2F%3E%20%3Ctext%20x%3D%22120%22%20y%3D%22420%22%20font-size%3D%22300%22%20font-family%3D%22Georgia%2Cserif%22%20fill%3D%22%23ffffff%22%20opacity%3D%220.12%22%3E%26%23960%3B%3C%2Ftext%3E%20%3C%2Fsvg%3E',
    '/iletisim',
    2,
    true
  ),
  (
    'Net Artışı Garantili Program',
    'Uzman kadromuzla haftalık takip ve birebir PDR desteği.',
    'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201600%20600%22%3E%20%3Cdefs%3E%20%3ClinearGradient%20id%3D%22g3%22%20x1%3D%220%22%20y1%3D%221%22%20x2%3D%221%22%20y2%3D%220%22%3E%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%230f172a%22%2F%3E%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%232563eb%22%2F%3E%20%3C%2FlinearGradient%3E%20%3C%2Fdefs%3E%20%3Crect%20width%3D%221600%22%20height%3D%22600%22%20fill%3D%22url(%23g3)%22%2F%3E%20%3Cpolyline%20points%3D%2280%2C480%20320%2C420%20560%2C460%20800%2C320%201040%2C360%201280%2C200%201520%2C140%22%20fill%3D%22none%22%20stroke%3D%22%23ffffff%22%20stroke-opacity%3D%220.18%22%20stroke-width%3D%2210%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%20%3Ccircle%20cx%3D%221520%22%20cy%3D%22140%22%20r%3D%2216%22%20fill%3D%22%23ffffff%22%20opacity%3D%220.6%22%2F%3E%20%3Ccircle%20cx%3D%221300%22%20cy%3D%2290%22%20r%3D%22180%22%20fill%3D%22%23ffffff%22%20opacity%3D%220.06%22%2F%3E%20%3C%2Fsvg%3E',
    '/paketler',
    3,
    true
  )
on conflict do nothing;
