import * as React from 'react'
import toast from 'react-hot-toast'
import { CalendarDays, Pencil, Plus, Trash2 } from 'lucide-react'
import { AdminPageHeader } from '@/components/admin/AdminPageHeader'
import { ConfirmDialog } from '@/components/admin/ConfirmDialog'
import { Container } from '@/components/common/Container'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Seo } from '@/components/common/Seo'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useDeleteLiveSession, useLiveSessions } from '@/hooks/useLiveSessions'
import { formatDateTime } from '@/utils/formatters'
import { SITE } from '@/constants/site'
import { LiveSessionFormDialog } from '@/features/admin/calendar/components/LiveSessionFormDialog'
import type { LiveSessionRow } from '@/types/database'

export default function LiveSessionsAdminPage() {
  const { data: sessions, isLoading, isError, refetch } = useLiveSessions()
  const deleteMutation = useDeleteLiveSession()

  const [formOpen, setFormOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<LiveSessionRow | null>(null)
  const [deleteTarget, setDeleteTarget] = React.useState<LiveSessionRow | null>(null)

  async function handleDelete() {
    if (!deleteTarget) return
    try {
      await deleteMutation.mutateAsync(deleteTarget.id)
      toast.success('Canlı ders silindi.')
      setDeleteTarget(null)
    } catch {
      toast.error('Canlı ders silinemedi.')
    }
  }

  return (
    <>
      <Seo title={`Takvim | ${SITE.name} Admin`} description="Canlı ders takvimini yönetin." />
      <Container className="flex flex-col gap-6 py-8">
        <AdminPageHeader
          title="Takvim"
          description="Canlı ders programını yönetin."
          action={
            <Button
              onClick={() => {
                setEditing(null)
                setFormOpen(true)
              }}
            >
              <Plus className="size-4" />
              Yeni Canlı Ders
            </Button>
          }
        />

        {isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : isLoading ? (
          <Skeleton className="h-64 w-full" />
        ) : !sessions?.length ? (
          <EmptyState icon={CalendarDays} title="Henüz canlı ders planlanmadı" />
        ) : (
          <div className="border-border/60 overflow-hidden rounded-2xl border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Başlık</TableHead>
                  <TableHead>Tarih</TableHead>
                  <TableHead className="text-right">İşlemler</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sessions.map((session) => (
                  <TableRow key={session.id}>
                    <TableCell className="font-medium">{session.title}</TableCell>
                    <TableCell className="text-muted-foreground text-sm">{formatDateTime(session.starts_at)}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          setEditing(session)
                          setFormOpen(true)
                        }}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(session)}>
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

      <LiveSessionFormDialog open={formOpen} onOpenChange={setFormOpen} initialData={editing} />
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Canlı dersi sil"
        description={`"${deleteTarget?.title}" canlı dersini silmek istediğinize emin misiniz?`}
        isPending={deleteMutation.isPending}
        onConfirm={handleDelete}
      />
    </>
  )
}
