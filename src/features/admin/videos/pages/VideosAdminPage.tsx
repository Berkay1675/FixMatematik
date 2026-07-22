import * as React from 'react'
import toast from 'react-hot-toast'
import { Pencil, Plus, Trash2, Video as VideoIcon } from 'lucide-react'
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
import { useAllVideosAdmin, useDeleteVideo } from '@/hooks/useVideos'
import { SITE } from '@/constants/site'
import { VideoFormDialog } from '@/features/admin/videos/components/VideoFormDialog'
import type { VideoRow } from '@/types/database'

export default function VideosAdminPage() {
  const { data: videos, isLoading, isError, refetch } = useAllVideosAdmin()
  const deleteMutation = useDeleteVideo()

  const [formOpen, setFormOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<VideoRow | null>(null)
  const [deleteTarget, setDeleteTarget] = React.useState<VideoRow | null>(null)

  async function handleDelete() {
    if (!deleteTarget) return
    try {
      await deleteMutation.mutateAsync(deleteTarget.id)
      toast.success('Video silindi.')
      setDeleteTarget(null)
    } catch {
      toast.error('Video silinemedi.')
    }
  }

  return (
    <>
      <Seo title={`Videolar | ${SITE.name} Admin`} description="Videoları yönetin." />
      <Container className="flex flex-col gap-6 py-8">
        <AdminPageHeader
          title="Videolar"
          description="Ana sayfadaki video arşivini yönetin."
          action={
            <Button
              onClick={() => {
                setEditing(null)
                setFormOpen(true)
              }}
            >
              <Plus className="size-4" />
              Yeni Video
            </Button>
          }
        />

        {isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : isLoading ? (
          <Skeleton className="h-64 w-full" />
        ) : !videos?.length ? (
          <EmptyState icon={VideoIcon} title="Henüz video yok" />
        ) : (
          <div className="border-border/60 overflow-hidden rounded-2xl border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Başlık</TableHead>
                  <TableHead>YouTube ID</TableHead>
                  <TableHead>Durum</TableHead>
                  <TableHead>Sıra</TableHead>
                  <TableHead className="text-right">İşlemler</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {videos.map((video) => (
                  <TableRow key={video.id}>
                    <TableCell className="font-medium">{video.title}</TableCell>
                    <TableCell className="text-muted-foreground">{video.youtube_id}</TableCell>
                    <TableCell>{video.is_active ? <Badge variant="success">Aktif</Badge> : <Badge variant="outline">Pasif</Badge>}</TableCell>
                    <TableCell>{video.sort_order}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          setEditing(video)
                          setFormOpen(true)
                        }}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(video)}>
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

      <VideoFormDialog open={formOpen} onOpenChange={setFormOpen} initialData={editing} />
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Videoyu sil"
        description={`"${deleteTarget?.title}" videosunu silmek istediğinize emin misiniz?`}
        isPending={deleteMutation.isPending}
        onConfirm={handleDelete}
      />
    </>
  )
}
