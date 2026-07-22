import * as React from 'react'
import { Link } from 'react-router-dom'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Loader2, MailCheck, UserPlus } from 'lucide-react'
import { Seo } from '@/components/common/Seo'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useSignUp } from '@/hooks/useAuthActions'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/constants/site'
import { AuthCard } from '@/features/auth/components/AuthCard'

const registerSchema = z
  .object({
    fullName: z.string().min(2, 'Adınızı giriniz.'),
    email: z.string().email('Geçerli bir e-posta adresi giriniz.'),
    phone: z.string().optional(),
    password: z.string().min(6, 'Şifre en az 6 karakter olmalıdır.'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Şifreler eşleşmiyor.',
    path: ['confirmPassword'],
  })

type RegisterValues = z.infer<typeof registerSchema>

export default function RegisterPage() {
  const { mutateAsync, isPending } = useSignUp()
  const [formError, setFormError] = React.useState<string | null>(null)
  const [submittedEmail, setSubmittedEmail] = React.useState<string | null>(null)

  const form = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: '', email: '', phone: '', password: '', confirmPassword: '' },
  })

  async function onSubmit(values: RegisterValues) {
    setFormError(null)
    try {
      await mutateAsync({ email: values.email, password: values.password, fullName: values.fullName, phone: values.phone })
      setSubmittedEmail(values.email)
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Kayıt sırasında bir hata oluştu.')
    }
  }

  if (submittedEmail) {
    return (
      <>
        <Seo title={`Kayıt | ${SITE.name}`} description="E-postanızı onaylayın." noindex />
        <AuthCard title="E-postanızı kontrol edin" description={`${submittedEmail} adresine bir onay bağlantısı gönderdik.`}>
          <div className="flex flex-col items-center gap-4 text-center">
            <span className="bg-accent text-primary flex size-14 items-center justify-center rounded-2xl">
              <MailCheck className="size-7" />
            </span>
            <p className="text-muted-foreground text-sm">
              Hesabınızı etkinleştirmek için gelen kutunuzdaki bağlantıya tıklayın. Ardından giriş yapabilirsiniz.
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
      <Seo title={`Kayıt Ol | ${SITE.name}`} description="FixMatematik'te ücretsiz hesap oluşturun." noindex />
      <AuthCard
        title="Hesap Oluştur"
        description="LGS ve YKS hazırlığına hemen başlamak için kayıt olun."
        footer={
          <span className="text-muted-foreground">
            Zaten hesabınız var mı?{' '}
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
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Ad Soyad</FormLabel>
                  <FormControl>
                    <Input placeholder="Adınız Soyadınız" autoComplete="name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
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
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Telefon (opsiyonel)</FormLabel>
                  <FormControl>
                    <Input type="tel" placeholder="05XX XXX XX XX" autoComplete="tel" {...field} />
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
                  <FormLabel>Şifre</FormLabel>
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
                  <FormLabel>Şifre (Tekrar)</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="••••••••" autoComplete="new-password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {formError ? <p className="text-destructive text-sm font-medium">{formError}</p> : null}

            <Button type="submit" size="lg" disabled={isPending} className="w-full">
              {isPending ? <Loader2 className="size-4 animate-spin" /> : <UserPlus className="size-4" />}
              Kayıt Ol
            </Button>
          </form>
        </Form>
      </AuthCard>
    </>
  )
}
