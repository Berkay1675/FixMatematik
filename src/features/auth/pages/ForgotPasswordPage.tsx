import * as React from 'react'
import { Link } from 'react-router-dom'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Loader2, MailCheck, Send } from 'lucide-react'
import { Seo } from '@/components/common/Seo'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useRequestPasswordReset } from '@/hooks/useAuthActions'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/constants/site'
import { AuthCard } from '@/features/auth/components/AuthCard'

const forgotSchema = z.object({
  email: z.string().email('Geçerli bir e-posta adresi giriniz.'),
})

type ForgotValues = z.infer<typeof forgotSchema>

export default function ForgotPasswordPage() {
  const { mutateAsync, isPending } = useRequestPasswordReset()
  const [submittedEmail, setSubmittedEmail] = React.useState<string | null>(null)

  const form = useForm<ForgotValues>({
    resolver: zodResolver(forgotSchema),
    defaultValues: { email: '' },
  })

  async function onSubmit(values: ForgotValues) {
    await mutateAsync(values.email)
    setSubmittedEmail(values.email)
  }

  if (submittedEmail) {
    return (
      <>
        <Seo title={`Şifremi Unuttum | ${SITE.name}`} description="Şifre sıfırlama bağlantısı gönderildi." noindex />
        <AuthCard title="Bağlantı gönderildi" description={`${submittedEmail} adresine bir şifre sıfırlama bağlantısı gönderdik.`}>
          <div className="flex flex-col items-center gap-4 text-center">
            <span className="bg-accent text-primary flex size-14 items-center justify-center rounded-2xl">
              <MailCheck className="size-7" />
            </span>
            <p className="text-muted-foreground text-sm">
              Gelen kutunuzdaki bağlantıya tıklayarak yeni bir şifre belirleyebilirsiniz.
            </p>
            <Button asChild variant="outline" className="w-full">
              <Link to={ROUTES.login}>Giriş sayfasına dön</Link>
            </Button>
          </div>
        </AuthCard>
      </>
    )
  }

  return (
    <>
      <Seo title={`Şifremi Unuttum | ${SITE.name}`} description="Şifrenizi sıfırlamak için e-postanızı girin." noindex />
      <AuthCard
        title="Şifremi Unuttum"
        description="Hesabınıza bağlı e-posta adresini girin, size bir sıfırlama bağlantısı gönderelim."
        footer={
          <span className="text-muted-foreground">
            Şifrenizi hatırladınız mı?{' '}
            <Link to={ROUTES.login} className="text-primary font-medium">
              Giriş yapın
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
            <Button type="submit" size="lg" disabled={isPending} className="w-full">
              {isPending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
              Sıfırlama Bağlantısı Gönder
            </Button>
          </form>
        </Form>
      </AuthCard>
    </>
  )
}
