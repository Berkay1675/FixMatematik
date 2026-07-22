import * as React from 'react'
import toast from 'react-hot-toast'
import { GalleryHorizontal, Pencil, Plus, Trash2 } from 'lucide-react'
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
import { useAllBannersAdmin, useDeleteBanner } from '@/hooks/useBanners'
import { deleteBannerImage } from '@/services/supabase/storage'
import { SITE } from '@/constants/site'
import { BannerFormDialog } from '@/features/admin/banners/components/BannerFormDialog'
import type { BannerRow } from '@/types/database'

export default function BannersAdminPage() {
  const { data: banners, isLoading, isError, refetch } = useAllBannersAdmin()
  const deleteMutation = useDeleteBanner()

  const [formOpen, setFormOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<BannerRow | null>(null)
  const [deleteTarget, setDeleteTarget] = React.useState<BannerRow | null>(null)

  async function handleDelete() {
    if (!deleteTarget) return
    try {
      await deleteMutation.mutateAsync(deleteTarget.id)
      void deleteBannerImage(deleteTarget.image_url)
      toast.success('Banner silindi.')
      setDeleteTarget(null)
    } catch {
      toast.error('Banner silinemedi.')
    }
  }

  return (
    <>
      <Seo title={`Bannerlar | ${SITE.name} Admin`} description="Ana sayfa banner slider'ını yönetin." />
      <Container className="flex flex-col gap-6 py-8">
        <AdminPageHeader
          title="Bannerlar"
          description="Ana sayfada, menünün hemen altında görünen banner slider'ını yönetin."
          action={
            <Button
              onClick={() => {
                setEditing(null)
                setFormOpen(true)
              }}
            >
              <Plus className="size-4" />
              Yeni Banner
            </Button>
          }
        />

        {isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : isLoading ? (
          <Skeleton className="h-64 w-full" />
        ) : !banners?.length ? (
          <EmptyState icon={GalleryHorizontal} title="Henüz banner yok" description="İlk bannerı oluşturarak başlayın." />
        ) : (
          <div className="border-border/60 overflow-hidden rounded-2xl border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Görsel</TableHead>
                  <TableHead>Başlık</TableHead>
                  <TableHead>Durum</TableHead>
                  <TableHead>Sıra</TableHead>
                  <TableHead className="text-right">İşlemler</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {banners.map((banner) => (
                  <TableRow key={banner.id}>
                    <TableCell>
                      <img
                        src={banner.image_url}
                        alt={banner.title}
                        className="border-border/60 h-12 w-24 rounded-lg border object-cover"
                      />
                    </TableCell>
                    <TableCell className="max-w-xs truncate font-medium">{banner.title}</TableCell>
                    <TableCell>{banner.is_active ? <Badge variant="success">Aktif</Badge> : <Badge variant="outline">Pasif</Badge>}</TableCell>
                    <TableCell>{banner.sort_order}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          setEditing(banner)
                          setFormOpen(true)
                        }}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(banner)}>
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

      <BannerFormDialog open={formOpen} onOpenChange={setFormOpen} initialData={editing} />
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Bannerı sil"
        description={`"${deleteTarget?.title}" bannerını silmek istediğinize emin misiniz?`}
        isPending={deleteMutation.isPending}
        onConfirm={handleDelete}
      />
    </>
  )
}
