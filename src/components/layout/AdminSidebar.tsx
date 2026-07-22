import { Link, NavLink, useNavigate } from 'react-router-dom'
import {
  Award,
  BellRing,
  BookOpen,
  CalendarDays,
  ClipboardList,
  GalleryHorizontal,
  HelpCircle,
  Home,
  LayoutDashboard,
  Link2,
  LogOut,
  Mail,
  MessageCircle,
  Newspaper,
  Package,
  Settings,
  Star,
  Users,
  Video,
} from 'lucide-react'
import toast from 'react-hot-toast'
import { cn } from '@/utils/cn'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/constants/site'
import { useAuth } from '@/contexts/AuthContext'
import { useSignOut } from '@/hooks/useAuthActions'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Logo } from '@/components/common/Logo'

const NAV_ITEMS = [
  { label: 'Panel', href: ROUTES.adminDashboard, icon: LayoutDashboard, end: true },
  { label: 'Bannerlar', href: ROUTES.adminBanners, icon: GalleryHorizontal, end: false },
  { label: 'Paketler', href: ROUTES.adminPackages, icon: Package, end: false },
  { label: 'Videolar', href: ROUTES.adminVideos, icon: Video, end: false },
  { label: 'WhatsApp Grupları', href: ROUTES.adminWhatsapp, icon: MessageCircle, end: false },
  { label: 'S.S.S.', href: ROUTES.adminFaq, icon: HelpCircle, end: false },
  { label: 'Yorumlar', href: ROUTES.adminTestimonials, icon: Star, end: false },
  { label: 'Blog', href: ROUTES.adminBlog, icon: Newspaper, end: false },
  { label: 'Kurslar', href: ROUTES.adminCourses, icon: BookOpen, end: false },
  { label: 'Duyurular', href: ROUTES.adminAnnouncements, icon: BellRing, end: false },
  { label: 'Takvim', href: ROUTES.adminCalendar, icon: CalendarDays, end: false },
  { label: 'Ödevler', href: ROUTES.adminHomework, icon: ClipboardList, end: false },
  { label: 'Sınav Bağlantıları', href: ROUTES.adminExamLinks, icon: Link2, end: false },
  { label: 'Sınavlar', href: ROUTES.adminExams, icon: Award, end: false },
  { label: 'Mesajlar', href: ROUTES.adminMessages, icon: Mail, end: false },
  { label: 'Kullanıcılar', href: ROUTES.adminUsers, icon: Users, end: false },
  { label: 'Site Ayarları', href: ROUTES.adminSettings, icon: Settings, end: false },
] as const

export function AdminSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { profile } = useAuth()
  const { mutateAsync } = useSignOut()
  const navigate = useNavigate()

  const initials = (profile?.full_name || profile?.email || '?').slice(0, 1).toUpperCase()

  async function handleSignOut() {
    await mutateAsync()
    toast.success('Çıkış yapıldı.')
    navigate(ROUTES.home)
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 px-6 py-6 font-bold">
        <Logo className="size-12" />
        <div className="leading-tight">
          <p className="text-lg tracking-tight">{SITE.name}</p>
          <p className="text-muted-foreground text-xs font-normal">Yönetim Paneli</p>
        </div>
      </div>

      <div className="border-border/60 mx-4 mb-3 border-b pb-3">
        <Link
          to={ROUTES.home}
          onClick={onNavigate}
          className="text-muted-foreground hover:bg-secondary hover:text-foreground flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors"
        >
          <Home className="size-4" />
          Ana Sayfaya Dön
        </Link>
      </div>

      <nav className="themed-scrollbar flex flex-1 flex-col gap-1 overflow-y-auto px-4">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                isActive ? 'bg-accent text-primary' : 'text-foreground/75 hover:bg-secondary',
              )
            }
          >
            <item.icon className="size-4" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="border-border/60 flex items-center gap-3 border-t px-6 py-5">
        <Avatar className="size-10">
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{profile?.full_name || 'Yönetici'}</p>
          <p className="text-muted-foreground truncate text-xs">{profile?.email}</p>
        </div>
        <Button variant="ghost" size="icon" aria-label="Çıkış Yap" onClick={handleSignOut}>
          <LogOut className="size-4" />
        </Button>
      </div>
    </div>
  )
}
