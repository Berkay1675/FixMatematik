import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createTestimonial,
  deleteTestimonial,
  fetchAllTestimonialsAdmin,
  fetchTestimonials,
  updateTestimonial,
  type TestimonialAdminPayload,
} from '@/services/supabase/queries/testimonials'

export function useTestimonials() {
  return useQuery({
    queryKey: ['testimonials'],
    queryFn: fetchTestimonials,
    staleTime: 5 * 60 * 1000,
  })
}

export function useAllTestimonialsAdmin() {
  return useQuery({
    queryKey: ['testimonials', 'admin'],
    queryFn: fetchAllTestimonialsAdmin,
    staleTime: 30 * 1000,
  })
}

export function useCreateTestimonial() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: TestimonialAdminPayload) => createTestimonial(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['testimonials'] }),
  })
}

export function useUpdateTestimonial() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: TestimonialAdminPayload }) => updateTestimonial(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['testimonials'] }),
  })
}

export function useDeleteTestimonial() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteTestimonial(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['testimonials'] }),
  })
}
