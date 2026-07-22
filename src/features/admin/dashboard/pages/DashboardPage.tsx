import { Link } from 'react-router-dom'
import { BookOpen, CalendarClock, Mail, Newspaper, Package, Users } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { Seo } from '@/components/common/Seo'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { useAdminDashboardStats } from '@/hooks/useAdminDashboard'
import { formatDateTime } from '@/utils/formatters'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/constants/site'

const STAT_CARDS = [
  { key: 'studentCount' as const, label: 'Öğrenci', icon: Users },
  { key: 'packageCount' as const, label: 'Paket', icon: Package },
  { key: 'courseCount' as const, label: 'Kurs', icon: BookOpen },
  { key: 'blogPostCount' as const, label: 'Blog Yazısı', icon: Newspaper },
  { key: 'unreadMessageCount' as const, label: 'Okunmamış Mesaj', icon: Mail },
  { key: 'upcomingLiveSessionCount' as const, label: 'Yaklaşan Canlı Ders', icon: CalendarClock },
]

export default function DashboardPage() {
  const { data: stats, isLoading } = useAdminDashboardStats()

  return (
    <>
      <Seo title={`Yönetim Paneli | ${SITE.name}`} description="Admin paneli genel bakış." />
      <Container className="flex flex-col gap-8 py-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Genel Bakış</h1>
          <p className="text-muted-foreground mt-1">FixMatematik platformunun güncel durumu.</p>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
          {STAT_CARDS.map((card) => (
            <Card key={card.key}>
              <CardContent className="flex flex-col gap-2 pt-6">
                <span className="bg-accent text-primary flex size-9 items-center justify-center rounded-xl">
                  <card.icon className="size-4" />
                </span>
                {isLoading ? (
                  <Skeleton className="h-8 w-12" />
                ) : (
                  <p className="text-2xl font-bold">{stats?.[card.key] ?? 0}</p>
                )}
                <p className="text-muted-foreground text-xs">{card.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardContent className="flex flex-col gap-4 pt-6">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold">Son Mesajlar</h2>
                <Link to={ROUTES.adminMessages} className="text-primary text-sm font-medium">
                  Tümü
                </Link>
              </div>
              {isLoading ? (
                <Skeleton className="h-24 w-full" />
              ) : !stats?.recentMessages.length ? (
                <p className="text-muted-foreground text-sm">Henüz mesaj yok.</p>
              ) : (
                <div className="flex flex-col gap-3">
                  {stats.recentMessages.map((message) => (
                    <div key={message.id} className="flex items-start justify-between gap-3 text-sm">
                      <div>
                        <p className="font-medium">{message.name}</p>
                        <p className="text-muted-foreground line-clamp-1">{message.message}</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        {!message.is_read ? <Badge variant="accent">Yeni</Badge> : null}
                        <span className="text-muted-foreground text-xs whitespace-nowrap">{formatDateTime(message.created_at)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex flex-col gap-4 pt-6">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold">Son Kayıt Olan Öğrenciler</h2>
                <Link to={ROUTES.adminUsers} className="text-primary text-sm font-medium">
                  Tümü
                </Link>
              </div>
              {isLoading ? (
                <Skeleton className="h-24 w-full" />
              ) : !stats?.recentStudents.length ? (
                <p className="text-muted-foreground text-sm">Henüz öğrenci yok.</p>
              ) : (
                <div className="flex flex-col gap-3">
                  {stats.recentStudents.map((student) => (
                    <div key={student.id} className="flex items-center justify-between gap-3 text-sm">
                      <div>
                        <p className="font-medium">{student.full_name || student.email}</p>
                        <p className="text-muted-foreground">{student.email}</p>
                      </div>
                      <span className="text-muted-foreground text-xs whitespace-nowrap">{formatDateTime(student.created_at)}</span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </Container>
    </>
  )
}
