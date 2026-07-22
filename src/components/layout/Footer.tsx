import { Link } from 'react-router-dom'
import { Camera, Mail, Phone, Video } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { FOOTER_LINKS, SITE } from '@/constants/site'
import { ROUTES } from '@/constants/routes'
import { useSiteSettings } from '@/hooks/useSiteSettings'
import { Logo } from '@/components/common/Logo'

export function Footer() {
  const { data: settings } = useSiteSettings()
  const year = new Date().getFullYear()

  return (
    <footer className="border-border/60 bg-secondary/40 dark:bg-secondary/10 border-t">
      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1">
          <Link to={ROUTES.home} className="flex items-center gap-3 font-bold">
            <Logo className="size-12" />
            <span className="text-lg tracking-tight">{SITE.name}</span>
          </Link>
          <p className="text-muted-foreground max-w-xs text-sm leading-relaxed">{SITE.description}</p>
          <div className="flex items-center gap-3 pt-1">
            {settings?.instagram_url ? (
              <a
                href={settings.instagram_url}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="bg-card text-muted-foreground hover:text-primary flex size-10 items-center justify-center rounded-full border border-border/60 transition-colors"
              >
                <Camera className="size-4" />
              </a>
            ) : null}
            {settings?.youtube_url ? (
              <a
                href={settings.youtube_url}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="bg-card text-muted-foreground hover:text-primary flex size-10 items-center justify-center rounded-full border border-border/60 transition-colors"
              >
                <Video className="size-4" />
              </a>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold">Platform</h3>
          {FOOTER_LINKS.platform.map((link) => (
            <Link key={link.href} to={link.href} className="text-muted-foreground hover:text-primary text-sm transition-colors">
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold">Yasal</h3>
          {FOOTER_LINKS.legal.map((link) => (
            <Link key={link.href} to={link.href} className="text-muted-foreground hover:text-primary text-sm transition-colors">
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold">İletişim</h3>
          {settings?.phone ? (
            <a href={`tel:${settings.phone}`} className="text-muted-foreground hover:text-primary flex items-center gap-2 text-sm transition-colors">
              <Phone className="size-4" /> {settings.phone}
            </a>
          ) : null}
          {settings?.email ? (
            <a href={`mailto:${settings.email}`} className="text-muted-foreground hover:text-primary flex items-center gap-2 text-sm transition-colors">
              <Mail className="size-4" /> {settings.email}
            </a>
          ) : null}
        </div>
      </Container>

      <div className="border-border/60 border-t py-6">
        <Container className="text-muted-foreground flex flex-col items-center justify-between gap-2 text-xs sm:flex-row">
          <p>
            © {year} {SITE.name}. Tüm hakları saklıdır.
          </p>
          <p>LGS ve YKS için tasarlandı.</p>
        </Container>
      </div>
    </footer>
  )
}
