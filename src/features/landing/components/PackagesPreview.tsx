import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { SectionHeading } from '@/components/common/SectionHeading'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Button } from '@/components/ui/button'
import { usePackages } from '@/hooks/usePackages'
import { ROUTES } from '@/constants/routes'
import { PackageCard } from '@/features/packages/components/PackageCard'
import { PackageCardSkeleton } from '@/features/packages/components/PackageCardSkeleton'

export function PackagesPreview() {
  const { data: packages, isLoading, isError, refetch } = usePackages()

  return (
    <section className="bg-secondary/40 dark:bg-secondary/10 py-24">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Paketler"
          title="Sana uygun hazırlık paketini seç"
          description="İhtiyacına göre tasarlanmış paketlerle canlı derslere, video arşivine ve deneme analizlerine anında erişim kazan."
        />

        {isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : isLoading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <PackageCardSkeleton key={i} />
            ))}
          </div>
        ) : !packages?.length ? (
          <EmptyState title="Henüz paket eklenmedi" description="Yakında burada yer alacak." />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {packages.slice(0, 3).map((pkg, index) => (
              <PackageCard key={pkg.id} pkg={pkg} index={index} />
            ))}
          </div>
        )}

        <div className="flex justify-center">
          <Button variant="outline" size="lg" asChild>
            <Link to={ROUTES.packages}>
              Tüm Paketleri Gör
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  )
}
