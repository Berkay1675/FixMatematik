import * as React from 'react'
import { Navigate } from 'react-router-dom'
import { PageLoader } from '@/components/common/PageLoader'
import { useAuth } from '@/contexts/AuthContext'
import { ROUTES } from '@/constants/routes'

export function GuestRoute({ children }: { children: React.ReactNode }) {
  const { status, isAdmin } = useAuth()

  if (status === 'loading') return <PageLoader />

  if (status === 'authenticated') {
    return <Navigate to={isAdmin ? ROUTES.adminDashboard : ROUTES.studentDashboard} replace />
  }

  return <>{children}</>
}
