import { cn } from '@/utils/cn'

export function Logo({ className }: { className?: string }) {
  return (
    <img
      src="/logo-icon.png"
      alt="FixMatematik"
      className={cn('shadow-soft shrink-0 rounded-2xl object-contain', className)}
    />
  )
}
