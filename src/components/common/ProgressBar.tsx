import { cn } from '@/utils/cn'

export function ProgressBar({ value, className }: { value: number; className?: string }) {
  const clamped = Math.min(100, Math.max(0, value))
  return (
    <div className={cn('bg-secondary h-2 w-full overflow-hidden rounded-full', className)}>
      <div className="bg-primary h-full rounded-full transition-all duration-500" style={{ width: `${clamped}%` }} />
    </div>
  )
}
