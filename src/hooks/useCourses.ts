import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createCourse,
  createLesson,
  deleteCourse,
  deleteLesson,
  fetchAllCoursesAdmin,
  fetchCourseAdminById,
  fetchCourseBySlug,
  fetchEnrolledCourses,
  fetchLessonPlayerData,
  fetchLessonsForCourseAdmin,
  updateCourse,
  updateLesson,
  type CourseAdminPayload,
  type LessonAdminPayload,
} from '@/services/supabase/queries/courses'
import { useAuth } from '@/contexts/AuthContext'

export function useEnrolledCourses() {
  const { user } = useAuth()
  return useQuery({
    queryKey: ['courses', 'enrolled', user?.id],
    queryFn: () => fetchEnrolledCourses(user!.id),
    enabled: Boolean(user),
    staleTime: 60 * 1000,
  })
}

export function useCourse(slug: string | undefined) {
  const { user } = useAuth()
  return useQuery({
    queryKey: ['courses', 'slug', slug, user?.id],
    queryFn: () => fetchCourseBySlug(slug as string, user!.id),
    enabled: Boolean(slug) && Boolean(user),
    staleTime: 30 * 1000,
  })
}

export function useLessonPlayerData(lessonId: string | undefined) {
  const { user } = useAuth()
  return useQuery({
    queryKey: ['lessons', 'player', lessonId, user?.id],
    queryFn: () => fetchLessonPlayerData(lessonId as string, user!.id),
    enabled: Boolean(lessonId) && Boolean(user),
    staleTime: 10 * 1000,
  })
}

// ---------------------------------------------------------------------------
// admin
// ---------------------------------------------------------------------------

export function useAllCoursesAdmin() {
  return useQuery({
    queryKey: ['courses', 'admin'],
    queryFn: fetchAllCoursesAdmin,
    staleTime: 30 * 1000,
  })
}

export function useCourseAdmin(courseId: string | undefined) {
  return useQuery({
    queryKey: ['courses', 'admin', courseId],
    queryFn: () => fetchCourseAdminById(courseId as string),
    enabled: Boolean(courseId),
    staleTime: 30 * 1000,
  })
}

export function useLessonsForCourseAdmin(courseId: string | undefined) {
  return useQuery({
    queryKey: ['lessons', 'admin', courseId],
    queryFn: () => fetchLessonsForCourseAdmin(courseId as string),
    enabled: Boolean(courseId),
    staleTime: 30 * 1000,
  })
}

export function useCreateCourse() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: CourseAdminPayload) => createCourse(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['courses'] }),
  })
}

export function useUpdateCourse() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: CourseAdminPayload }) => updateCourse(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['courses'] }),
  })
}

export function useDeleteCourse() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteCourse(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['courses'] }),
  })
}

export function useCreateLesson(courseId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: LessonAdminPayload) => createLesson(courseId, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['lessons', 'admin', courseId] }),
  })
}

export function useUpdateLesson(courseId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: LessonAdminPayload }) => updateLesson(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['lessons', 'admin', courseId] }),
  })
}

export function useDeleteLesson(courseId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteLesson(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['lessons', 'admin', courseId] }),
  })
}
