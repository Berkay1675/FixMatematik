import { Link } from 'react-router-dom'
import { CheckCircle2, History, PlayCircle } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Seo } from '@/components/common/Seo'
import { Skeleton } from '@/components/ui/skeleton'
import { Card, CardContent } from '@/components/ui/card'
import { ProgressBar } from '@/components/common/ProgressBar'
import { useWatchHistory } from '@/hooks/useLessonProgress'
import { formatDuration } from '@/utils/formatters'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/constants/site'

export default function WatchHistoryPage() {
  const { data: history, isLoading, isError, refetch } = useWatchHistory()

  return (
    <>
      <Seo title={`İzleme Geçmişi | ${SITE.name}`} description="Ders izleme geçmişiniz." />
      <Container className="flex flex-col gap-6 py-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">İzleme Geçmişi</h1>
          <p className="text-muted-foreground mt-1">En son izlediğin dersler burada listelenir.</p>
        </div>

        {isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : isLoading ? (
          <div className="flex flex-col gap-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-20 w-full" />
            ))}
          </div>
        ) : !history?.length ? (
          <EmptyState icon={History} title="Henüz izleme geçmişin yok" description="Bir derse başladığında burada görünecek." />
        ) : (
          <div className="flex flex-col gap-3">
            {history.map((entry) => {
              const percent = Math.min(100, Math.round((entry.progress_seconds / Math.max(entry.lesson.duration_seconds, 1)) * 100))
              return (
                <Link key={entry.id} to={ROUTES.studentLesson(entry.lesson.course.slug, entry.lesson_id)}>
                  <Card className="transition-all hover:-translate-y-0.5 hover:shadow-glow">
                    <CardContent className="flex items-center gap-4 py-4">
                      <span
                        className={
                          entry.is_completed
                            ? 'bg-success/15 text-success flex size-10 shrink-0 items-center justify-center rounded-full'
                            : 'bg-accent text-primary flex size-10 shrink-0 items-center justify-center rounded-full'
                        }
                      >
                        {entry.is_completed ? <CheckCircle2 className="size-5" /> : <PlayCircle className="size-5" />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-muted-foreground truncate text-xs">{entry.lesson.course.title}</p>
                        <p className="truncate font-medium">{entry.lesson.title}</p>
                        <div className="mt-2 flex items-center gap-2">
                          <ProgressBar value={percent} className="h-1.5 max-w-40" />
                          <span className="text-muted-foreground text-xs whitespace-nowrap">
                            {formatDuration(entry.progress_seconds)} / {formatDuration(entry.lesson.duration_seconds)}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        )}
      </Container>
    </>
  )
}
