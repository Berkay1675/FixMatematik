import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '@/contexts/AuthContext'
import {
  createExamLink,
  deleteExamLink,
  fetchAllExamLinksAdmin,
  fetchExamLinksForStudent,
  updateExamLink,
  upsertExamLinkCompletion,
  type ExamLinkAdminPayload,
} from '@/services/supabase/queries/examLinks'
import type { ExamLinkCompletionUpsert } from '@/types/database'

export function useExamLinksForStudent() {
  const { user } = useAuth()
  return useQuery({
    queryKey: ['exam-links', user?.id],
    queryFn: () => fetchExamLinksForStudent(user!.id),
    enabled: Boolean(user),
    staleTime: 30 * 1000,
  })
}

export function useUpsertExamLinkCompletion() {
  const queryClient = useQueryClient()
  const { user } = useAuth()
  return useMutation({
    mutationFn: (payload: ExamLinkCompletionUpsert) => upsertExamLinkCompletion(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['exam-links', user?.id] }),
  })
}

// ---------------------------------------------------------------------------
// admin
// ---------------------------------------------------------------------------

export function useAllExamLinksAdmin() {
  return useQuery({
    queryKey: ['exam-links', 'admin'],
    queryFn: fetchAllExamLinksAdmin,
    staleTime: 30 * 1000,
  })
}

export function useCreateExamLink() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: ExamLinkAdminPayload) => createExamLink(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['exam-links'] }),
  })
}

export function useUpdateExamLink() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: ExamLinkAdminPayload }) => updateExamLink(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['exam-links'] }),
  })
}

export function useDeleteExamLink() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteExamLink(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['exam-links'] }),
  })
}
