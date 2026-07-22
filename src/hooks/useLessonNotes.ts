import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createLessonNote, deleteLessonNote, fetchLessonNotes } from '@/services/supabase/queries/notes'
import { useAuth } from '@/contexts/AuthContext'

export function useLessonNotes(lessonId: string | undefined) {
  const { user } = useAuth()
  return useQuery({
    queryKey: ['lesson-notes', lessonId, user?.id],
    queryFn: () => fetchLessonNotes(user!.id, lessonId as string),
    enabled: Boolean(lessonId) && Boolean(user),
    staleTime: 10 * 1000,
  })
}

export function useCreateLessonNote(lessonId: string | undefined) {
  const queryClient = useQueryClient()
  const { user } = useAuth()
  return useMutation({
    mutationFn: createLessonNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lesson-notes', lessonId, user?.id] })
    },
  })
}

export function useDeleteLessonNote(lessonId: string | undefined) {
  const queryClient = useQueryClient()
  const { user } = useAuth()
  return useMutation({
    mutationFn: deleteLessonNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lesson-notes', lessonId, user?.id] })
    },
  })
}
