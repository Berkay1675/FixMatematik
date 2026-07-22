import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createPackage,
  deletePackage,
  fetchAllPackagesAdmin,
  fetchPackageBySlug,
  fetchPackages,
  updatePackage,
  type PackageAdminPayload,
} from '@/services/supabase/queries/packages'

export function usePackages() {
  return useQuery({
    queryKey: ['packages'],
    queryFn: fetchPackages,
    staleTime: 5 * 60 * 1000,
  })
}

export function usePackage(slug: string | undefined) {
  return useQuery({
    queryKey: ['packages', slug],
    queryFn: () => fetchPackageBySlug(slug as string),
    enabled: Boolean(slug),
    staleTime: 5 * 60 * 1000,
  })
}

export function useAllPackagesAdmin() {
  return useQuery({
    queryKey: ['packages', 'admin'],
    queryFn: fetchAllPackagesAdmin,
    staleTime: 30 * 1000,
  })
}

export function useCreatePackage() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: PackageAdminPayload) => createPackage(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['packages'] }),
  })
}

export function useUpdatePackage() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: PackageAdminPayload }) => updatePackage(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['packages'] }),
  })
}

export function useDeletePackage() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deletePackage(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['packages'] }),
  })
}
