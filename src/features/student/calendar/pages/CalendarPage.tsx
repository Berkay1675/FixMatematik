import { CalendarDays, Video } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Seo } from '@/components/common/Seo'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useLiveSessions } from '@/hooks/useLiveSessions'
import { formatDateTime } from '@/utils/formatters'
import { SITE } from '@/constants/site'

export default function CalendarPage() {
  const { data: sessions, isLoading, isError, refetch } = useLiveSessions()

  const now = new Date()
  const upcoming = sessions?.filter((s) => new Date(s.starts_at) >= now) ?? []
  const past = sessions?.filter((s) => new Date(s.starts_at) < now) ?? []

  return (
    <>
      <Seo title={`Takvim | ${SITE.name}`} description="Canlı ders takvimi." />
      <Container className="flex flex-col gap-8 py-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Takvim</h1>
          <p className="text-muted-foreground mt-1">Canlı ders programı ve bağlantıları.</p>
        </div>

        {isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : isLoading ? (
          <div className="flex flex-col gap-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-20 w-full" />
            ))}
          </div>
        ) : !sessions?.length ? (
          <EmptyState icon={CalendarDays} title="Henüz canlı ders planlanmadı" description="Yakında burada yer alacak." />
        ) : (
          <>
            <section className="flex flex-col gap-3">
              <h2 className="text-muted-foreground text-sm font-semibold tracking-wide uppercase">Yaklaşan</h2>
              {!upcoming.length ? (
                <p className="text-muted-foreground text-sm">Yaklaşan canlı ders bulunmuyor.</p>
              ) : (
                upcoming.map((session) => (
                  <Card key={session.id}>
                    <CardContent className="flex flex-wrap items-center justify-between gap-4 py-4">
                      <div className="flex items-center gap-4">
                        <span className="bg-accent text-primary flex size-11 items-center justify-center rounded-xl">
                          <Video className="size-5" />
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-semibold">{session.title}</p>
                            <Badge variant="success">Yaklaşan</Badge>
                          </div>
                          <p className="text-muted-foreground text-sm">{formatDateTime(session.starts_at)}</p>
                        </div>
                      </div>
                      <Button asChild size="sm">
                        <a href={session.meeting_url} target="_blank" rel="noreferrer">
                          Katıl
                        </a>
                      </Button>
                    </CardContent>
                  </Card>
                ))
              )}
            </section>

            {past.length ? (
              <section className="flex flex-col gap-3">
                <h2 className="text-muted-foreground text-sm font-semibold tracking-wide uppercase">Geçmiş</h2>
                {past.map((session) => (
                  <Card key={session.id} className="opacity-70">
                    <CardContent className="flex flex-wrap items-center justify-between gap-4 py-4">
                      <div className="flex items-center gap-4">
                        <span className="bg-secondary text-muted-foreground flex size-11 items-center justify-center rounded-xl">
                          <Video className="size-5" />
                        </span>
                        <div>
                          <p className="font-semibold">{session.title}</p>
                          <p className="text-muted-foreground text-sm">{formatDateTime(session.starts_at)}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </section>
            ) : null}
          </>
        )}
      </Container>
    </>
  )
}
