import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  deleteContactMessage,
  fetchAllContactMessagesAdmin,
  setContactMessageRead,
} from '@/services/supabase/queries/contact'

export function useAllContactMessagesAdmin() {
  return useQuery({
    queryKey: ['contact-messages', 'admin'],
    queryFn: fetchAllContactMessagesAdmin,
    staleTime: 30 * 1000,
  })
}

export function useSetContactMessageRead() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, isRead }: { id: string; isRead: boolean }) => setContactMessageRead(id, isRead),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['contact-messages'] }),
  })
}

export function useDeleteContactMessage() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteContactMessage(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['contact-messages'] }),
  })
}
