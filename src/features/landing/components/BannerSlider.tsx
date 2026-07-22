import * as React from 'react'
import { Link } from 'react-router-dom'
import Autoplay from 'embla-carousel-autoplay'
import { motion } from 'framer-motion'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  useCarousel,
} from '@/components/ui/carousel'
import { useBanners } from '@/hooks/useBanners'
import { cn } from '@/utils/cn'
import type { BannerRow } from '@/types/database'

const isExternalLink = (url: string) => /^https?:\/\//.test(url)

function BannerSlide({ banner }: { banner: BannerRow }) {
  const content = (
    <div className="group relative size-full overflow-hidden">
      <img
        src={banner.image_url}
        alt={banner.title}
        className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
      <div className="relative flex h-full flex-col justify-end gap-2 p-6 sm:p-10 lg:p-14">
        <motion.h3
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl text-2xl font-bold text-balance text-white sm:text-3xl lg:text-4xl"
        >
          {banner.title}
        </motion.h3>
        {banner.subtitle ? (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="max-w-xl text-sm text-white/85 sm:text-base"
          >
            {banner.subtitle}
          </motion.p>
        ) : null}
      </div>
    </div>
  )

  if (!banner.link_url) return content

  if (isExternalLink(banner.link_url)) {
    return (
      <a href={banner.link_url} target="_blank" rel="noreferrer" className="block h-full">
        {content}
      </a>
    )
  }

  return (
    <Link to={banner.link_url} className="block h-full">
      {content}
    </Link>
  )
}

function BannerDots() {
  const { api } = useCarousel()
  const [selected, setSelected] = React.useState(0)
  const [count, setCount] = React.useState(0)

  React.useEffect(() => {
    if (!api) return
    // eslint-disable-next-line react-hooks/set-state-in-effect -- mirrors Embla's imperative scroll state on init
    setCount(api.scrollSnapList().length)
    setSelected(api.selectedScrollSnap())
    const onSelect = () => setSelected(api.selectedScrollSnap())
    api.on('select', onSelect)
    return () => {
      api.off('select', onSelect)
    }
  }, [api])

  if (count <= 1) return null

  return (
    <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
      {Array.from({ length: count }).map((_, index) => (
        <button
          key={index}
          type="button"
          aria-label={`${index + 1}. slayta git`}
          onClick={() => api?.scrollTo(index)}
          className={cn(
            'h-1.5 rounded-full transition-all',
            index === selected ? 'w-6 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/75',
          )}
        />
      ))}
    </div>
  )
}

export function BannerSlider() {
  const { data: banners, isLoading } = useBanners()
  const [plugins] = React.useState(() => [Autoplay({ delay: 5500, stopOnInteraction: false, stopOnMouseEnter: true })])

  if (isLoading) {
    return (
      <div className="py-3 sm:py-5">
        <div className="mx-auto max-w-7xl px-0 sm:px-6 lg:px-8">
          <Skeleton className="h-64 w-full rounded-none sm:h-80 sm:rounded-3xl lg:h-96 xl:h-[28rem]" />
        </div>
      </div>
    )
  }

  // Decorative marketing content — if it fails to load or nothing is
  // published, fail silently rather than showing an error box on the homepage.
  if (!banners?.length) return null

  return (
    <section className="py-3 sm:py-5">
      <div className="mx-auto max-w-7xl px-0 sm:px-6 lg:px-8">
        <Carousel
          opts={{ loop: true }}
          plugins={plugins}
          className="group/slider relative overflow-hidden shadow-glow sm:rounded-3xl"
        >
          <CarouselContent className="ml-0">
            {banners.map((banner) => (
              <CarouselItem
                key={banner.id}
                className="h-64 pl-0 sm:h-80 lg:h-96 xl:h-[28rem]"
              >
                <BannerSlide banner={banner} />
              </CarouselItem>
            ))}
          </CarouselContent>

          {banners.length > 1 ? (
            <>
              <CarouselPrevious className="absolute top-1/2 left-4 z-10 -translate-y-1/2 border-none bg-white/90 text-foreground opacity-0 transition-opacity hover:bg-white group-hover/slider:opacity-100" />
              <CarouselNext className="absolute top-1/2 right-4 z-10 -translate-y-1/2 border-none bg-white/90 text-foreground opacity-0 transition-opacity hover:bg-white group-hover/slider:opacity-100" />
            </>
          ) : null}

          <BannerDots />
        </Carousel>
      </div>
    </section>
  )
}
