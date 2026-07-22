import { motion } from 'framer-motion'
import { BarChart3, CalendarClock, HeartHandshake, ListChecks, MessageCircleQuestion, Radio, Video } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Card, CardContent } from '@/components/ui/card'

const FEATURES = [
  { icon: Radio, title: 'Canlı Dersler', description: 'Butik sınıflarda etkileşimli, gerçek zamanlı canlı ders deneyimi.' },
  { icon: CalendarClock, title: 'Haftalık Program', description: 'Düzenli, öngörülebilir haftalık ders ve tekrar programı.' },
  { icon: HeartHandshake, title: 'PDR Desteği', description: 'Motivasyon ve çalışma planı için birebir PDR görüşmeleri.' },
  { icon: ListChecks, title: 'Konu Takibi', description: 'Her öğrenci için gerçek zamanlı konu ve kazanım takip paneli.' },
  { icon: BarChart3, title: 'Deneme Analizi', description: 'Detaylı, konu bazlı deneme sınavı analiz raporları.' },
  { icon: Video, title: 'Video Arşivi', description: 'Kaçırdığınız dersleri istediğiniz zaman tekrar izleyin.' },
  { icon: MessageCircleQuestion, title: 'Soru Çözümü', description: 'Takıldığınız sorular için hızlı destek ve çözüm videoları.' },
]

export function WhyFixMatematik() {
  return (
    <section className="py-24">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Neden FixMatematik"
          title="Başarı için ihtiyacınız olan her şey tek platformda"
          description="Canlı derslerden deneme analizine, PDR desteğinden video arşivine kadar eksiksiz bir hazırlık sistemi."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Card className="hover:border-primary/40 h-full transition-all hover:-translate-y-1 hover:shadow-glow">
                <CardContent className="flex flex-col gap-4 pt-6">
                  <span className="bg-accent text-primary flex size-12 items-center justify-center rounded-2xl">
                    <feature.icon className="size-6" />
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-semibold">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
