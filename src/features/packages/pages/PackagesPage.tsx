import { Container } from '@/components/common/Container'
import { SectionHeading } from '@/components/common/SectionHeading'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { GradientBackdrop } from '@/components/common/GradientBackdrop'
import { Seo } from '@/components/common/Seo'
import { usePackages } from '@/hooks/usePackages'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/constants/site'
import { PackageCard } from '@/features/packages/components/PackageCard'
import { PackageCardSkeleton } from '@/features/packages/components/PackageCardSkeleton'

export default function PackagesPage() {
  const { data: packages, isLoading, isError, refetch } = usePackages()

  return (
    <>
      <Seo
        title={`Paketler | ${SITE.name}`}
        description="LGS ve YKS hazırlığı için tasarlanmış canlı ders paketlerimizi inceleyin."
        canonical={`${SITE.url}${ROUTES.packages}`}
      />
      <section className="relative overflow-hidden pt-20 pb-24">
        <GradientBackdrop />
        <Container className="flex flex-col gap-14">
          <SectionHeading
            eyebrow="Paketler"
            title="Sana uygun hazırlık paketini seç"
            description="Her seviyeye ve hedefe uygun, canlı ders ve tam destek içeren paketlerimizi keşfet."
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
              {packages.map((pkg, index) => (
                <PackageCard key={pkg.id} pkg={pkg} index={index} />
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  )
}
