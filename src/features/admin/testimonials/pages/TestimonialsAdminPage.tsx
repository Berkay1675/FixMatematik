import * as React from 'react'
import toast from 'react-hot-toast'
import { Pencil, Plus, Star, Trash2 } from 'lucide-react'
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
import { useAllTestimonialsAdmin, useDeleteTestimonial } from '@/hooks/useTestimonials'
import { SITE } from '@/constants/site'
import { TestimonialFormDialog } from '@/features/admin/testimonials/components/TestimonialFormDialog'
import type { TestimonialRow } from '@/types/database'

export default function TestimonialsAdminPage() {
  const { data: testimonials, isLoading, isError, refetch } = useAllTestimonialsAdmin()
  const deleteMutation = useDeleteTestimonial()

  const [formOpen, setFormOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<TestimonialRow | null>(null)
  const [deleteTarget, setDeleteTarget] = React.useState<TestimonialRow | null>(null)

  async function handleDelete() {
    if (!deleteTarget) return
    try {
      await deleteMutation.mutateAsync(deleteTarget.id)
      toast.success('Yorum silindi.')
      setDeleteTarget(null)
    } catch {
      toast.error('Yorum silinemedi.')
    }
  }

  return (
    <>
      <Seo title={`Yorumlar | ${SITE.name} Admin`} description="Öğrenci yorumlarını yönetin." />
      <Container className="flex flex-col gap-6 py-8">
        <AdminPageHeader
          title="Yorumlar"
          description="Öğrenci yorumlarını (testimonial) yönetin."
          action={
            <Button
              onClick={() => {
                setEditing(null)
                setFormOpen(true)
              }}
            >
              <Plus className="size-4" />
              Yeni Yorum
            </Button>
          }
        />

        {isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : isLoading ? (
          <Skeleton className="h-64 w-full" />
        ) : !testimonials?.length ? (
          <EmptyState icon={Star} title="Henüz yorum yok" />
        ) : (
          <div className="border-border/60 overflow-hidden rounded-2xl border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ad</TableHead>
                  <TableHead>Puan</TableHead>
                  <TableHead>Durum</TableHead>
                  <TableHead>Sıra</TableHead>
                  <TableHead className="text-right">İşlemler</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {testimonials.map((testimonial) => (
                  <TableRow key={testimonial.id}>
                    <TableCell className="font-medium">{testimonial.name}</TableCell>
                    <TableCell>{testimonial.rating}/5</TableCell>
                    <TableCell>
                      {testimonial.is_active ? <Badge variant="success">Aktif</Badge> : <Badge variant="outline">Pasif</Badge>}
                    </TableCell>
                    <TableCell>{testimonial.sort_order}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          setEditing(testimonial)
                          setFormOpen(true)
                        }}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(testimonial)}>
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

      <TestimonialFormDialog open={formOpen} onOpenChange={setFormOpen} initialData={editing} />
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Yorumu sil"
        description={`"${deleteTarget?.name}" adlı kullanıcının yorumunu silmek istediğinize emin misiniz?`}
        isPending={deleteMutation.isPending}
        onConfirm={handleDelete}
      />
    </>
  )
}
