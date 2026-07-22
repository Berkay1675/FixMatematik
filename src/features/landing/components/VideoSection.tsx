import { Container } from '@/components/common/Container'
import { SectionHeading } from '@/components/common/SectionHeading'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Skeleton } from '@/components/ui/skeleton'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel'
import { useVideos } from '@/hooks/useVideos'
import { VideoCard } from '@/features/videos/components/VideoCard'

export function VideoSection() {
  const { data: videos, isLoading, isError, refetch } = useVideos()

  return (
    <section className="py-24">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Neden FixMatematik"
          title="Sistemimizi videolarla keşfedin"
          description="Canlı derslerden gerçek kesitler ve öğrenci deneyimleriyle FixMatematik'i daha yakından tanıyın."
        />

        {isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : isLoading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="aspect-video w-full" />
            ))}
          </div>
        ) : !videos?.length ? (
          <EmptyState title="Henüz video eklenmedi" description="Yakında burada yer alacak." />
        ) : (
          <Carousel opts={{ align: 'start', loop: false }}>
            <CarouselContent>
              {videos.map((video) => (
                <CarouselItem key={video.id} className="sm:basis-1/2 lg:basis-1/3">
                  <VideoCard video={video} />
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
