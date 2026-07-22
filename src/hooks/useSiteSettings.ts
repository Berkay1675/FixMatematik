import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { fetchSiteSettings, updateSiteSettings, type SiteSettingsAdminPayload } from '@/services/supabase/queries/siteSettings'

export function useSiteSettings() {
  return useQuery({
    queryKey: ['site-settings'],
    queryFn: fetchSiteSettings,
    staleTime: 5 * 60 * 1000,
  })
}

export function useUpdateSiteSettings() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: SiteSettingsAdminPayload) => updateSiteSettings(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['site-settings'] }),
  })
}
