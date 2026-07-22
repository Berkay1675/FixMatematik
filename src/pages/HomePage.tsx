import { Seo } from '@/components/common/Seo'
import { SITE } from '@/constants/site'
import { BannerSlider } from '@/features/landing/components/BannerSlider'
import { Hero } from '@/features/landing/components/Hero'
import { WhatsAppCallButton } from '@/features/landing/components/WhatsAppCallButton'
import { WhyFixMatematik } from '@/features/landing/components/WhyFixMatematik'
import { PackagesPreview } from '@/features/landing/components/PackagesPreview'
import { VideoSection } from '@/features/landing/components/VideoSection'
import { WhatsAppSection } from '@/features/landing/components/WhatsAppSection'
import { Testimonials } from '@/features/landing/components/Testimonials'
import { FaqSection } from '@/features/landing/components/FaqSection'
import { BlogPreview } from '@/features/landing/components/BlogPreview'
import { CtaBanner } from '@/features/landing/components/CtaBanner'

export default function HomePage() {
  return (
    <>
      <Seo title={`${SITE.name} | ${SITE.tagline}`} description={SITE.description} url={SITE.url} canonical={SITE.url} />
      <WhatsAppCallButton />
      <BannerSlider />
      <Hero />
      <WhyFixMatematik />
      <PackagesPreview />
      <VideoSection />
      <WhatsAppSection />
      <Testimonials />
      <FaqSection />
      <BlogPreview />
      <CtaBanner />
    </>
  )
}
