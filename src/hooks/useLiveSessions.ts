import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createLiveSession,
  deleteLiveSession,
  fetchLiveSessions,
  updateLiveSession,
  type LiveSessionAdminPayload,
} from '@/services/supabase/queries/liveSessions'

export function useLiveSessions() {
  return useQuery({
    queryKey: ['live-sessions'],
    queryFn: fetchLiveSessions,
    staleTime: 60 * 1000,
  })
}

export function useCreateLiveSession() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: LiveSessionAdminPayload) => createLiveSession(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['live-sessions'] }),
  })
}

export function useUpdateLiveSession() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: LiveSessionAdminPayload }) => updateLiveSession(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['live-sessions'] }),
  })
}

export function useDeleteLiveSession() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteLiveSession(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['live-sessions'] }),
  })
}
