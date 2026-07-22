import * as React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { CheckCircle2, KeyRound, Loader2 } from 'lucide-react'
import { Seo } from '@/components/common/Seo'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useUpdatePassword } from '@/hooks/useProfile'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/constants/site'
import { AuthCard } from '@/features/auth/components/AuthCard'

const resetSchema = z
  .object({
    password: z.string().min(6, 'Şifre en az 6 karakter olmalıdır.'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Şifreler eşleşmiyor.',
    path: ['confirmPassword'],
  })

type ResetValues = z.infer<typeof resetSchema>

export default function ResetPasswordPage() {
  const navigate = useNavigate()
  const { mutateAsync, isPending } = useUpdatePassword()
  const [done, setDone] = React.useState(false)

  const form = useForm<ResetValues>({
    resolver: zodResolver(resetSchema),
    defaultValues: { password: '', confirmPassword: '' },
  })

  async function onSubmit(values: ResetValues) {
    try {
      await mutateAsync(values.password)
      setDone(true)
    } catch {
      toast.error('Şifre güncellenemedi. Bağlantının süresi dolmuş olabilir.')
    }
  }

  if (done) {
    return (
      <>
        <Seo title={`Şifre Sıfırlandı | ${SITE.name}`} description="Şifreniz başarıyla güncellendi." noindex />
        <AuthCard title="Şifreniz güncellendi" description="Yeni şifrenizle giriş yapabilirsiniz.">
          <div className="flex flex-col items-center gap-4 text-center">
            <span className="bg-success/15 text-success flex size-14 items-center justify-center rounded-2xl">
              <CheckCircle2 className="size-7" />
            </span>
            <Button className="w-full" onClick={() => navigate(ROUTES.home)}>
              Ana Sayfaya Dön
            </Button>
          </div>
        </AuthCard>
      </>
    )
  }

  return (
    <>
      <Seo title={`Şifre Sıfırla | ${SITE.name}`} description="Yeni şifrenizi belirleyin." noindex />
      <AuthCard
        title="Yeni Şifre Belirle"
        description="Hesabınız için yeni bir şifre girin."
        footer={
          <span className="text-muted-foreground">
            <Link to={ROUTES.login} className="text-primary font-medium">
              Giriş sayfasına dön
            </Link>
          </span>
        }
      >
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5">
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Yeni Şifre</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="••••••••" autoComplete="new-password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Yeni Şifre (Tekrar)</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="••••••••" autoComplete="new-password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" size="lg" disabled={isPending} className="w-full">
              {isPending ? <Loader2 className="size-4 animate-spin" /> : <KeyRound className="size-4" />}
              Şifreyi Güncelle
            </Button>
          </form>
        </Form>
      </AuthCard>
    </>
  )
}
