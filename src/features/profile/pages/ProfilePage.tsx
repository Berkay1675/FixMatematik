import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { KeyRound, Loader2, Save, User } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { GradientBackdrop } from '@/components/common/GradientBackdrop'
import { Seo } from '@/components/common/Seo'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useAuth } from '@/contexts/AuthContext'
import { useUpdatePassword, useUpdateProfile } from '@/hooks/useProfile'
import { SITE } from '@/constants/site'

const profileSchema = z.object({
  fullName: z.string().min(2, 'Adınızı giriniz.'),
  phone: z.string().optional(),
})

type ProfileValues = z.infer<typeof profileSchema>

const passwordSchema = z
  .object({
    password: z.string().min(6, 'Şifre en az 6 karakter olmalıdır.'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Şifreler eşleşmiyor.',
    path: ['confirmPassword'],
  })

type PasswordValues = z.infer<typeof passwordSchema>

export default function ProfilePage() {
  const { profile } = useAuth()
  const updateProfile = useUpdateProfile()
  const updatePassword = useUpdatePassword()

  const profileForm = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    values: { fullName: profile?.full_name ?? '', phone: profile?.phone ?? '' },
  })

  const passwordForm = useForm<PasswordValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  })

  async function onSaveProfile(values: ProfileValues) {
    try {
      await updateProfile.mutateAsync({ full_name: values.fullName, phone: values.phone || null })
      toast.success('Profiliniz güncellendi.')
    } catch {
      toast.error('Profil güncellenemedi.')
    }
  }

  async function onChangePassword(values: PasswordValues) {
    try {
      await updatePassword.mutateAsync(values.password)
      toast.success('Şifreniz güncellendi.')
      passwordForm.reset()
    } catch {
      toast.error('Şifre güncellenemedi.')
    }
  }

  const initials = (profile?.full_name || profile?.email || '?').slice(0, 1).toUpperCase()

  return (
    <>
      <Seo title={`Profilim | ${SITE.name}`} description="Hesap bilgilerinizi yönetin." noindex />
      <section className="relative overflow-hidden py-16">
        <GradientBackdrop />
        <Container className="mx-auto flex max-w-2xl flex-col gap-8">
          <div className="flex items-center gap-4">
            <Avatar className="size-16">
              <AvatarFallback className="text-xl">{initials}</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">{profile?.full_name || 'Profilim'}</h1>
              <div className="mt-1 flex items-center gap-2">
                <span className="text-muted-foreground text-sm">{profile?.email}</span>
                {profile?.role === 'admin' ? <Badge variant="accent">Yönetici</Badge> : null}
              </div>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="size-4" />
                Hesap Bilgileri
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...profileForm}>
                <form onSubmit={profileForm.handleSubmit(onSaveProfile)} className="flex flex-col gap-5">
                  <FormField
                    control={profileForm.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Ad Soyad</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={profileForm.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Telefon</FormLabel>
                        <FormControl>
                          <Input type="tel" placeholder="05XX XXX XX XX" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={updateProfile.isPending} className="self-start">
                    {updateProfile.isPending ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
                    Kaydet
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <KeyRound className="size-4" />
                Şifre Değiştir
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...passwordForm}>
                <form onSubmit={passwordForm.handleSubmit(onChangePassword)} className="flex flex-col gap-5">
                  <FormField
                    control={passwordForm.control}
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
                    control={passwordForm.control}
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
                  <Button type="submit" variant="outline" disabled={updatePassword.isPending} className="self-start">
                    {updatePassword.isPending ? <Loader2 className="size-4 animate-spin" /> : <KeyRound className="size-4" />}
                    Şifreyi Güncelle
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </Container>
      </section>
    </>
  )
}
