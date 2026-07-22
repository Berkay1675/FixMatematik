import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { SectionHeading } from '@/components/common/SectionHeading'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Skeleton } from '@/components/ui/skeleton'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useWhatsappGroups } from '@/hooks/useWhatsappGroups'

export function WhatsAppSection() {
  const { data: groups, isLoading, isError, refetch } = useWhatsappGroups()

  return (
    <section className="relative overflow-hidden py-24">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Topluluk"
          title="Ücretsiz WhatsApp Grupları"
          description="Sınıf ve sınav dönemine özel ücretsiz WhatsApp gruplarımıza katılın, güncel duyuruları kaçırmayın."
        />

        {isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : isLoading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-56 w-full" />
            ))}
          </div>
        ) : !groups?.length ? (
          <EmptyState icon={MessageCircle} title="Henüz grup eklenmedi" description="Yakında burada yer alacak." />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {groups.map((group, index) => (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
              >
                <Card className="h-full text-center transition-all hover:-translate-y-1 hover:shadow-glow">
                  <CardContent className="flex h-full flex-col items-center gap-4 pt-8">
                    <span className="flex size-14 items-center justify-center rounded-2xl bg-[#25D366]/15 text-[#25D366]">
                      <MessageCircle className="size-7" />
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="font-semibold">{group.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{group.description}</p>
                    </div>
                    <Button asChild className="mt-auto w-full bg-[#25D366] text-white hover:bg-[#1fb855]">
                      <a href={group.join_url} target="_blank" rel="noreferrer">
                        Gruba Katıl
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </Container>
    </section>
  )
}
