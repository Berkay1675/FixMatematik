import * as React from 'react'
import toast from 'react-hot-toast'
import { MessageCircle, Pencil, Plus, Trash2 } from 'lucide-react'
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
import { useAllWhatsappGroupsAdmin, useDeleteWhatsappGroup } from '@/hooks/useWhatsappGroups'
import { SITE } from '@/constants/site'
import { WhatsappGroupFormDialog } from '@/features/admin/whatsapp/components/WhatsappGroupFormDialog'
import type { WhatsappGroupRow } from '@/types/database'

export default function WhatsappAdminPage() {
  const { data: groups, isLoading, isError, refetch } = useAllWhatsappGroupsAdmin()
  const deleteMutation = useDeleteWhatsappGroup()

  const [formOpen, setFormOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<WhatsappGroupRow | null>(null)
  const [deleteTarget, setDeleteTarget] = React.useState<WhatsappGroupRow | null>(null)

  async function handleDelete() {
    if (!deleteTarget) return
    try {
      await deleteMutation.mutateAsync(deleteTarget.id)
      toast.success('Grup silindi.')
      setDeleteTarget(null)
    } catch {
      toast.error('Grup silinemedi.')
    }
  }

  return (
    <>
      <Seo title={`WhatsApp Grupları | ${SITE.name} Admin`} description="WhatsApp gruplarını yönetin." />
      <Container className="flex flex-col gap-6 py-8">
        <AdminPageHeader
          title="WhatsApp Grupları"
          description="Ücretsiz WhatsApp gruplarını yönetin."
          action={
            <Button
              onClick={() => {
                setEditing(null)
                setFormOpen(true)
              }}
            >
              <Plus className="size-4" />
              Yeni Grup
            </Button>
          }
        />

        {isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : isLoading ? (
          <Skeleton className="h-64 w-full" />
        ) : !groups?.length ? (
          <EmptyState icon={MessageCircle} title="Henüz grup yok" />
        ) : (
          <div className="border-border/60 overflow-hidden rounded-2xl border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Başlık</TableHead>
                  <TableHead>Durum</TableHead>
                  <TableHead>Sıra</TableHead>
                  <TableHead className="text-right">İşlemler</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {groups.map((group) => (
                  <TableRow key={group.id}>
                    <TableCell className="font-medium">{group.title}</TableCell>
                    <TableCell>{group.is_active ? <Badge variant="success">Aktif</Badge> : <Badge variant="outline">Pasif</Badge>}</TableCell>
                    <TableCell>{group.sort_order}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          setEditing(group)
                          setFormOpen(true)
                        }}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(group)}>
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

      <WhatsappGroupFormDialog open={formOpen} onOpenChange={setFormOpen} initialData={editing} />
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Grubu sil"
        description={`"${deleteTarget?.title}" grubunu silmek istediğinize emin misiniz?`}
        isPending={deleteMutation.isPending}
        onConfirm={handleDelete}
      />
    </>
  )
}
