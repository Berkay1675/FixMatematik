import * as React from 'react'
import toast from 'react-hot-toast'
import { HelpCircle, Pencil, Plus, Trash2 } from 'lucide-react'
import { AdminPageHeader } from '@/components/admin/AdminPageHeader'
import { ConfirmDialog } from '@/components/admin/ConfirmDialog'
import { Container } from '@/components/common/Container'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Seo } from '@/components/common/Seo'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useAllFaqItemsAdmin, useDeleteFaqItem } from '@/hooks/useFaqItems'
import { SITE } from '@/constants/site'
import { FaqFormDialog } from '@/features/admin/faq/components/FaqFormDialog'
import type { FaqItemRow } from '@/types/database'

export default function FaqAdminPage() {
  const { data: items, isLoading, isError, refetch } = useAllFaqItemsAdmin()
  const deleteMutation = useDeleteFaqItem()

  const [formOpen, setFormOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<FaqItemRow | null>(null)
  const [deleteTarget, setDeleteTarget] = React.useState<FaqItemRow | null>(null)

  async function handleDelete() {
    if (!deleteTarget) return
    try {
      await deleteMutation.mutateAsync(deleteTarget.id)
      toast.success('Soru silindi.')
      setDeleteTarget(null)
    } catch {
      toast.error('Soru silinemedi.')
    }
  }

  return (
    <>
      <Seo title={`S.S.S. | ${SITE.name} Admin`} description="Sıkça sorulan soruları yönetin." />
      <Container className="flex flex-col gap-6 py-8">
        <AdminPageHeader
          title="Sıkça Sorulan Sorular"
          description="S.S.S. bölümünü yönetin."
          action={
            <Button
              onClick={() => {
                setEditing(null)
                setFormOpen(true)
              }}
            >
              <Plus className="size-4" />
              Yeni Soru
            </Button>
          }
        />

        {isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : isLoading ? (
          <Skeleton className="h-64 w-full" />
        ) : !items?.length ? (
          <EmptyState icon={HelpCircle} title="Henüz soru yok" />
        ) : (
          <div className="border-border/60 overflow-hidden rounded-2xl border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Soru</TableHead>
                  <TableHead>Durum</TableHead>
                  <TableHead>Sıra</TableHead>
                  <TableHead className="text-right">İşlemler</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="max-w-md truncate font-medium">{item.question}</TableCell>
                    <TableCell>{item.is_active ? <Badge variant="success">Aktif</Badge> : <Badge variant="outline">Pasif</Badge>}</TableCell>
                    <TableCell>{item.sort_order}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          setEditing(item)
                          setFormOpen(true)
                        }}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(item)}>
                        <Trash2 className="text-destructive size-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </Container>

      <FaqFormDialog open={formOpen} onOpenChange={setFormOpen} initialData={editing} />
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Soruyu sil"
        description="Bu soruyu silmek istediğinize emin misiniz?"
        isPending={deleteMutation.isPending}
        onConfirm={handleDelete}
      />
    </>
  )
}
