import { BellRing } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Seo } from '@/components/common/Seo'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { useAnnouncements } from '@/hooks/useAnnouncements'
import { formatDateTime } from '@/utils/formatters'
import { SITE } from '@/constants/site'

export default function AnnouncementsPage() {
  const { data: announcements, isLoading, isError, refetch } = useAnnouncements()

  return (
    <>
      <Seo title={`Duyurular | ${SITE.name}`} description="Öğrenci duyuruları." />
      <Container className="flex flex-col gap-6 py-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Duyurular</h1>
          <p className="text-muted-foreground mt-1">Güncel duyuru ve bilgilendirmeler.</p>
        </div>

        {isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : isLoading ? (
          <div className="flex flex-col gap-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-24 w-full" />
            ))}
          </div>
        ) : !announcements?.length ? (
          <EmptyState icon={BellRing} title="Henüz duyuru yok" description="Yakında burada yer alacak." />
        ) : (
          <div className="flex flex-col gap-3">
            {announcements.map((announcement) => (
              <Card key={announcement.id}>
                <CardContent className="flex flex-col gap-2 pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {announcement.is_pinned ? <Badge variant="accent">Sabitlenmiş</Badge> : null}
                      <h2 className="font-semibold">{announcement.title}</h2>
                    </div>
                    <span className="text-muted-foreground text-xs">{formatDateTime(announcement.published_at)}</span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{announcement.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </Container>
    </>
  )
}
