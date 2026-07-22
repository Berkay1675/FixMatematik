import * as React from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Loader2, LogIn } from 'lucide-react'
import { Seo } from '@/components/common/Seo'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useAuth } from '@/contexts/AuthContext'
import { useSignIn } from '@/hooks/useAuthActions'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/constants/site'
import { AuthCard } from '@/features/auth/components/AuthCard'

const loginSchema = z.object({
  email: z.string().email('Geçerli bir e-posta adresi giriniz.'),
  password: z.string().min(6, 'Şifre en az 6 karakter olmalıdır.'),
})

type LoginValues = z.infer<typeof loginSchema>

export default function LoginPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { status, isAdmin } = useAuth()
  const { mutateAsync, isPending } = useSignIn()
  const [formError, setFormError] = React.useState<string | null>(null)

  React.useEffect(() => {
    if (status === 'authenticated') {
      const redirectTo = searchParams.get('redirect')
      navigate(redirectTo || (isAdmin ? ROUTES.adminDashboard : ROUTES.studentDashboard), { replace: true })
    }
  }, [status, isAdmin, navigate, searchParams])

  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  async function onSubmit(values: LoginValues) {
    setFormError(null)
    try {
      await mutateAsync(values)
    } catch {
      setFormError('E-posta veya şifre hatalı.')
    }
  }

  return (
    <>
      <Seo title={`Giriş Yap | ${SITE.name}`} description="FixMatematik hesabınıza giriş yapın." noindex />
      <AuthCard
        title="Giriş Yap"
        description="Hesabınıza erişmek için bilgilerinizi girin."
        footer={
          <span className="text-muted-foreground">
            Hesabınız yok mu?{' '}
            <Link to={ROUTES.register} className="text-primary font-medium">
              Kayıt olun
            </Link>
          </span>
        }
      >
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>E-posta</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="ornek@eposta.com" autoComplete="email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center justify-between">
                    <FormLabel>Şifre</FormLabel>
                    <Link to={ROUTES.forgotPassword} className="text-primary text-xs font-medium">
                      Şifremi unuttum
                    </Link>
                  </div>
                  <FormControl>
                    <Input type="password" placeholder="••••••••" autoComplete="current-password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {formError ? <p className="text-destructive text-sm font-medium">{formError}</p> : null}

            <Button type="submit" size="lg" disabled={isPending} className="w-full">
              {isPending ? <Loader2 className="size-4 animate-spin" /> : <LogIn className="size-4" />}
              Giriş Yap
            </Button>
          </form>
        </Form>
      </AuthCard>
    </>
  )
}
