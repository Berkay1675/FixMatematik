import { cn } from '@/utils/cn'

export function GradientBackdrop({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0 -z-10 overflow-hidden', className)}>
      <div className="bg-primary/25 dark:bg-primary/20 absolute -top-32 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full blur-[120px]" />
      <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-blue-300/30 blur-[110px] dark:bg-blue-500/10" />
      <div className="absolute top-1/3 -right-24 h-72 w-72 rounded-full bg-blue-200/40 blur-[110px] dark:bg-blue-400/10" />
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)] opacity-[0.4] dark:opacity-[0.15]" />
    </div>
  )
}
