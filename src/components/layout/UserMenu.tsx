import { Link, useNavigate } from 'react-router-dom'
import { LayoutDashboard, LogOut, User } from 'lucide-react'
import toast from 'react-hot-toast'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useAuth } from '@/contexts/AuthContext'
import { useSignOut } from '@/hooks/useAuthActions'
import { ROUTES } from '@/constants/routes'

export function UserMenu() {
  const { profile, isAdmin } = useAuth()
  const { mutateAsync } = useSignOut()
  const navigate = useNavigate()

  const initials = (profile?.full_name || profile?.email || '?').slice(0, 1).toUpperCase()

  async function handleSignOut() {
    await mutateAsync()
    toast.success('Çıkış yapıldı.')
    navigate(ROUTES.home)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="focus-visible:ring-ring/40 flex items-center gap-2 rounded-full outline-none focus-visible:ring-4"
          aria-label="Hesap menüsü"
        >
          <Avatar className="size-10">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="flex flex-col gap-0.5">
          <span className="text-foreground text-sm font-semibold">{profile?.full_name || 'Kullanıcı'}</span>
          <span className="text-muted-foreground text-xs font-normal">{profile?.email}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to={isAdmin ? ROUTES.adminDashboard : ROUTES.studentDashboard}>
            <LayoutDashboard />
            {isAdmin ? 'Admin Paneli' : 'Öğrenci Paneli'}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link to={ROUTES.profile}>
            <User />
            Profilim
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onSelect={handleSignOut}>
          <LogOut />
          Çıkış Yap
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
