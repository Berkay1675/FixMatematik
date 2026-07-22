import * as React from 'react'
import toast from 'react-hot-toast'
import { BellRing, Pencil, Plus, Trash2 } from 'lucide-react'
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
import { useAnnouncements, useDeleteAnnouncement } from '@/hooks/useAnnouncements'
import { formatDateTime } from '@/utils/formatters'
import { SITE } from '@/constants/site'
import { AnnouncementFormDialog } from '@/features/admin/announcements/components/AnnouncementFormDialog'
import type { AnnouncementRow } from '@/types/database'

export default function AnnouncementsAdminPage() {
  const { data: announcements, isLoading, isError, refetch } = useAnnouncements()
  const deleteMutation = useDeleteAnnouncement()

  const [formOpen, setFormOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<AnnouncementRow | null>(null)
  const [deleteTarget, setDeleteTarget] = React.useState<AnnouncementRow | null>(null)

  async function handleDelete() {
    if (!deleteTarget) return
    try {
      await deleteMutation.mutateAsync(deleteTarget.id)
      toast.success('Duyuru silindi.')
      setDeleteTarget(null)
    } catch {
      toast.error('Duyuru silinemedi.')
    }
  }

  return (
    <>
      <Seo title={`Duyurular | ${SITE.name} Admin`} description="Öğrenci duyurularını yönetin." />
      <Container className="flex flex-col gap-6 py-8">
        <AdminPageHeader
          title="Duyurular"
          description="Öğrenci paneli duyurularını yönetin."
          action={
            <Button
              onClick={() => {
                setEditing(null)
                setFormOpen(true)
              }}
            >
              <Plus className="size-4" />
              Yeni Duyuru
            </Button>
          }
        />

        {isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : isLoading ? (
          <Skeleton className="h-64 w-full" />
        ) : !announcements?.length ? (
          <EmptyState icon={BellRing} title="Henüz duyuru yok" />
        ) : (
          <div className="border-border/60 overflow-hidden rounded-2xl border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Başlık</TableHead>
                  <TableHead>Durum</TableHead>
                  <TableHead>Tarih</TableHead>
                  <TableHead className="text-right">İşlemler</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {announcements.map((announcement) => (
                  <TableRow key={announcement.id}>
                    <TableCell className="max-w-xs truncate font-medium">{announcement.title}</TableCell>
                    <TableCell>{announcement.is_pinned ? <Badge variant="accent">Sabitlenmiş</Badge> : '—'}</TableCell>
                    <TableCell className="text-muted-foreground text-sm">{formatDateTime(announcement.published_at)}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          setEditing(announcement)
                          setFormOpen(true)
                        }}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(announcement)}>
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

      <AnnouncementFormDialog open={formOpen} onOpenChange={setFormOpen} initialData={editing} />
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Duyuruyu sil"
        description={`"${deleteTarget?.title}" duyurusunu silmek istediğinize emin misiniz?`}
        isPending={deleteMutation.isPending}
        onConfirm={handleDelete}
      />
    </>
  )
}
