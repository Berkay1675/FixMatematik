import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createVideo,
  deleteVideo,
  fetchAllVideosAdmin,
  fetchVideos,
  updateVideo,
  type VideoAdminPayload,
} from '@/services/supabase/queries/videos'

export function useVideos() {
  return useQuery({
    queryKey: ['videos'],
    queryFn: fetchVideos,
    staleTime: 5 * 60 * 1000,
  })
}

export function useAllVideosAdmin() {
  return useQuery({
    queryKey: ['videos', 'admin'],
    queryFn: fetchAllVideosAdmin,
    staleTime: 30 * 1000,
  })
}

export function useCreateVideo() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: VideoAdminPayload) => createVideo(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['videos'] }),
  })
}

export function useUpdateVideo() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: VideoAdminPayload }) => updateVideo(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['videos'] }),
  })
}

export function useDeleteVideo() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteVideo(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['videos'] }),
  })
}
