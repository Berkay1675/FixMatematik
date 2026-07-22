import { Link2 } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Seo } from '@/components/common/Seo'
import { Skeleton } from '@/components/ui/skeleton'
import { useExamLinksForStudent } from '@/hooks/useExamLinks'
import { SITE } from '@/constants/site'
import { ExamLinkItem } from '@/features/student/examLinks/components/ExamLinkItem'

export default function ExamLinksPage() {
  const { data: examLinks, isLoading, isError, refetch } = useExamLinksForStudent()

  return (
    <>
      <Seo title={`Sınavlarım | ${SITE.name}`} description="Sana atanan sınavlar ve bağlantıları." />
      <Container className="flex flex-col gap-6 py-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Sınavlarım</h1>
          <p className="text-muted-foreground mt-1">Sana atanan sınavları ve bağlantılarını görüntüle.</p>
        </div>

        {isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : isLoading ? (
          <div className="flex flex-col gap-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-40 w-full" />
            ))}
          </div>
        ) : !examLinks?.length ? (
          <EmptyState icon={Link2} title="Henüz sınav yok" description="Yeni sınavlar burada görünecek." />
        ) : (
          <div className="flex flex-col gap-3">
            {examLinks.map((item) => (
              <ExamLinkItem key={item.id} examLink={item} />
            ))}
          </div>
        )}
      </Container>
    </>
  )
}
