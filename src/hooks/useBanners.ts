import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createBanner,
  deleteBanner,
  fetchAllBannersAdmin,
  fetchBanners,
  updateBanner,
  type BannerAdminPayload,
} from '@/services/supabase/queries/banners'

export function useBanners() {
  return useQuery({
    queryKey: ['banners'],
    queryFn: fetchBanners,
    staleTime: 5 * 60 * 1000,
  })
}

export function useAllBannersAdmin() {
  return useQuery({
    queryKey: ['banners', 'admin'],
    queryFn: fetchAllBannersAdmin,
    staleTime: 30 * 1000,
  })
}

export function useCreateBanner() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: BannerAdminPayload) => createBanner(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['banners'] }),
  })
}

export function useUpdateBanner() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: BannerAdminPayload }) => updateBanner(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['banners'] }),
  })
}

export function useDeleteBanner() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteBanner(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['banners'] }),
  })
}
