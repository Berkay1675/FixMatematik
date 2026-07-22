import { Star, User } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { SectionHeading } from '@/components/common/SectionHeading'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Skeleton } from '@/components/ui/skeleton'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel'
import { Card, CardContent } from '@/components/ui/card'
import { useTestimonials } from '@/hooks/useTestimonials'
import { cn } from '@/utils/cn'

export function Testimonials() {
  const { data: testimonials, isLoading, isError, refetch } = useTestimonials()

  return (
    <section className="py-24">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Yorumlar"
          title="Öğrencilerimiz ne diyor?"
          description="FixMatematik ile hedeflerine ulaşan öğrencilerimizin deneyimleri."
        />

        {isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : isLoading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-52 w-full" />
            ))}
          </div>
        ) : !testimonials?.length ? (
          <EmptyState icon={Star} title="Henüz yorum eklenmedi" description="Yakında burada yer alacak." />
        ) : (
          <Carousel opts={{ align: 'start', loop: testimonials.length > 3 }}>
            <CarouselContent>
              {testimonials.map((testimonial) => (
                <CarouselItem key={testimonial.id} className="sm:basis-1/2 lg:basis-1/3">
                  <Card className="h-full">
                    <CardContent className="flex h-full flex-col gap-4 pt-6">
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={cn('size-4', i < testimonial.rating ? 'fill-warning text-warning' : 'text-muted-foreground/30')}
                          />
                        ))}
                      </div>
                      <p className="text-foreground/90 flex-1 text-sm leading-relaxed">"{testimonial.comment}"</p>
                      <div className="flex items-center gap-3 border-t border-border/60 pt-4">
                        <Avatar>
                          {testimonial.photo_url ? <AvatarImage src={testimonial.photo_url} alt={testimonial.name} /> : null}
                          <AvatarFallback>
                            <User className="size-5" />
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-semibold">{testimonial.name}</p>
                          {testimonial.role ? <p className="text-muted-foreground text-xs">{testimonial.role}</p> : null}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="mt-6 flex justify-center gap-3">
              <CarouselPrevious />
              <CarouselNext />
            </div>
          </Carousel>
        )}
      </Container>
    </section>
  )
}
