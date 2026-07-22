import * as React from 'react'
import toast from 'react-hot-toast'
import { ClipboardList, Pencil, Plus, Trash2 } from 'lucide-react'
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
import { useAllHomeworkAdmin, useDeleteHomework } from '@/hooks/useHomework'
import { formatDateTime } from '@/utils/formatters'
import { SITE } from '@/constants/site'
import { HomeworkFormDialog } from '@/features/admin/homework/components/HomeworkFormDialog'
import type { HomeworkRow } from '@/types/database'

export default function HomeworkAdminPage() {
  const { data: homework, isLoading, isError, refetch } = useAllHomeworkAdmin()
  const deleteMutation = useDeleteHomework()

  const [formOpen, setFormOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<HomeworkRow | null>(null)
  const [deleteTarget, setDeleteTarget] = React.useState<HomeworkRow | null>(null)

  async function handleDelete() {
    if (!deleteTarget) return
    try {
      await deleteMutation.mutateAsync(deleteTarget.id)
      toast.success('Ödev silindi.')
      setDeleteTarget(null)
    } catch {
      toast.error('Ödev silinemedi.')
    }
  }

  return (
    <>
      <Seo title={`Ödevler | ${SITE.name} Admin`} description="Öğrenci ödevlerini yönetin." />
      <Container className="flex flex-col gap-6 py-8">
        <AdminPageHeader
          title="Ödevler"
          description="Öğrenci panelindeki ödev ödevlerini yönetin."
          action={
            <Button
              onClick={() => {
                setEditing(null)
                setFormOpen(true)
              }}
            >
              <Plus className="size-4" />
              Yeni Ödev
            </Button>
          }
        />

        {isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : isLoading ? (
          <Skeleton className="h-64 w-full" />
        ) : !homework?.length ? (
          <EmptyState icon={ClipboardList} title="Henüz ödev yok" />
        ) : (
          <div className="border-border/60 overflow-hidden rounded-2xl border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Başlık</TableHead>
                  <TableHead>Son Tarih</TableHead>
                  <TableHead>Durum</TableHead>
                  <TableHead className="text-right">İşlemler</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {homework.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="max-w-xs truncate font-medium">{item.title}</TableCell>
                    <TableCell className="text-muted-foreground text-sm">{formatDateTime(item.due_date)}</TableCell>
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

      <HomeworkFormDialog open={formOpen} onOpenChange={setFormOpen} initialData={editing} />
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Ödevi sil"
        description={`"${deleteTarget?.title}" ödevini silmek istediğinize emin misiniz?`}
        isPending={deleteMutation.isPending}
        onConfirm={handleDelete}
      />
    </>
  )
}
