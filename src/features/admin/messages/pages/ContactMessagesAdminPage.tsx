import * as React from 'react'
import { Mail } from 'lucide-react'
import { AdminPageHeader } from '@/components/admin/AdminPageHeader'
import { Container } from '@/components/common/Container'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Seo } from '@/components/common/Seo'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useAllContactMessagesAdmin } from '@/hooks/useContactMessages'
import { formatDateTime } from '@/utils/formatters'
import { SITE } from '@/constants/site'
import { MessageDetailDialog } from '@/features/admin/messages/components/MessageDetailDialog'
import { cn } from '@/utils/cn'
import type { ContactMessageRow } from '@/types/database'

export default function ContactMessagesAdminPage() {
  const { data: messages, isLoading, isError, refetch } = useAllContactMessagesAdmin()
  const [selected, setSelected] = React.useState<ContactMessageRow | null>(null)

  return (
    <>
      <Seo title={`Mesajlar | ${SITE.name} Admin`} description="İletişim formu mesajlarını yönetin." />
      <Container className="flex flex-col gap-6 py-8">
        <AdminPageHeader title="Mesajlar" description="İletişim formu üzerinden gelen mesajlar." />

        {isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : isLoading ? (
          <Skeleton className="h-64 w-full" />
        ) : !messages?.length ? (
          <EmptyState icon={Mail} title="Henüz mesaj yok" />
        ) : (
          <div className="border-border/60 overflow-hidden rounded-2xl border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ad</TableHead>
                  <TableHead>Konu</TableHead>
                  <TableHead>Tarih</TableHead>
                  <TableHead>Durum</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {messages.map((message) => (
                  <TableRow
                    key={message.id}
                    className={cn('cursor-pointer', !message.is_read && 'bg-accent/40')}
                    onClick={() => setSelected(message)}
                  >
                    <TableCell className="font-medium">{message.name}</TableCell>
                    <TableCell className="max-w-xs truncate">{message.subject}</TableCell>
                    <TableCell className="text-muted-foreground text-sm">{formatDateTime(message.created_at)}</TableCell>
                    <TableCell>
                      {message.is_read ? <Badge variant="outline">Okundu</Badge> : <Badge variant="accent">Yeni</Badge>}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </Container>

      <MessageDetailDialog
        message={selected}
        onOpenChange={(open) => !open && setSelected(null)}
        onDeleted={() => setSelected(null)}
      />
    </>
  )
}
