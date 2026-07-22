import { Camera, Mail, MapPin, MessageCircle, Phone, Video } from 'lucide-react'
import { useSiteSettings } from '@/hooks/useSiteSettings'
import { Skeleton } from '@/components/ui/skeleton'
import { Card, CardContent } from '@/components/ui/card'

const ITEMS = [
  { key: 'phone' as const, icon: Phone, label: 'Telefon', href: (v: string) => `tel:${v}` },
  { key: 'whatsapp_number' as const, icon: MessageCircle, label: 'WhatsApp', href: (v: string) => `https://wa.me/${v}` },
  { key: 'email' as const, icon: Mail, label: 'E-posta', href: (v: string) => `mailto:${v}` },
]

export function ContactInfo() {
  const { data: settings, isLoading } = useSiteSettings()

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </div>
    )
  }

  if (!settings) return null

  return (
    <div className="flex flex-col gap-4">
      {ITEMS.map((item) => (
        <a key={item.key} href={item.href(settings[item.key])} target="_blank" rel="noreferrer">
          <Card className="transition-all hover:-translate-y-0.5 hover:shadow-glow">
            <CardContent className="flex items-center gap-4 py-4">
              <span className="bg-accent text-primary flex size-11 items-center justify-center rounded-xl">
                <item.icon className="size-5" />
              </span>
              <div>
                <p className="text-muted-foreground text-xs">{item.label}</p>
                <p className="font-medium">{settings[item.key]}</p>
              </div>
            </CardContent>
          </Card>
        </a>
      ))}

      <Card>
        <CardContent className="flex items-center gap-4 py-4">
          <span className="bg-accent text-primary flex size-11 items-center justify-center rounded-xl">
            <MapPin className="size-5" />
          </span>
          <div>
            <p className="text-muted-foreground text-xs">Adres</p>
            <p className="font-medium">{settings.address}</p>
          </div>
        </CardContent>
      </Card>

      {settings.instagram_url ? (
        <a
          href={settings.instagram_url}
          target="_blank"
          rel="noreferrer"
          className="text-muted-foreground hover:text-primary inline-flex items-center gap-2 text-sm font-medium"
        >
          <Camera className="size-4" /> Instagram'da takip edin
        </a>
      ) : null}
      {settings.youtube_url ? (
        <a
          href={settings.youtube_url}
          target="_blank"
          rel="noreferrer"
          className="text-muted-foreground hover:text-primary inline-flex items-center gap-2 text-sm font-medium"
        >
          <Video className="size-4" /> YouTube kanalımız
        </a>
      ) : null}
    </div>
  )
}
