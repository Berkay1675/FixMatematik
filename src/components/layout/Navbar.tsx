import * as React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { cn } from '@/utils/cn'
import { NAV_LINKS, SITE } from '@/constants/site'
import { ROUTES } from '@/constants/routes'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/common/ThemeToggle'
import { Container } from '@/components/common/Container'
import { Logo } from '@/components/common/Logo'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from '@/components/ui/sheet'
import { useUiStore } from '@/store/uiStore'
import { useAuth } from '@/contexts/AuthContext'
import { UserMenu } from '@/components/layout/UserMenu'

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false)
  const { mobileNavOpen, setMobileNavOpen } = useUiStore()
  const { status, isAdmin } = useAuth()
  const isAuthed = status === 'authenticated'

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-300',
        scrolled ? 'glass border-border/60 border-b shadow-soft' : 'bg-transparent',
      )}
    >
      <Container className="flex h-20 items-center justify-between py-3">
        <Link to={ROUTES.home} className="flex items-center gap-3 font-bold">
          <Logo className="size-12" />
          <span className="text-lg tracking-tight">{SITE.name}</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              end={link.href === ROUTES.home}
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-4 py-2 text-sm font-medium transition-colors',
                  isActive ? 'text-primary bg-accent' : 'text-foreground/80 hover:text-primary hover:bg-secondary',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          {isAuthed ? (
            <UserMenu />
          ) : (
            <>
              <Button asChild variant="ghost" size="default">
                <Link to={ROUTES.login}>Giriş Yap</Link>
              </Button>
              <Button asChild size="default">
                <Link to={ROUTES.packages}>Hemen Başla</Link>
              </Button>
            </>
          )}
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          {isAuthed ? <UserMenu /> : null}
          <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Menüyü aç">
                <Menu className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:max-w-xs">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2.5">
                  <Logo className="size-10" />
                  {SITE.name}
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-6">
                {NAV_LINKS.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <NavLink
                      to={link.href}
                      end={link.href === ROUTES.home}
                      className={({ isActive }) =>
                        cn(
                          'rounded-xl px-4 py-3 text-base font-medium transition-colors',
                          isActive ? 'text-primary bg-accent' : 'text-foreground/80 hover:bg-secondary',
                        )
                      }
                    >
                      {link.label}
                    </NavLink>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-2 px-6 pb-6">
                {isAuthed ? (
                  <SheetClose asChild>
                    <Button asChild className="w-full">
                      <Link to={isAdmin ? ROUTES.adminDashboard : ROUTES.studentDashboard}>
                        {isAdmin ? 'Admin Paneli' : 'Öğrenci Paneli'}
                      </Link>
                    </Button>
                  </SheetClose>
                ) : (
                  <>
                    <SheetClose asChild>
                      <Button asChild variant="outline" className="w-full">
                        <Link to={ROUTES.login}>Giriş Yap</Link>
                      </Button>
                    </SheetClose>
                    <SheetClose asChild>
                      <Button asChild className="w-full">
                        <Link to={ROUTES.packages}>Hemen Başla</Link>
                      </Button>
                    </SheetClose>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </header>
  )
}
