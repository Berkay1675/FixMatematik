import * as React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { cn } from '@/utils/cn'
import { formatDate } from '@/utils/formatters'

function useCountdown(dateStr: string | null | undefined) {
  const target = dateStr ? new Date(`${dateStr}T00:00:00`).getTime() : null
  const [, forceTick] = React.useState(0)

  React.useEffect(() => {
    if (!target) return
    const id = window.setInterval(() => forceTick((t) => t + 1), 1000)
    return () => window.clearInterval(id)
  }, [target])

  if (target === null) return null

  const diff = target - new Date().getTime()
  const isPast = diff <= 0
  const abs = Math.max(0, diff)

  return {
    days: Math.floor(abs / 86400000),
    hours: Math.floor((abs % 86400000) / 3600000),
    minutes: Math.floor((abs % 3600000) / 60000),
    seconds: Math.floor((abs % 60000) / 1000),
    isPast,
  }
}

type ExamCountdownCardProps = {
  label: string
  fullName: string
  date: string
  gradientClass: string
}

function ExamCountdownCard({ label, fullName, date, gradientClass }: ExamCountdownCardProps) {
  const countdown = useCountdown(date)
  if (!countdown) return null

  const units = [
    { value: countdown.days, label: 'Gün' },
    { value: countdown.hours, label: 'Saat' },
    { value: countdown.minutes, label: 'Dakika' },
    { value: countdown.seconds, label: 'Saniye' },
  ]

  return (
    <div className={cn('relative overflow-hidden rounded-3xl p-6 text-white shadow-glow', gradientClass)}>
      <div aria-hidden className="bg-grid absolute inset-0 opacity-[0.15]" />
      <div aria-hidden className="absolute -top-16 -right-16 size-48 rounded-full bg-white/15 blur-3xl" />
      <div aria-hidden className="absolute -bottom-20 -left-10 size-40 rounded-full bg-white/10 blur-3xl" />

      <div className="relative flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-white/70 uppercase">{fullName}</p>
            <h3 className="text-2xl font-bold tracking-tight">{label}</h3>
          </div>
          <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-white/15">
            <GraduationCap className="size-5" />
          </span>
        </div>

        {countdown.isPast ? (
          <p className="text-lg font-semibold">Sınav günü geldi, bol şans! 🎉</p>
        ) : (
          <div className="grid grid-cols-4 gap-2">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="flex flex-col items-center gap-1 overflow-hidden rounded-2xl bg-white/15 py-3 backdrop-blur-sm"
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={unit.value}
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -10, opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="font-mono text-2xl font-bold tabular-nums sm:text-3xl"
                  >
                    {String(unit.value).padStart(2, '0')}
                  </motion.span>
                </AnimatePresence>
                <span className="text-[10px] font-medium tracking-wide text-white/70 uppercase">{unit.label}</span>
              </div>
            ))}
          </div>
        )}

        <p className="text-xs text-white/70">{formatDate(date)}</p>
      </div>
    </div>
  )
}

type ExamCountdownProps = {
  lgsDate: string | null
  yksDate: string | null
}

export function ExamCountdown({ lgsDate, yksDate }: ExamCountdownProps) {
  const cards = [
    lgsDate
      ? {
          id: 'lgs',
          label: 'LGS',
          fullName: 'Liseye Geçiş Sınavı',
          date: lgsDate,
          gradientClass: 'bg-gradient-to-br from-primary to-blue-400',
        }
      : null,
    yksDate
      ? {
          id: 'yks',
          label: 'YKS',
          fullName: 'Yükseköğretim Kurumları Sınavı',
          date: yksDate,
          gradientClass: 'bg-gradient-to-br from-amber-500 to-orange-400',
        }
      : null,
  ].filter((card): card is NonNullable<typeof card> => card !== null)

  if (!cards.length) return null

  return (
    <div className={cn('grid grid-cols-1 gap-4', cards.length > 1 && 'sm:grid-cols-2')}>
      {cards.map((card) => (
        <ExamCountdownCard key={card.id} {...card} />
      ))}
    </div>
  )
}
