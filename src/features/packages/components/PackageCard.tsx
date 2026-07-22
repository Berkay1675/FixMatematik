import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, Sparkles } from 'lucide-react'
import { cn } from '@/utils/cn'
import { formatCurrency } from '@/utils/formatters'
import { ROUTES } from '@/constants/routes'
import type { PackageWithFeatures } from '@/types/content'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'

export function PackageCard({ pkg, index = 0 }: { pkg: PackageWithFeatures; index?: number }) {
  const hasCampaign = pkg.campaign_price != null && pkg.campaign_price < pkg.price

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="h-full"
    >
      <Card
        className={cn(
          'relative flex h-full flex-col overflow-hidden transition-all hover:-translate-y-1',
          pkg.is_popular && 'border-primary/60 shadow-glow ring-primary/20 ring-2',
        )}
      >
        {pkg.is_popular ? (
          <div className="bg-primary text-primary-foreground absolute top-0 right-0 flex items-center gap-1 rounded-bl-2xl px-4 py-1.5 text-xs font-semibold">
            <Sparkles className="size-3.5" />
            En Popüler
          </div>
        ) : null}

        <CardHeader className="pt-8">
          {pkg.is_recommended ? (
            <Badge variant="accent" className="mb-2 w-fit">
              Tavsiye Edilen
            </Badge>
          ) : null}
          <h3 className="text-xl font-bold">{pkg.name}</h3>
          <p className="text-muted-foreground text-sm">{pkg.description}</p>
        </CardHeader>

        <CardContent className="flex flex-1 flex-col gap-6">
          <div className="flex items-end gap-2">
            <span className="text-4xl font-bold tracking-tight">{formatCurrency(hasCampaign ? pkg.campaign_price! : pkg.price)}</span>
            <span className="text-muted-foreground mb-1 text-sm">/ {pkg.billing_period}</span>
          </div>
          {hasCampaign ? (
            <span className="text-muted-foreground -mt-4 text-sm line-through">{formatCurrency(pkg.price)}</span>
          ) : null}

          <ul className="flex flex-1 flex-col gap-3">
            {pkg.features.map((feature) => (
              <li key={feature.id} className="flex items-start gap-2.5 text-sm">
                <span className="bg-success/15 text-success mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full">
                  <Check className="size-3.5" />
                </span>
                <span className="text-foreground/90">{feature.label}</span>
              </li>
            ))}
          </ul>
        </CardContent>

        <CardFooter className="flex flex-col gap-3">
          <Button asChild className="w-full" variant={pkg.is_popular ? 'default' : 'outline'} size="lg">
            <Link to={ROUTES.packageDetail(pkg.slug)}>{pkg.cta_label}</Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  )
}
