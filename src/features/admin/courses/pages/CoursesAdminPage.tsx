import * as React from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { BookOpen, ListVideo, Pencil, Plus, Trash2 } from 'lucide-react'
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
import { useAllCoursesAdmin, useDeleteCourse } from '@/hooks/useCourses'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/constants/site'
import { CourseFormDialog } from '@/features/admin/courses/components/CourseFormDialog'
import type { CourseRow } from '@/types/database'

export default function CoursesAdminPage() {
  const { data: courses, isLoading, isError, refetch } = useAllCoursesAdmin()
  const deleteMutation = useDeleteCourse()

  const [formOpen, setFormOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<CourseRow | null>(null)
  const [deleteTarget, setDeleteTarget] = React.useState<CourseRow | null>(null)

  async function handleDelete() {
    if (!deleteTarget) return
    try {
      await deleteMutation.mutateAsync(deleteTarget.id)
      toast.success('Kurs silindi.')
      setDeleteTarget(null)
    } catch {
      toast.error('Kurs silinemedi.')
    }
  }

  return (
    <>
      <Seo title={`Kurslar | ${SITE.name} Admin`} description="Kursları yönetin." />
      <Container className="flex flex-col gap-6 py-8">
        <AdminPageHeader
          title="Kurslar"
          description="Öğrenci portalındaki kursları ve derslerini yönetin."
          action={
            <Button
              onClick={() => {
                setEditing(null)
                setFormOpen(true)
              }}
            >
              <Plus className="size-4" />
              Yeni Kurs
            </Button>
          }
        />

        {isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : isLoading ? (
          <Skeleton className="h-64 w-full" />
        ) : !courses?.length ? (
          <EmptyState icon={BookOpen} title="Henüz kurs yok" />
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
                {courses.map((course) => (
                  <TableRow key={course.id}>
                    <TableCell className="font-medium">{course.title}</TableCell>
                    <TableCell>{course.is_active ? <Badge variant="success">Aktif</Badge> : <Badge variant="outline">Pasif</Badge>}</TableCell>
                    <TableCell>{course.sort_order}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" asChild>
                        <Link to={ROUTES.adminCourseDetail(course.id)} aria-label="Dersleri yönet">
                          <ListVideo className="size-4" />
                        </Link>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          setEditing(course)
                          setFormOpen(true)
                        }}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(course)}>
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

      <CourseFormDialog open={formOpen} onOpenChange={setFormOpen} initialData={editing} />
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Kursu sil"
        description={`"${deleteTarget?.title}" kursunu silmek istediğinize emin misiniz? Bu kursa ait tüm dersler de silinecektir.`}
        isPending={deleteMutation.isPending}
        onConfirm={handleDelete}
      />
    </>
  )
}
