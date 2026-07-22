import { Seo } from '@/components/common/Seo'
import { useFaqItems } from '@/hooks/useFaqItems'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/constants/site'
import { FaqSection } from '@/features/landing/components/FaqSection'

export default function FaqPage() {
  const { data: items } = useFaqItems()

  return (
    <>
      <Seo
        title={`Sıkça Sorulan Sorular | ${SITE.name}`}
        description="FixMatematik hakkında merak ettiğiniz her şey."
        canonical={`${SITE.url}${ROUTES.faq}`}
        jsonLd={
          items?.length
            ? {
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: items.map((item) => ({
                  '@type': 'Question',
                  name: item.question,
                  acceptedAnswer: { '@type': 'Answer', text: item.answer },
                })),
              }
            : undefined
        }
      />
      <FaqSection />
    </>
  )
}
