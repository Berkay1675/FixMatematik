import { ROUTES } from '@/constants/routes'

export const SITE = {
  name: 'FixMatematik',
  tagline: 'Yeni Nesil Canlı Matematik Ekosistemi',
  description:
    'Butik sınıflarda canlı ders, gerçek seviye analizi, uzman PDR desteği ve eksiksiz hazırlık sistemi.',
  url: 'https://fixmatematik.com',
} as const

export const NAV_LINKS = [
  { label: 'Ana Sayfa', href: ROUTES.home },
  { label: 'Paketler', href: ROUTES.packages },
  { label: 'Blog', href: ROUTES.blog },
  { label: 'S.S.S.', href: ROUTES.faq },
  { label: 'İletişim', href: ROUTES.contact },
] as const

export const FOOTER_LINKS = {
  platform: [
    { label: 'Paketler', href: ROUTES.packages },
    { label: 'Blog', href: ROUTES.blog },
    { label: 'S.S.S.', href: ROUTES.faq },
    { label: 'İletişim', href: ROUTES.contact },
  ],
  legal: [
    { label: 'Gizlilik Politikası', href: ROUTES.privacyPolicy },
    { label: 'Kullanım Şartları', href: ROUTES.termsOfUse },
    { label: 'KVKK Aydınlatma Metni', href: ROUTES.kvkk },
  ],
} as const
