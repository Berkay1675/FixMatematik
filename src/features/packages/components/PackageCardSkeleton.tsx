import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

export function PackageCardSkeleton() {
  return (
    <Card>
      <CardHeader className="pt-8">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-4 w-full" />
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <Skeleton className="h-10 w-40" />
        <div className="flex flex-col gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-4 w-full" />
          ))}
        </div>
        <Skeleton className="h-11 w-full" />
      </CardContent>
    </Card>
  )
}
