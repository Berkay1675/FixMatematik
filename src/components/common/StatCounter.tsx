import * as React from 'react'
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'

type StatCounterProps = {
  value: number
  suffix?: string
  prefix?: string
  label: string
}

export function StatCounter({ value, suffix = '', prefix = '', label }: StatCounterProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, { damping: 24, stiffness: 90 })
  const [display, setDisplay] = React.useState(0)

  React.useEffect(() => {
    if (inView) motionValue.set(value)
  }, [inView, motionValue, value])

  React.useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => setDisplay(Math.round(latest)))
    return unsubscribe
  }, [springValue])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center gap-1 text-center"
    >
      <span className="text-3xl font-bold tabular-nums sm:text-4xl">
        {prefix}
        {display.toLocaleString('tr-TR')}
        {suffix}
      </span>
      <span className="text-muted-foreground text-sm">{label}</span>
    </motion.div>
  )
}
