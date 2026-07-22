import { Container } from '@/components/common/Container'
import { SectionHeading } from '@/components/common/SectionHeading'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Skeleton } from '@/components/ui/skeleton'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { useFaqItems } from '@/hooks/useFaqItems'

type FaqSectionProps = {
  showHeading?: boolean
}

export function FaqSection({ showHeading = true }: FaqSectionProps) {
  const { data: items, isLoading, isError, refetch } = useFaqItems()

  return (
    <section className="bg-secondary/40 dark:bg-secondary/10 py-24">
      <Container className="mx-auto flex max-w-3xl flex-col gap-14">
        {showHeading ? (
          <SectionHeading
            eyebrow="S.S.S."
            title="Sıkça sorulan sorular"
            description="Aklınıza takılan soruların cevaplarını burada bulabilirsiniz."
          />
        ) : null}

        {isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : isLoading ? (
          <div className="flex flex-col gap-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        ) : !items?.length ? (
          <EmptyState title="Henüz soru eklenmedi" description="Yakında burada yer alacak." />
        ) : (
          <Accordion type="single" collapsible className="flex flex-col gap-3">
            {items.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </Container>
    </section>
  )
}
