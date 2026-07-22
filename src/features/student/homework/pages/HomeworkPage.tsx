import { ClipboardList } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Seo } from '@/components/common/Seo'
import { Skeleton } from '@/components/ui/skeleton'
import { useHomeworkForStudent } from '@/hooks/useHomework'
import { SITE } from '@/constants/site'
import { HomeworkItem } from '@/features/student/homework/components/HomeworkItem'

export default function HomeworkPage() {
  const { data: homework, isLoading, isError, refetch } = useHomeworkForStudent()

  return (
    <>
      <Seo title={`Ödevlerim | ${SITE.name}`} description="Sana atanan ödevler." />
      <Container className="flex flex-col gap-6 py-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Ödevlerim</h1>
          <p className="text-muted-foreground mt-1">Sana atanan ödevleri görüntüle ve tamamladıklarını işaretle.</p>
        </div>

        {isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : isLoading ? (
          <div className="flex flex-col gap-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-40 w-full" />
            ))}
          </div>
        ) : !homework?.length ? (
          <EmptyState icon={ClipboardList} title="Henüz ödev yok" description="Yeni ödevler burada görünecek." />
        ) : (
          <div className="flex flex-col gap-3">
            {homework.map((item) => (
              <HomeworkItem key={item.id} homework={item} />
            ))}
          </div>
        )}
      </Container>
    </>
  )
}
