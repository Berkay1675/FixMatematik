import * as React from 'react'
import toast from 'react-hot-toast'
import { Package, Pencil, Plus, Trash2 } from 'lucide-react'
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
import { useAllPackagesAdmin, useDeletePackage } from '@/hooks/usePackages'
import { formatCurrency } from '@/utils/formatters'
import { SITE } from '@/constants/site'
import { PackageFormDialog } from '@/features/admin/packages/components/PackageFormDialog'
import type { PackageWithFeatures } from '@/types/content'

export default function PackagesAdminPage() {
  const { data: packages, isLoading, isError, refetch } = useAllPackagesAdmin()
  const deleteMutation = useDeletePackage()

  const [formOpen, setFormOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<PackageWithFeatures | null>(null)
  const [deleteTarget, setDeleteTarget] = React.useState<PackageWithFeatures | null>(null)

  function openCreate() {
    setEditing(null)
    setFormOpen(true)
  }

  function openEdit(pkg: PackageWithFeatures) {
    setEditing(pkg)
    setFormOpen(true)
  }

  async function handleDelete() {
    if (!deleteTarget) return
    try {
      await deleteMutation.mutateAsync(deleteTarget.id)
      toast.success('Paket silindi.')
      setDeleteTarget(null)
    } catch {
      toast.error('Paket silinemedi.')
    }
  }

  return (
    <>
      <Seo title={`Paketler | ${SITE.name} Admin`} description="Paketleri yönetin." />
      <Container className="flex flex-col gap-6 py-8">
        <AdminPageHeader
          title="Paketler"
          description="Fiyatlandırma paketlerini ve özelliklerini yönetin."
          action={
            <Button onClick={openCreate}>
              <Plus className="size-4" />
              Yeni Paket
            </Button>
          }
        />

        {isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : isLoading ? (
          <Skeleton className="h-64 w-full" />
        ) : !packages?.length ? (
          <EmptyState icon={Package} title="Henüz paket yok" description="İlk paketi oluşturarak başlayın." />
        ) : (
          <div className="border-border/60 overflow-hidden rounded-2xl border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ad</TableHead>
                  <TableHead>Fiyat</TableHead>
                  <TableHead>Durum</TableHead>
                  <TableHead>Sıra</TableHead>
                  <TableHead className="text-right">İşlemler</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {packages.map((pkg) => (
                  <TableRow key={pkg.id}>
                    <TableCell className="font-medium">{pkg.name}</TableCell>
                    <TableCell>
                      {formatCurrency(pkg.campaign_price ?? pkg.price)}
                      {pkg.campaign_price ? (
                        <span className="text-muted-foreground ml-2 text-xs line-through">{formatCurrency(pkg.price)}</span>
                      ) : null}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1.5">
                        {pkg.is_active ? <Badge variant="success">Aktif</Badge> : <Badge variant="outline">Pasif</Badge>}
                        {pkg.is_popular ? <Badge variant="accent">Popüler</Badge> : null}
                      </div>
                    </TableCell>
                    <TableCell>{pkg.sort_order}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(pkg)}>
                        <Pencil className="size-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(pkg)}>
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

      <PackageFormDialog open={formOpen} onOpenChange={setFormOpen} initialData={editing} />
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Paketi sil"
        description={`"${deleteTarget?.name}" paketini silmek istediğinize emin misiniz?`}
        isPending={deleteMutation.isPending}
        onConfirm={handleDelete}
      />
    </>
  )
}
