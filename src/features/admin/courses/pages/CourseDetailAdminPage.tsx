import * as React from 'react'
import { Link, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { ArrowLeft, ListVideo, Pencil, Plus, Trash2 } from 'lucide-react'
import { AdminPageHeader } from '@/components/admin/AdminPageHeader'
import { ConfirmDialog } from '@/components/admin/ConfirmDialog'
import { Container } from '@/components/common/Container'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { PageLoader } from '@/components/common/PageLoader'
import { Seo } from '@/components/common/Seo'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useCourseAdmin, useDeleteLesson, useLessonsForCourseAdmin } from '@/hooks/useCourses'
import { formatDuration } from '@/utils/formatters'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/constants/site'
import { LessonFormDialog } from '@/features/admin/courses/components/LessonFormDialog'
import type { LessonWithAttachments } from '@/types/content'

export default function CourseDetailAdminPage() {
  const { courseId } = useParams<{ courseId: string }>()
  const { data: course, isLoading: courseLoading, isError: courseError, refetch: refetchCourse } = useCourseAdmin(courseId)
  const { data: lessons, isLoading: lessonsLoading, isError: lessonsError, refetch: refetchLessons } = useLessonsForCourseAdmin(courseId)
  const deleteMutation = useDeleteLesson(courseId ?? '')

  const [formOpen, setFormOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<LessonWithAttachments | null>(null)
  const [deleteTarget, setDeleteTarget] = React.useState<LessonWithAttachments | null>(null)

  async function handleDelete() {
    if (!deleteTarget) return
    try {
      await deleteMutation.mutateAsync(deleteTarget.id)
      toast.success('Ders silindi.')
      setDeleteTarget(null)
    } catch {
      toast.error('Ders silinemedi.')
    }
  }

  if (courseLoading) return <PageLoader />
  if (courseError || !course) {
    return (
      <Container className="py-8">
        <ErrorState onRetry={() => refetchCourse()} />
      </Container>
    )
  }

  return (
    <>
      <Seo title={`${course.title} | ${SITE.name} Admin`} description="Kurs derslerini yönetin." />
      <Container className="flex flex-col gap-6 py-8">
        <Link to={ROUTES.adminCourses} className="text-muted-foreground hover:text-primary inline-flex items-center gap-2 text-sm font-medium">
          <ArrowLeft className="size-4" />
          Tüm kurslar
        </Link>

        <AdminPageHeader
          title={course.title}
          description="Bu kursa ait dersleri ve materyalleri yönetin."
          action={
            <Button
              onClick={() => {
                setEditing(null)
                setFormOpen(true)
              }}
            >
              <Plus className="size-4" />
              Yeni Ders
            </Button>
          }
        />

        {lessonsError ? (
          <ErrorState onRetry={() => refetchLessons()} />
        ) : lessonsLoading ? (
          <div className="h-64 w-full animate-pulse rounded-2xl bg-secondary" />
        ) : !lessons?.length ? (
          <EmptyState icon={ListVideo} title="Henüz ders yok" />
        ) : (
          <div className="border-border/60 overflow-hidden rounded-2xl border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Başlık</TableHead>
                  <TableHead>Süre</TableHead>
                  <TableHead>Materyaller</TableHead>
                  <TableHead>Durum</TableHead>
                  <TableHead>Sıra</TableHead>
                  <TableHead className="text-right">İşlemler</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {lessons.map((lesson) => (
                  <TableRow key={lesson.id}>
                    <TableCell className="font-medium">{lesson.title}</TableCell>
                    <TableCell className="text-muted-foreground">{formatDuration(lesson.duration_seconds)}</TableCell>
                    <TableCell className="text-muted-foreground">{lesson.attachments.length}</TableCell>
                    <TableCell>{lesson.is_active ? <Badge variant="success">Aktif</Badge> : <Badge variant="outline">Pasif</Badge>}</TableCell>
                    <TableCell>{lesson.sort_order}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          setEditing(lesson)
                          setFormOpen(true)
                        }}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(lesson)}>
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

      {courseId ? <LessonFormDialog open={formOpen} onOpenChange={setFormOpen} courseId={courseId} initialData={editing} /> : null}
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Dersi sil"
        description={`"${deleteTarget?.title}" dersini silmek istediğinize emin misiniz?`}
        isPending={deleteMutation.isPending}
        onConfirm={handleDelete}
      />
    </>
  )
}
