import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, PhoneCall } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { GradientBackdrop } from '@/components/common/GradientBackdrop'
import { ErrorState } from '@/components/common/ErrorState'
import { EmptyState } from '@/components/common/EmptyState'
import { Seo } from '@/components/common/Seo'
import { PageLoader } from '@/components/common/PageLoader'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { usePackage } from '@/hooks/usePackages'
import { useSiteSettings } from '@/hooks/useSiteSettings'
import { formatCurrency } from '@/utils/formatters'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/constants/site'

export default function PackageDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { data: pkg, isLoading, isError, refetch } = usePackage(slug)
  const { data: settings } = useSiteSettings()

  if (isLoading) return <PageLoader />
  if (isError) {
    return (
      <Container className="py-24">
        <ErrorState onRetry={() => refetch()} />
      </Container>
    )
  }
  if (!pkg) {
    return (
      <Container className="py-24">
        <EmptyState title="Paket bulunamadı" description="Aradığınız paket kaldırılmış veya yanlış bağlantıya sahip olabilir." />
      </Container>
    )
  }

  const hasCampaign = pkg.campaign_price != null && pkg.campaign_price < pkg.price
  const canonicalUrl = `${SITE.url}${ROUTES.packageDetail(pkg.slug)}`

  return (
    <>
      <Seo
        title={`${pkg.name} | ${SITE.name}`}
        description={pkg.description}
        url={canonicalUrl}
        canonical={canonicalUrl}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Course',
          name: pkg.name,
          description: pkg.description,
          provider: { '@type': 'EducationalOrganization', name: SITE.name, sameAs: SITE.url },
          offers: {
            '@type': 'Offer',
            price: hasCampaign ? pkg.campaign_price : pkg.price,
            priceCurrency: 'TRY',
            url: canonicalUrl,
          },
        }}
      />
      <section className="relative overflow-hidden pt-16 pb-24">
        <GradientBackdrop />
        <Container className="max-w-4xl">
          <Link to={ROUTES.packages} className="text-muted-foreground hover:text-primary mb-8 inline-flex items-center gap-2 text-sm font-medium">
            <ArrowLeft className="size-4" />
            Tüm paketlere dön
          </Link>

          <Card className="overflow-hidden">
            <CardContent className="flex flex-col gap-8 pt-8">
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {pkg.is_popular ? <Badge>En Popüler</Badge> : null}
                  {pkg.is_recommended ? <Badge variant="accent">Tavsiye Edilen</Badge> : null}
                </div>
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{pkg.name}</h1>
                <p className="text-muted-foreground text-lg leading-relaxed">{pkg.description}</p>
              </div>

              <div className="flex flex-wrap items-end gap-4 border-y border-border/60 py-6">
                <div className="flex items-end gap-2">
                  <span className="text-4xl font-bold tracking-tight">
                    {formatCurrency(hasCampaign ? pkg.campaign_price! : pkg.price)}
                  </span>
                  <span className="text-muted-foreground mb-1 text-sm">/ {pkg.billing_period}</span>
                </div>
                {hasCampaign ? <span className="text-muted-foreground text-sm line-through">{formatCurrency(pkg.price)}</span> : null}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {pkg.features.map((feature) => (
                  <div key={feature.id} className="flex items-start gap-2.5 text-sm">
                    <span className="bg-success/15 text-success mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full">
                      <Check className="size-3.5" />
                    </span>
                    <span className="text-foreground/90">{feature.label}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button size="lg" asChild className="flex-1">
                  <a href={`https://wa.me/${settings?.whatsapp_number ?? '905550000000'}?text=${encodeURIComponent(`Merhaba, ${pkg.name} paketi hakkında bilgi almak istiyorum.`)}`} target="_blank" rel="noreferrer">
                    {pkg.cta_label}
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild className="flex-1">
                  <a href={`tel:${settings?.phone ?? '+905550000000'}`}>
                    <PhoneCall className="size-4" />
                    Sizi Arayalım
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </Container>
      </section>
    </>
  )
}
