import * as React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { PageLoader } from '@/components/common/PageLoader'
import { useAuth } from '@/contexts/AuthContext'
import { ROUTES } from '@/constants/routes'
import type { UserRole } from '@/types/database'

type ProtectedRouteProps = {
  children: React.ReactNode
  requireRole?: UserRole
}

export function ProtectedRoute({ children, requireRole }: ProtectedRouteProps) {
  const { status, profile } = useAuth()
  const location = useLocation()

  if (status === 'loading') return <PageLoader />

  if (status === 'unauthenticated') {
    const redirect = encodeURIComponent(`${location.pathname}${location.search}`)
    return <Navigate to={`${ROUTES.login}?redirect=${redirect}`} replace />
  }

  if (requireRole && profile?.role !== requireRole) {
    const fallback = profile?.role === 'admin' ? ROUTES.adminDashboard : ROUTES.studentDashboard
    return <Navigate to={fallback} replace />
  }

  return <>{children}</>
}
