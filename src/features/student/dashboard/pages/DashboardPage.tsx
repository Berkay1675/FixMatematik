import { Link } from 'react-router-dom'
import { ArrowRight, BellRing, BookOpen, CalendarDays, PlayCircle } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { Seo } from '@/components/common/Seo'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { EmptyState } from '@/components/common/EmptyState'
import { useAuth } from '@/contexts/AuthContext'
import { useEnrolledCourses } from '@/hooks/useCourses'
import { useWatchHistory } from '@/hooks/useLessonProgress'
import { useAnnouncements } from '@/hooks/useAnnouncements'
import { useLiveSessions } from '@/hooks/useLiveSessions'
import { useSiteSettings } from '@/hooks/useSiteSettings'
import { formatDate } from '@/utils/formatters'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/constants/site'
import { ExamCountdown } from '@/features/student/dashboard/components/ExamCountdown'

export default function DashboardPage() {
  const { profile } = useAuth()
  const { data: courses, isLoading: coursesLoading } = useEnrolledCourses()
  const { data: history, isLoading: historyLoading } = useWatchHistory()
  const { data: announcements, isLoading: announcementsLoading } = useAnnouncements()
  const { data: liveSessions, isLoading: liveLoading } = useLiveSessions()
  const { data: settings } = useSiteSettings()

  const continueWatching = history?.[0]
  const nextLiveSession = liveSessions?.find((s) => new Date(s.starts_at) > new Date())
  const latestAnnouncement = announcements?.[0]

  return (
    <>
      <Seo title={`Panelim | ${SITE.name}`} description="Öğrenci panonuz." />
      <Container className="flex flex-col gap-8 py-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Hoş geldin, {profile?.full_name || 'Öğrenci'} 👋</h1>
          <p className="text-muted-foreground mt-1">Kaldığın yerden devam et, güncel duyuruları ve programını takip et.</p>
        </div>

        <ExamCountdown lgsDate={settings?.lgs_exam_date ?? null} yksDate={settings?.yks_exam_date ?? null} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardContent className="flex flex-col gap-4 pt-6">
              <div className="flex items-center gap-2">
                <span className="bg-accent text-primary flex size-9 items-center justify-center rounded-xl">
                  <PlayCircle className="size-5" />
                </span>
                <h2 className="font-semibold">Kaldığın Yerden Devam Et</h2>
              </div>

              {historyLoading ? (
                <Skeleton className="h-20 w-full" />
              ) : continueWatching ? (
                <Link
                  to={ROUTES.studentLesson(continueWatching.lesson.course.slug, continueWatching.lesson_id)}
                  className="border-border/60 hover:border-primary/40 flex items-center justify-between gap-4 rounded-xl border p-4 transition-colors"
                >
                  <div>
                    <p className="text-muted-foreground text-xs">{continueWatching.lesson.course.title}</p>
                    <p className="font-semibold">{continueWatching.lesson.title}</p>
                  </div>
                  <ArrowRight className="text-primary size-5 shrink-0" />
                </Link>
              ) : (
                <EmptyState icon={PlayCircle} title="Henüz izleme geçmişin yok" description="Bir kursa başlayarak ilerlemene devam edebilirsin." />
              )}

              <Button asChild variant="outline" className="self-start">
                <Link to={ROUTES.studentCourses}>
                  Tüm Kurslarım
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex flex-col gap-3 pt-6">
              <div className="flex items-center gap-2">
                <span className="bg-accent text-primary flex size-9 items-center justify-center rounded-xl">
                  <BookOpen className="size-5" />
                </span>
                <h2 className="font-semibold">Kurslarım</h2>
              </div>
              {coursesLoading ? (
                <Skeleton className="h-10 w-16" />
              ) : (
                <p className="text-3xl font-bold">{courses?.length ?? 0}</p>
              )}
              <p className="text-muted-foreground text-sm">kayıtlı kurs</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardContent className="flex flex-col gap-4 pt-6">
              <div className="flex items-center gap-2">
                <span className="bg-accent text-primary flex size-9 items-center justify-center rounded-xl">
                  <CalendarDays className="size-5" />
                </span>
                <h2 className="font-semibold">Yaklaşan Canlı Ders</h2>
              </div>
              {liveLoading ? (
                <Skeleton className="h-16 w-full" />
              ) : nextLiveSession ? (
                <div className="flex flex-col gap-1">
                  <p className="font-medium">{nextLiveSession.title}</p>
                  <p className="text-muted-foreground text-sm">{formatDate(nextLiveSession.starts_at)}</p>
                  <Button asChild size="sm" className="mt-2 self-start">
                    <a href={nextLiveSession.meeting_url} target="_blank" rel="noreferrer">
                      Katıl
                    </a>
                  </Button>
                </div>
              ) : (
                <p className="text-muted-foreground text-sm">Yaklaşan canlı ders bulunmuyor.</p>
              )}
              <Link to={ROUTES.studentCalendar} className="text-primary text-sm font-medium">
                Takvimi Gör
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex flex-col gap-4 pt-6">
              <div className="flex items-center gap-2">
                <span className="bg-accent text-primary flex size-9 items-center justify-center rounded-xl">
                  <BellRing className="size-5" />
                </span>
                <h2 className="font-semibold">Son Duyuru</h2>
              </div>
              {announcementsLoading ? (
                <Skeleton className="h-16 w-full" />
              ) : latestAnnouncement ? (
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    {latestAnnouncement.is_pinned ? <Badge variant="accent">Sabitlenmiş</Badge> : null}
                    <p className="font-medium">{latestAnnouncement.title}</p>
                  </div>
                  <p className="text-muted-foreground line-clamp-2 text-sm">{latestAnnouncement.content}</p>
                </div>
              ) : (
                <p className="text-muted-foreground text-sm">Henüz duyuru yok.</p>
              )}
              <Link to={ROUTES.studentAnnouncements} className="text-primary text-sm font-medium">
                Tüm Duyurular
              </Link>
            </CardContent>
          </Card>
        </div>
      </Container>
    </>
  )
}
