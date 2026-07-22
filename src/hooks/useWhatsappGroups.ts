import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createWhatsappGroup,
  deleteWhatsappGroup,
  fetchAllWhatsappGroupsAdmin,
  fetchWhatsappGroups,
  updateWhatsappGroup,
  type WhatsappGroupAdminPayload,
} from '@/services/supabase/queries/whatsapp'

export function useWhatsappGroups() {
  return useQuery({
    queryKey: ['whatsapp-groups'],
    queryFn: fetchWhatsappGroups,
    staleTime: 5 * 60 * 1000,
  })
}

export function useAllWhatsappGroupsAdmin() {
  return useQuery({
    queryKey: ['whatsapp-groups', 'admin'],
    queryFn: fetchAllWhatsappGroupsAdmin,
    staleTime: 30 * 1000,
  })
}

export function useCreateWhatsappGroup() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: WhatsappGroupAdminPayload) => createWhatsappGroup(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['whatsapp-groups'] }),
  })
}

export function useUpdateWhatsappGroup() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: WhatsappGroupAdminPayload }) => updateWhatsappGroup(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['whatsapp-groups'] }),
  })
}

export function useDeleteWhatsappGroup() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteWhatsappGroup(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['whatsapp-groups'] }),
  })
}
