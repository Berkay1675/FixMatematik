import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createFaqItem,
  deleteFaqItem,
  fetchAllFaqItemsAdmin,
  fetchFaqItems,
  updateFaqItem,
  type FaqItemAdminPayload,
} from '@/services/supabase/queries/faq'

export function useFaqItems() {
  return useQuery({
    queryKey: ['faq-items'],
    queryFn: fetchFaqItems,
    staleTime: 5 * 60 * 1000,
  })
}

export function useAllFaqItemsAdmin() {
  return useQuery({
    queryKey: ['faq-items', 'admin'],
    queryFn: fetchAllFaqItemsAdmin,
    staleTime: 30 * 1000,
  })
}

export function useCreateFaqItem() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: FaqItemAdminPayload) => createFaqItem(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['faq-items'] }),
  })
}

export function useUpdateFaqItem() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: FaqItemAdminPayload }) => updateFaqItem(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['faq-items'] }),
  })
}

export function useDeleteFaqItem() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteFaqItem(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['faq-items'] }),
  })
}
