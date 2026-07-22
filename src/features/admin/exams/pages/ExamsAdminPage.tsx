import * as React from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Award, ListChecks, Pencil, Plus, Trash2 } from 'lucide-react'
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
import { useAllExamsAdmin, useDeleteExam } from '@/hooks/useExams'
import { formatDate } from '@/utils/formatters'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/constants/site'
import { ExamFormDialog } from '@/features/admin/exams/components/ExamFormDialog'
import type { ExamRow } from '@/types/database'

export default function ExamsAdminPage() {
  const { data: exams, isLoading, isError, refetch } = useAllExamsAdmin()
  const deleteMutation = useDeleteExam()

  const [formOpen, setFormOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<ExamRow | null>(null)
  const [deleteTarget, setDeleteTarget] = React.useState<ExamRow | null>(null)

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
      <Seo title={`Sınavlar | ${SITE.name} Admin`} description="Deneme sınavlarını ve sonuçlarını yönetin." />
      <Container className="flex flex-col gap-6 py-8">
        <AdminPageHeader
          title="Sınavlar"
          description="Deneme sınavlarını oluşturun ve öğrenci sonuçlarını girin."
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
        ) : !exams?.length ? (
          <EmptyState icon={Award} title="Henüz sınav yok" />
        ) : (
          <div className="border-border/60 overflow-hidden rounded-2xl border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Başlık</TableHead>
                  <TableHead>Tarih</TableHead>
                  <TableHead>Tür</TableHead>
                  <TableHead className="text-right">İşlemler</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {exams.map((exam) => (
                  <TableRow key={exam.id}>
                    <TableCell className="max-w-xs truncate font-medium">{exam.title}</TableCell>
                    <TableCell className="text-muted-foreground text-sm">{formatDate(exam.exam_date)}</TableCell>
                    <TableCell>{exam.exam_type ? <Badge variant="accent">{exam.exam_type}</Badge> : '—'}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" asChild>
                        <Link to={ROUTES.adminExamDetail(exam.id)} title="Sonuçları yönet">
                          <ListChecks className="size-4" />
                        </Link>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          setEditing(exam)
                          setFormOpen(true)
                        }}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(exam)}>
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

      <ExamFormDialog open={formOpen} onOpenChange={setFormOpen} initialData={editing} />
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Sınavı sil"
        description={`"${deleteTarget?.title}" sınavını ve tüm sonuçlarını silmek istediğinize emin misiniz?`}
        isPending={deleteMutation.isPending}
        onConfirm={handleDelete}
      />
    </>
  )
}
