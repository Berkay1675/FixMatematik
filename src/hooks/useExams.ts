import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '@/contexts/AuthContext'
import {
  createExam,
  deleteExam,
  deleteExamResult,
  fetchAllExamsAdmin,
  fetchExamAdminById,
  fetchExamResultsForExamAdmin,
  fetchExamResultsForStudent,
  updateExam,
  upsertExamResult,
  type ExamAdminPayload,
  type ExamResultAdminPayload,
} from '@/services/supabase/queries/exams'

export function useExamResultsForStudent() {
  const { user } = useAuth()
  return useQuery({
    queryKey: ['exam-results', user?.id],
    queryFn: () => fetchExamResultsForStudent(user!.id),
    enabled: Boolean(user),
    staleTime: 30 * 1000,
  })
}

// ---------------------------------------------------------------------------
// admin
// ---------------------------------------------------------------------------

export function useAllExamsAdmin() {
  return useQuery({
    queryKey: ['exams', 'admin'],
    queryFn: fetchAllExamsAdmin,
    staleTime: 30 * 1000,
  })
}

export function useExamAdmin(examId: string | undefined) {
  return useQuery({
    queryKey: ['exams', 'admin', examId],
    queryFn: () => fetchExamAdminById(examId as string),
    enabled: Boolean(examId),
    staleTime: 30 * 1000,
  })
}

export function useExamResultsForExamAdmin(examId: string | undefined) {
  return useQuery({
    queryKey: ['exam-results', 'admin', examId],
    queryFn: () => fetchExamResultsForExamAdmin(examId as string),
    enabled: Boolean(examId),
    staleTime: 15 * 1000,
  })
}

export function useCreateExam() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: ExamAdminPayload) => createExam(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['exams'] }),
  })
}

export function useUpdateExam() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: ExamAdminPayload }) => updateExam(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['exams'] }),
  })
}

export function useDeleteExam() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteExam(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['exams'] }),
  })
}

export function useUpsertExamResult(examId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: ExamResultAdminPayload) => upsertExamResult(examId, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['exam-results', 'admin', examId] }),
  })
}

export function useDeleteExamResult(examId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteExamResult(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['exam-results', 'admin', examId] }),
  })
}
