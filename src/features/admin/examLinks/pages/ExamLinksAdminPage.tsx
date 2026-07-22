import * as React from 'react'
import toast from 'react-hot-toast'
import { Link2, Pencil, Plus, Trash2 } from 'lucide-react'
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
import { useAllExamLinksAdmin, useDeleteExamLink } from '@/hooks/useExamLinks'
import { formatDateTime } from '@/utils/formatters'
import { SITE } from '@/constants/site'
import { ExamLinkFormDialog } from '@/features/admin/examLinks/components/ExamLinkFormDialog'
import type { ExamLinkRow } from '@/types/database'

export default function ExamLinksAdminPage() {
  const { data: examLinks, isLoading, isError, refetch } = useAllExamLinksAdmin()
  const deleteMutation = useDeleteExamLink()

  const [formOpen, setFormOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<ExamLinkRow | null>(null)
  const [deleteTarget, setDeleteTarget] = React.useState<ExamLinkRow | null>(null)

  async function handleDelete() {
    if (!deleteTarget) return
    try {
      await deleteMutation.mutateAsync(deleteTarget.id)
      toast.success('Sınav silindi.')
      setDeleteTarget(null)
    } catch {
      toast.error('Sınav silinemedi.')
    }
  }

  return (
    <>
      <Seo title={`Sınav Bağlantıları | ${SITE.name} Admin`} description="Öğrencilerin erişeceği sınav bağlantılarını yönetin." />
      <Container className="flex flex-col gap-6 py-8">
        <AdminPageHeader
          title="Sınav Bağlantıları"
          description="Öğrenci panelindeki 'Sınavlarım' listesini yönetin."
          action={
            <Button
              onClick={() => {
                setEditing(null)
                setFormOpen(true)
              }}
            >
              <Plus className="size-4" />
              Yeni Sınav
            </Button>
          }
        />

        {isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : isLoading ? (
          <Skeleton className="h-64 w-full" />
        ) : !examLinks?.length ? (
          <EmptyState icon={Link2} title="Henüz sınav eklenmedi" />
        ) : (
          <div className="border-border/60 overflow-hidden rounded-2xl border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Başlık</TableHead>
                  <TableHead>Sınav Tarihi</TableHead>
                  <TableHead>Durum</TableHead>
                  <TableHead className="text-right">İşlemler</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {examLinks.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="max-w-xs truncate font-medium">{item.title}</TableCell>
                    <TableCell className="text-muted-foreground text-sm">{formatDateTime(item.exam_date)}</TableCell>
                    <TableCell>{item.is_active ? <Badge variant="success">Aktif</Badge> : <Badge variant="outline">Pasif</Badge>}</TableCell>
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

      <ExamLinkFormDialog open={formOpen} onOpenChange={setFormOpen} initialData={editing} />
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Sınavı sil"
        description={`"${deleteTarget?.title}" sınavını silmek istediğinize emin misiniz?`}
        isPending={deleteMutation.isPending}
        onConfirm={handleDelete}
      />
    </>
  )
}
