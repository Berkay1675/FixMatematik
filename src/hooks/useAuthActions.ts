import { useMutation } from '@tanstack/react-query'
import { requestPasswordReset, signIn, signOut, signUp, type SignUpPayload } from '@/services/supabase/queries/auth'

export function useSignIn() {
  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) => signIn(email, password),
  })
}

export function useSignUp() {
  return useMutation({
    mutationFn: (payload: SignUpPayload) => signUp(payload),
  })
}

export function useSignOut() {
  return useMutation({
    mutationFn: signOut,
  })
}

export function useRequestPasswordReset() {
  return useMutation({
    mutationFn: (email: string) => requestPasswordReset(email),
  })
}
