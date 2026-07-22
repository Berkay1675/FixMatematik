import { useMutation } from '@tanstack/react-query'
import { submitContactMessage } from '@/services/supabase/queries/contact'

export function useSubmitContactMessage() {
  return useMutation({
    mutationFn: submitContactMessage,
  })
}
