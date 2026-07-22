import * as React from 'react'
import { Link, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { ArrowLeft, Pencil, Plus, Trash2, Users } from 'lucide-react'
import { AdminPageHeader } from '@/components/admin/AdminPageHeader'
import { ConfirmDialog } from '@/components/admin/ConfirmDialog'
import { Container } from '@/components/common/Container'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { PageLoader } from '@/components/common/PageLoader'
import { Seo } from '@/components/common/Seo'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useExamAdmin, useExamResultsForExamAdmin, useDeleteExamResult } from '@/hooks/useExams'
import { useAllProfilesAdmin } from '@/hooks/useUsersAdmin'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/constants/site'
import { ExamResultFormDialog } from '@/features/admin/exams/components/ExamResultFormDialog'
import type { ExamResultWithStudent } from '@/types/content'

export default function ExamDetailAdminPage() {
  const { examId } = useParams<{ examId: string }>()
  const { data: exam, isLoading: examLoading, isError: examError, refetch: refetchExam } = useExamAdmin(examId)
  const { data: results, isLoading: resultsLoading, isError: resultsError, refetch: refetchResults } = useExamResultsForExamAdmin(examId)
  const { data: profiles } = useAllProfilesAdmin()
  const deleteMutation = useDeleteExamResult(examId ?? '')

  const students = React.useMemo(() => (profiles ?? []).filter((p) => p.role === 'student'), [profiles])

  const [formOpen, setFormOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<ExamResultWithStudent | null>(null)
  const [deleteTarget, setDeleteTarget] = React.useState<ExamResultWithStudent | null>(null)

  async function handleDelete() {
    if (!deleteTarget) return
    try {
      await deleteMutation.mutateAsync(deleteTarget.id)
      toast.success('Sonuç silindi.')
      setDeleteTarget(null)
    } catch {
      toast.error('Sonuç silinemedi.')
    }
  }

  if (examLoading) return <PageLoader />
  if (examError || !exam) {
    return (
      <Container className="py-8">
        <ErrorState onRetry={() => refetchExam()} />
      </Container>
    )
  }

  return (
    <>
      <Seo title={`${exam.title} | ${SITE.name} Admin`} description="Sınav sonuçlarını yönetin." />
      <Container className="flex flex-col gap-6 py-8">
        <Link to={ROUTES.adminExams} className="text-muted-foreground hover:text-primary inline-flex items-center gap-2 text-sm font-medium">
          <ArrowLeft className="size-4" />
          Tüm sınavlar
        </Link>

        <AdminPageHeader
          title={exam.title}
          description="Öğrenci bazlı sınav sonuçlarını girin ve yönetin."
          action={
            <Button
              onClick={() => {
                setEditing(null)
                setFormOpen(true)
              }}
            >
              <Plus className="size-4" />
              Sonuç Ekle
            </Button>
          }
        />

        {resultsError ? (
          <ErrorState onRetry={() => refetchResults()} />
        ) : resultsLoading ? (
          <div className="h-64 w-full animate-pulse rounded-2xl bg-secondary" />
        ) : !results?.length ? (
          <EmptyState icon={Users} title="Henüz sonuç girilmedi" />
        ) : (
          <div className="border-border/60 overflow-hidden rounded-2xl border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Öğrenci</TableHead>
                  <TableHead>Toplam Net</TableHead>
                  <TableHead>Ders Sayısı</TableHead>
                  <TableHead className="text-right">İşlemler</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {results.map((result) => (
                  <TableRow key={result.id}>
                    <TableCell className="font-medium">{result.student.full_name || result.student.email}</TableCell>
                    <TableCell className="text-muted-foreground">{result.total_net}</TableCell>
                    <TableCell className="text-muted-foreground">{result.subjects.length}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          setEditing(result)
                          setFormOpen(true)
                        }}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(result)}>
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

      {examId ? (
        <ExamResultFormDialog open={formOpen} onOpenChange={setFormOpen} examId={examId} students={students} initialData={editing} />
      ) : null}
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Sonucu sil"
        description={`"${deleteTarget?.student.full_name || deleteTarget?.student.email}" için girilen sonucu silmek istediğinize emin misiniz?`}
        isPending={deleteMutation.isPending}
        onConfirm={handleDelete}
      />
    </>
  )
}
