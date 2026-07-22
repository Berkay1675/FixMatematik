import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, type Resolver } from 'react-hook-form'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { Loader2, Save } from 'lucide-react'
import { AdminPageHeader } from '@/components/admin/AdminPageHeader'
import { Container } from '@/components/common/Container'
import { ErrorState } from '@/components/common/ErrorState'
import { PageLoader } from '@/components/common/PageLoader'
import { Seo } from '@/components/common/Seo'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useSiteSettings, useUpdateSiteSettings } from '@/hooks/useSiteSettings'
import { SITE } from '@/constants/site'

const settingsSchema = z.object({
  hero_headline: z.string().min(2),
  hero_subtitle: z.string(),
  hero_cta_primary_label: z.string().min(1),
  hero_cta_secondary_label: z.string().min(1),
  stat_students: z.coerce.number().int().min(0),
  stat_teachers: z.coerce.number().int().min(0),
  stat_satisfaction: z.coerce.number().int().min(0).max(100),
  phone: z.string().min(1),
  whatsapp_number: z.string().min(1),
  email: z.string().email(),
  address: z.string(),
  instagram_url: z.string(),
  youtube_url: z.string(),
  map_embed_url: z.string(),
  lgs_exam_date: z.string(),
  yks_exam_date: z.string(),
})

type SettingsFormValues = z.infer<typeof settingsSchema>

export default function SiteSettingsAdminPage() {
  const { data: settings, isLoading, isError, refetch } = useSiteSettings()
  const updateMutation = useUpdateSiteSettings()

  const form = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema) as Resolver<SettingsFormValues>,
    values: settings
      ? {
          hero_headline: settings.hero_headline,
          hero_subtitle: settings.hero_subtitle,
          hero_cta_primary_label: settings.hero_cta_primary_label,
          hero_cta_secondary_label: settings.hero_cta_secondary_label,
          stat_students: settings.stat_students,
          stat_teachers: settings.stat_teachers,
          stat_satisfaction: settings.stat_satisfaction,
          phone: settings.phone,
          whatsapp_number: settings.whatsapp_number,
          email: settings.email,
          address: settings.address,
          instagram_url: settings.instagram_url ?? '',
          youtube_url: settings.youtube_url ?? '',
          map_embed_url: settings.map_embed_url ?? '',
          lgs_exam_date: settings.lgs_exam_date ?? '',
          yks_exam_date: settings.yks_exam_date ?? '',
        }
      : undefined,
  })

  async function onSubmit(values: SettingsFormValues) {
    const payload = {
      ...values,
      instagram_url: values.instagram_url || null,
      youtube_url: values.youtube_url || null,
      map_embed_url: values.map_embed_url || null,
      lgs_exam_date: values.lgs_exam_date || null,
      yks_exam_date: values.yks_exam_date || null,
    }
    try {
      await updateMutation.mutateAsync(payload)
      toast.success('Site ayarları güncellendi.')
    } catch {
      toast.error('Ayarlar güncellenemedi.')
    }
  }

  if (isLoading) return <PageLoader />
  if (isError || !settings) {
    return (
      <Container className="py-8">
        <ErrorState onRetry={() => refetch()} />
      </Container>
    )
  }

  return (
    <>
      <Seo title={`Site Ayarları | ${SITE.name} Admin`} description="Site ayarlarını yönetin." />
      <Container className="flex flex-col gap-6 py-8">
        <AdminPageHeader title="Site Ayarları" description="Ana sayfa metinleri, istatistikler ve iletişim bilgileri." />

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Hero Bölümü</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-5">
                <FormField
                  control={form.control}
                  name="hero_headline"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Başlık</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="hero_subtitle"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Alt Başlık</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="hero_cta_primary_label"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Birincil Buton</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="hero_cta_secondary_label"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>İkincil Buton</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>İstatistikler</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-5 sm:grid-cols-3">
                <FormField
                  control={form.control}
                  name="stat_students"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Mutlu Öğrenci</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="stat_teachers"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Uzman Öğretmen</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="stat_satisfaction"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Memnuniyet (%)</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Sınav Geri Sayımı</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-5 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="lgs_exam_date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>LGS Sınav Tarihi</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="yks_exam_date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>YKS Sınav Tarihi</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>İletişim &amp; Sosyal Medya</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-5 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Telefon</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="whatsapp_number"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>WhatsApp Numarası</FormLabel>
                      <FormControl>
                        <Input {...field} />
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
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Adres</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="instagram_url"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Instagram URL</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="youtube_url"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>YouTube URL</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="map_embed_url"
                  render={({ field }) => (
                    <FormItem className="sm:col-span-2">
                      <FormLabel>Google Maps Embed URL</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            <Button type="submit" size="lg" disabled={updateMutation.isPending} className="self-end">
              {updateMutation.isPending ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
              Kaydet
            </Button>
          </form>
        </Form>
      </Container>
    </>
  )
}
