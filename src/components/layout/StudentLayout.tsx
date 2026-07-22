import * as React from 'react'
import { Outlet } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { ThemeToggle } from '@/components/common/ThemeToggle'
import { Logo } from '@/components/common/Logo'
import { NoIndexGuard } from '@/components/common/NoIndexGuard'
import { StudentSidebar } from '@/components/layout/StudentSidebar'
import { SITE } from '@/constants/site'

export function StudentLayout() {
  const [mobileOpen, setMobileOpen] = React.useState(false)

  React.useEffect(() => {
    document.documentElement.classList.add('themed-scrollbar')
    return () => document.documentElement.classList.remove('themed-scrollbar')
  }, [])

  return (
    <div className="bg-secondary/30 dark:bg-background flex min-h-screen">
      <aside className="border-border/60 bg-card sticky top-0 hidden h-screen w-72 shrink-0 border-r lg:block">
        <StudentSidebar />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="border-border/60 bg-card sticky top-0 z-30 flex items-center justify-between border-b px-4 py-3 lg:hidden">
          <div className="flex items-center gap-2.5 font-bold">
            <Logo className="size-10" />
            <span className="tracking-tight">{SITE.name}</span>
          </div>
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <Button variant="ghost" size="icon" aria-label="Menüyü aç" onClick={() => setMobileOpen(true)}>
              <Menu className="size-6" />
            </Button>
          </div>
        </header>

        <div className="hidden justify-end px-6 py-4 lg:flex">
          <ThemeToggle />
        </div>

        <main className="flex-1 pb-16 lg:pb-0">
          <Outlet />
        </main>
      </div>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-72 p-0">
          <SheetHeader className="sr-only">
            <SheetTitle>Öğrenci Menüsü</SheetTitle>
          </SheetHeader>
          <StudentSidebar onNavigate={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>

      <NoIndexGuard />
    </div>
  )
}
