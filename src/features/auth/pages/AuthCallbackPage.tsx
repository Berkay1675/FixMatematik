import * as React from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { PageLoader } from '@/components/common/PageLoader'
import { Seo } from '@/components/common/Seo'
import { useAuth } from '@/contexts/AuthContext'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/constants/site'

export default function AuthCallbackPage() {
  const navigate = useNavigate()
  const { status, isAdmin } = useAuth()

  React.useEffect(() => {
    if (status === 'authenticated') {
      toast.success('E-postanız doğrulandı, hoş geldiniz!')
      navigate(isAdmin ? ROUTES.adminDashboard : ROUTES.studentDashboard, { replace: true })
    } else if (status === 'unauthenticated') {
      navigate(ROUTES.login, { replace: true })
    }
  }, [status, isAdmin, navigate])

  return (
    <>
      <Seo title={`Doğrulanıyor... | ${SITE.name}`} description="Hesabınız doğrulanıyor." noindex />
      <PageLoader />
    </>
  )
}
