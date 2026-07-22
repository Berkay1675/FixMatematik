import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, Lightbulb, PenTool, PhoneCall, Sigma, Sparkles, Video } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { GradientBackdrop } from '@/components/common/GradientBackdrop'
import { StatCounter } from '@/components/common/StatCounter'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/constants/routes'
import { useSiteSettings } from '@/hooks/useSiteSettings'

const NET_TREND = [38, 52, 46, 64, 58, 78, 92]

type OrbitIconProps = {
  icon: LucideIcon
  radius: number
  duration: number
  delay?: number
  reverse?: boolean
}

function OrbitIcon({ icon: Icon, radius, duration, delay = 0, reverse = false }: OrbitIconProps) {
  const angle = reverse ? -360 : 360
  return (
    <motion.div
      className="absolute top-1/2 left-1/2 size-0"
      animate={{ rotate: angle }}
      transition={{ duration, delay, repeat: Infinity, ease: 'linear' }}
    >
      <div style={{ transform: `translate(${radius}px, -50%)` }} className="absolute top-0 left-0">
        <motion.div
          animate={{ rotate: -angle }}
          transition={{ duration, delay, repeat: Infinity, ease: 'linear' }}
          className="border-border/60 bg-card flex size-11 items-center justify-center rounded-2xl border shadow-glow"
        >
          <Icon className="text-primary size-5" />
        </motion.div>
      </div>
    </motion.div>
  )
}

function OrbitVisual() {
  return (
    <div className="relative flex flex-1 items-center justify-center">
      <div aria-hidden className="border-border/50 absolute size-54 rounded-full border" />
      <div aria-hidden className="border-border/40 absolute size-76 rounded-full border border-dashed" />

      {[
        { top: '15%', left: '12%', size: 6, duration: 3.4 },
        { top: '70%', left: '85%', size: 5, duration: 4.1 },
        { top: '82%', left: '20%', size: 4, duration: 3.8 },
        { top: '10%', left: '80%', size: 5, duration: 4.6 },
      ].map((dot, index) => (
        <motion.span
          key={index}
          aria-hidden
          animate={{ opacity: [0.2, 0.8, 0.2], scale: [1, 1.3, 1] }}
          transition={{ duration: dot.duration, repeat: Infinity, ease: 'easeInOut' }}
          className="bg-primary/60 absolute rounded-full"
          style={{ top: dot.top, left: dot.left, width: dot.size, height: dot.size }}
        />
      ))}

      <OrbitIcon icon={BookOpen} radius={108} duration={9} />
      <OrbitIcon icon={PenTool} radius={108} duration={9} delay={-4.5} />
      <OrbitIcon icon={Lightbulb} radius={152} duration={15} reverse />

      <motion.div
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="from-primary relative flex size-20 items-center justify-center rounded-full bg-gradient-to-br to-blue-400 shadow-glow"
      >
        <span aria-hidden className="bg-primary/40 absolute inset-0 rounded-full blur-xl" />
        <Sigma className="relative size-8 text-white" />
      </motion.div>
    </div>
  )
}

export function Hero() {
  const { data: settings } = useSiteSettings()

  const headline = settings?.hero_headline ?? 'Yeni Nesil Canlı Matematik Ekosistemi'
  const subtitle =
    settings?.hero_subtitle ??
    'Butik sınıflarda canlı ders, gerçek seviye analizi, uzman PDR desteği ve eksiksiz hazırlık sistemi.'

  return (
    <section className="relative overflow-hidden pt-16 pb-24 sm:pt-24 sm:pb-32">
      <GradientBackdrop />
      <Container className="grid items-center gap-16 lg:grid-cols-2">
        <div className="flex flex-col items-start gap-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-accent text-accent-foreground inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium"
          >
            <Sparkles className="size-4" />
            LGS &amp; YKS 2027 kayıtları açıldı
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            <span className="text-gradient">{headline}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-muted-foreground max-w-xl text-lg leading-relaxed"
          >
            {subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <Button size="lg" asChild>
              <Link to={ROUTES.packages}>
                Hemen Başla
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href={`tel:${settings?.phone ?? '+905550000000'}`}>
                <PhoneCall className="size-4" />
                Sizi Arayalım
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid w-full grid-cols-2 gap-4 border-t border-border/60 pt-8"
          >
            <StatCounter value={settings?.stat_students ?? 12000} suffix="+" label="Mutlu Öğrenci" />
            <StatCounter value={settings?.stat_satisfaction ?? 98} suffix="%" label="Memnuniyet" />
          </motion.div>
        </div>

        <div className="relative hidden lg:block">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="border-border/60 from-card to-accent/50 dark:to-accent/15 relative aspect-4/5 w-full overflow-hidden rounded-[2.5rem] border bg-gradient-to-br p-7 shadow-glow"
          >
            <div aria-hidden className="bg-primary/25 absolute -top-16 -right-16 size-56 rounded-full blur-3xl" />
            <div aria-hidden className="absolute -bottom-20 -left-16 size-56 rounded-full bg-blue-300/25 blur-3xl dark:bg-blue-500/10" />

            <div className="relative flex h-full flex-col gap-6">
              <div className="flex items-center justify-between">
                <span className="bg-destructive/10 text-destructive inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold">
                  <span className="relative flex size-2">
                    <span className="bg-destructive/60 absolute inline-flex size-full animate-ping rounded-full" />
                    <span className="bg-destructive relative inline-flex size-2 rounded-full" />
                  </span>
                  CANLI DERS
                </span>
                <div className="flex -space-x-2">
                  {['EY', 'MK', 'AD'].map((initials) => (
                    <span
                      key={initials}
                      className="border-card bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-full border-2 text-[11px] font-semibold"
                    >
                      {initials}
                    </span>
                  ))}
                  <span className="border-card bg-secondary text-muted-foreground flex size-8 items-center justify-center rounded-full border-2 text-[11px] font-semibold">
                    +9
                  </span>
                </div>
              </div>

              <OrbitVisual />

              <div className="border-border/60 bg-card/70 mt-auto flex flex-col gap-3 rounded-2xl border p-4 backdrop-blur">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold">Net Gelişimi</span>
                  <span className="text-success text-xs font-semibold">+14 net</span>
                </div>
                <div className="flex h-20 items-end justify-between">
                  {NET_TREND.map((value, index) => (
                    <motion.span
                      key={index}
                      initial={{ height: 0 }}
                      animate={{ height: `${value}%` }}
                      transition={{ duration: 0.6, delay: 0.4 + index * 0.06, ease: 'easeOut' }}
                      className={
                        index === NET_TREND.length - 1
                          ? 'bg-primary w-3 rounded-t-md'
                          : 'bg-primary/25 w-3 rounded-t-md'
                      }
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="bg-card border-border/60 shadow-glow absolute -bottom-8 -right-6 flex items-center gap-3 rounded-2xl border p-4"
          >
            <span className="bg-accent text-primary flex size-10 items-center justify-center rounded-xl">
              <Video className="size-5" />
            </span>
            <div>
              <p className="text-sm font-semibold">Video Arşivi</p>
              <p className="text-muted-foreground text-xs">500+ ders kaydı</p>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
