import toast from 'react-hot-toast'
import { Loader2 } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Skeleton } from '@/components/ui/skeleton'
import { useAllCoursesAdmin } from '@/hooks/useCourses'
import { useEnrollStudent, useEnrollmentsForStudent, useUnenrollStudent, useUpdateUserRole } from '@/hooks/useUsersAdmin'
import type { ProfileRow, UserRole } from '@/types/database'

type UserManageDialogProps = {
  user: ProfileRow | null
  onOpenChange: (open: boolean) => void
}

export function UserManageDialog({ user, onOpenChange }: UserManageDialogProps) {
  const { data: courses } = useAllCoursesAdmin()
  const { data: enrollments, isLoading: enrollmentsLoading } = useEnrollmentsForStudent(user?.id)
  const updateRole = useUpdateUserRole()
  const enrollMutation = useEnrollStudent(user?.id ?? '')
  const unenrollMutation = useUnenrollStudent(user?.id ?? '')

  async function handleRoleChange(role: UserRole) {
    if (!user) return
    try {
      await updateRole.mutateAsync({ userId: user.id, role })
      toast.success('Rol güncellendi.')
    } catch {
      toast.error('Rol güncellenemedi.')
    }
  }

  async function handleToggleEnrollment(courseId: string, checked: boolean) {
    try {
      if (checked) {
        await enrollMutation.mutateAsync(courseId)
        toast.success('Öğrenci kursa eklendi.')
      } else {
        const enrollment = enrollments?.find((e) => e.course_id === courseId)
        if (enrollment) {
          await unenrollMutation.mutateAsync(enrollment.id)
          toast.success('Öğrenci kurstan çıkarıldı.')
        }
      }
    } catch {
      toast.error('İşlem başarısız oldu.')
    }
  }

  const enrolledCourseIds = new Set((enrollments ?? []).map((e) => e.course_id))

  return (
    <Dialog open={Boolean(user)} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] max-w-lg overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{user?.full_name || user?.email}</DialogTitle>
        </DialogHeader>
        {user ? (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <Label>Rol</Label>
              <Select value={user.role} onValueChange={(value) => handleRoleChange(value as UserRole)}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="student">Öğrenci</SelectItem>
                  <SelectItem value="admin">Yönetici</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-2">
              <Label>Kurs Kayıtları</Label>
              {enrollmentsLoading ? (
                <Skeleton className="h-24 w-full" />
              ) : !courses?.length ? (
                <p className="text-muted-foreground text-sm">Henüz kurs oluşturulmadı.</p>
              ) : (
                <div className="border-border/60 flex flex-col divide-y rounded-xl border">
                  {courses.map((course) => (
                    <label key={course.id} className="flex cursor-pointer items-center gap-3 px-3 py-2.5 text-sm">
                      <Checkbox
                        checked={enrolledCourseIds.has(course.id)}
                        onCheckedChange={(checked) => handleToggleEnrollment(course.id, Boolean(checked))}
                      />
                      {course.title}
                    </label>
                  ))}
                </div>
              )}
              {enrollMutation.isPending || unenrollMutation.isPending ? (
                <span className="text-muted-foreground flex items-center gap-2 text-xs">
                  <Loader2 className="size-3 animate-spin" /> Güncelleniyor...
                </span>
              ) : null}
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
