import { useQuery } from '@tanstack/react-query'
import { fetchAdminDashboardStats } from '@/services/supabase/queries/adminDashboard'

export function useAdminDashboardStats() {
  return useQuery({
    queryKey: ['admin-dashboard-stats'],
    queryFn: fetchAdminDashboardStats,
    staleTime: 30 * 1000,
  })
}
