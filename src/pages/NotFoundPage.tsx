import { Link } from 'react-router-dom'
import { Sigma } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { Seo } from '@/components/common/Seo'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/constants/site'

export default function NotFoundPage() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center gap-6 py-24 text-center">
      <Seo title={`Sayfa Bulunamadı | ${SITE.name}`} description="Aradığınız sayfa bulunamadı." noindex />
      <span className="bg-accent text-primary flex size-16 items-center justify-center rounded-2xl">
        <Sigma className="size-8" />
      </span>
      <div className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">404</h1>
        <p className="text-muted-foreground">Aradığınız sayfa bulunamadı ya da taşınmış olabilir.</p>
      </div>
      <Button asChild>
        <Link to={ROUTES.home}>Ana Sayfaya Dön</Link>
      </Button>
    </Container>
  )
}
