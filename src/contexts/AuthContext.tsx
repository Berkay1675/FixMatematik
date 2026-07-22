import * as React from 'react'
import type { Session, User } from '@supabase/supabase-js'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { supabase } from '@/services/supabase/client'
import { fetchProfile } from '@/services/supabase/queries/auth'
import type { ProfileRow } from '@/types/database'

type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated'

type AuthContextValue = {
  status: AuthStatus
  session: Session | null
  user: User | null
  profile: ProfileRow | null
  isAdmin: boolean
}

const AuthContext = React.createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = React.useState<Session | null>(null)
  const [initializing, setInitializing] = React.useState(true)
  const queryClient = useQueryClient()

  React.useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setInitializing(false)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((event, nextSession) => {
      setSession(nextSession)
      setInitializing(false)
      if (event !== 'SIGNED_OUT') {
        queryClient.invalidateQueries({ queryKey: ['profile'] })
      }
    })

    return () => listener.subscription.unsubscribe()
  }, [queryClient])

  const user = session?.user ?? null

  const { data: profile, isLoading: profileLoading } = useQuery({
    queryKey: ['profile', user?.id],
    queryFn: () => fetchProfile(user!.id),
    enabled: Boolean(user),
    staleTime: 60 * 1000,
  })

  const status: AuthStatus = initializing || (Boolean(user) && profileLoading) ? 'loading' : user ? 'authenticated' : 'unauthenticated'

  const value = React.useMemo<AuthContextValue>(
    () => ({
      status,
      session,
      user,
      profile: profile ?? null,
      isAdmin: profile?.role === 'admin',
    }),
    [status, session, user, profile],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = React.useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within an AuthProvider')
  return context
}
