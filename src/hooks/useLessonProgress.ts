import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { fetchWatchHistory, upsertLessonProgress } from '@/services/supabase/queries/progress'
import { useAuth } from '@/contexts/AuthContext'

export function useWatchHistory() {
  const { user } = useAuth()
  return useQuery({
    queryKey: ['watch-history', user?.id],
    queryFn: () => fetchWatchHistory(user!.id),
    enabled: Boolean(user),
    staleTime: 30 * 1000,
  })
}

export function useUpsertLessonProgress() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: upsertLessonProgress,
    // Deliberately does NOT invalidate the active lesson-player query — progress
    // ticks fire every few seconds while watching and refetching would fight
    // the player's own local playhead state. Course/history lists (not
    // mounted during playback) pick up fresh data next time they're opened.
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['watch-history'] })
      queryClient.invalidateQueries({ queryKey: ['courses'] })
    },
  })
}
