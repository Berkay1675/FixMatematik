import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  deleteProfile,
  enrollStudentInCourse,
  fetchAllProfilesAdmin,
  fetchEnrollmentsForStudent,
  unenrollStudent,
  updateUserRole,
} from '@/services/supabase/queries/users'
import type { UserRole } from '@/types/database'

export function useAllProfilesAdmin() {
  return useQuery({
    queryKey: ['profiles', 'admin'],
    queryFn: fetchAllProfilesAdmin,
    staleTime: 30 * 1000,
  })
}

export function useUpdateUserRole() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ userId, role }: { userId: string; role: UserRole }) => updateUserRole(userId, role),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['profiles'] }),
  })
}

export function useDeleteProfile() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (userId: string) => deleteProfile(userId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['profiles'] }),
  })
}

export function useEnrollmentsForStudent(studentId: string | undefined) {
  return useQuery({
    queryKey: ['enrollments', 'admin', studentId],
    queryFn: () => fetchEnrollmentsForStudent(studentId as string),
    enabled: Boolean(studentId),
    staleTime: 15 * 1000,
  })
}

export function useEnrollStudent(studentId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (courseId: string) => enrollStudentInCourse(studentId, courseId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['enrollments', 'admin', studentId] }),
  })
}

export function useUnenrollStudent(studentId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (enrollmentId: string) => unenrollStudent(enrollmentId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['enrollments', 'admin', studentId] }),
  })
}
