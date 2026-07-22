import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updatePassword, updateProfile } from '@/services/supabase/queries/auth'
import { useAuth } from '@/contexts/AuthContext'
import type { ProfileUpdate } from '@/types/database'

export function useUpdateProfile() {
  const { user } = useAuth()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: ProfileUpdate) => updateProfile(user!.id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile', user?.id] })
    },
  })
}

export function useUpdatePassword() {
  return useMutation({
    mutationFn: (newPassword: string) => updatePassword(newPassword),
  })
}
