import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, PhoneCall } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/constants/routes'
import { useSiteSettings } from '@/hooks/useSiteSettings'

export function CtaBanner() {
  const { data: settings } = useSiteSettings()

  return (
    <section className="py-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="from-primary relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br via-blue-600 to-blue-500 px-8 py-16 text-center shadow-glow sm:px-16"
        >
          <div aria-hidden className="bg-grid absolute inset-0 opacity-10" />
          <div className="relative flex flex-col items-center gap-6">
            <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl">
              Hedefine bir adım daha yaklaş, hemen başla
            </h2>
            <p className="max-w-xl text-white/85">
              Ücretsiz tanışma görüşmesi için bize ulaşın, size en uygun paketi birlikte belirleyelim.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button size="lg" variant="secondary" asChild>
                <Link to={ROUTES.packages}>
                  Hemen Başla
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                asChild
              >
                <a href={`tel:${settings?.phone ?? '+905550000000'}`}>
                  <PhoneCall className="size-4" />
                  Sizi Arayalım
                </a>
              </Button>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
