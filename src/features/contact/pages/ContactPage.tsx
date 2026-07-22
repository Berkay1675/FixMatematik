import { Container } from '@/components/common/Container'
import { SectionHeading } from '@/components/common/SectionHeading'
import { GradientBackdrop } from '@/components/common/GradientBackdrop'
import { Seo } from '@/components/common/Seo'
import { Card, CardContent } from '@/components/ui/card'
import { useSiteSettings } from '@/hooks/useSiteSettings'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/constants/site'
import { ContactForm } from '@/features/contact/components/ContactForm'
import { ContactInfo } from '@/features/contact/components/ContactInfo'
import { MapEmbed } from '@/features/contact/components/MapEmbed'

export default function ContactPage() {
  const { data: settings } = useSiteSettings()

  return (
    <>
      <Seo
        title={`İletişim | ${SITE.name}`}
        description="Sorularınız için bizimle iletişime geçin."
        canonical={`${SITE.url}${ROUTES.contact}`}
      />
      <section className="relative overflow-hidden pt-20 pb-24">
        <GradientBackdrop />
        <Container className="flex flex-col gap-14">
          <SectionHeading
            eyebrow="İletişim"
            title="Size nasıl yardımcı olabiliriz?"
            description="Sorularınızı iletin, uzman ekibimiz en kısa sürede size dönüş yapsın."
          />

          <div className="grid gap-8 lg:grid-cols-5">
            <Card className="lg:col-span-3">
              <CardContent className="pt-6">
                <ContactForm />
              </CardContent>
            </Card>
            <div className="lg:col-span-2">
              <ContactInfo />
            </div>
          </div>

          {settings?.map_embed_url ? <MapEmbed src={settings.map_embed_url} /> : null}
        </Container>
      </section>
    </>
  )
}
