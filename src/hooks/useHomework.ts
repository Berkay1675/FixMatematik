import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '@/contexts/AuthContext'
import {
  createHomework,
  deleteHomework,
  fetchAllHomeworkAdmin,
  fetchHomeworkForStudent,
  updateHomework,
  upsertHomeworkCompletion,
  type HomeworkAdminPayload,
} from '@/services/supabase/queries/homework'
import type { HomeworkCompletionUpsert } from '@/types/database'

export function useHomeworkForStudent() {
  const { user } = useAuth()
  return useQuery({
    queryKey: ['homework', user?.id],
    queryFn: () => fetchHomeworkForStudent(user!.id),
    enabled: Boolean(user),
    staleTime: 30 * 1000,
  })
}

export function useUpsertHomeworkCompletion() {
  const queryClient = useQueryClient()
  const { user } = useAuth()
  return useMutation({
    mutationFn: (payload: HomeworkCompletionUpsert) => upsertHomeworkCompletion(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['homework', user?.id] }),
  })
}

// ---------------------------------------------------------------------------
// admin
// ---------------------------------------------------------------------------

export function useAllHomeworkAdmin() {
  return useQuery({
    queryKey: ['homework', 'admin'],
    queryFn: fetchAllHomeworkAdmin,
    staleTime: 30 * 1000,
  })
}

export function useCreateHomework() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: HomeworkAdminPayload) => createHomework(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['homework'] }),
  })
}

export function useUpdateHomework() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: HomeworkAdminPayload }) => updateHomework(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['homework'] }),
  })
}

export function useDeleteHomework() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteHomework(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['homework'] }),
  })
}
