import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, type Resolver } from 'react-hook-form'
import { z } from 'zod'
import toast from 'react-hot-toast'
import * as React from 'react'
import { ImagePlus, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useCreateBanner, useUpdateBanner } from '@/hooks/useBanners'
import { BANNER_IMAGE_MAX_BYTES, deleteBannerImage, uploadBannerImage } from '@/services/supabase/storage'
import type { BannerRow } from '@/types/database'

const bannerSchema = z.object({
  title: z.string().min(2, 'Başlık giriniz.'),
  subtitle: z.string(),
  image_url: z.string().min(4, 'Bir görsel yükleyiniz.'),
  link_url: z.string(),
  sort_order: z.coerce.number().int(),
  is_active: z.boolean(),
})

type BannerFormValues = z.infer<typeof bannerSchema>

const emptyValues: BannerFormValues = {
  title: '',
  subtitle: '',
  image_url: '',
  link_url: '',
  sort_order: 0,
  is_active: true,
}

type BannerFormDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialData: BannerRow | null
}

export function BannerFormDialog({ open, onOpenChange, initialData }: BannerFormDialogProps) {
  const createMutation = useCreateBanner()
  const updateMutation = useUpdateBanner()
  const [isUploading, setIsUploading] = React.useState(false)
  const fileInputRef = React.useRef<HTMLInputElement>(null)
  const isPending = createMutation.isPending || updateMutation.isPending || isUploading

  const form = useForm<BannerFormValues>({
    resolver: zodResolver(bannerSchema) as Resolver<BannerFormValues>,
    defaultValues: emptyValues,
    values: initialData
      ? {
          title: initialData.title,
          subtitle: initialData.subtitle ?? '',
          image_url: initialData.image_url,
          link_url: initialData.link_url ?? '',
          sort_order: initialData.sort_order,
          is_active: initialData.is_active,
        }
      : emptyValues,
  })

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    if (!file.type.startsWith('image/')) {
      toast.error('Lütfen bir görsel dosyası seçin.')
      return
    }
    if (file.size > BANNER_IMAGE_MAX_BYTES) {
      toast.error("Görsel 5 MB'tan küçük olmalıdır.")
      return
    }

    setIsUploading(true)
    try {
      const url = await uploadBannerImage(file)
      form.setValue('image_url', url, { shouldValidate: true, shouldDirty: true })
      toast.success('Görsel yüklendi.')
    } catch {
      toast.error('Görsel yüklenemedi.')
    } finally {
      setIsUploading(false)
    }
  }

  async function onSubmit(values: BannerFormValues) {
    const payload = {
      ...values,
      subtitle: values.subtitle || null,
      link_url: values.link_url || null,
    }
    try {
      if (initialData) {
        await updateMutation.mutateAsync({ id: initialData.id, payload })
        if (initialData.image_url !== values.image_url) {
          void deleteBannerImage(initialData.image_url)
        }
        toast.success('Banner güncellendi.')
      } else {
        await createMutation.mutateAsync(payload)
        toast.success('Banner oluşturuldu.')
      }
      onOpenChange(false)
    } catch {
      toast.error('Bir hata oluştu.')
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] max-w-lg overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{initialData ? 'Bannerı Düzenle' : 'Yeni Banner'}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5">
            <FormField
              control={form.control}
              name="title"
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
              name="subtitle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Alt Başlık (opsiyonel)</FormLabel>
                  <FormControl>
                    <Textarea {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="image_url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Görsel</FormLabel>
                  <FormControl>
                    <div className="flex flex-col gap-3">
                      {field.value ? (
                        <img
                          src={field.value}
                          alt="Banner önizleme"
                          className="border-border/60 h-36 w-full rounded-xl border object-cover"
                        />
                      ) : (
                        <div className="border-border/60 text-muted-foreground flex h-36 w-full items-center justify-center rounded-xl border border-dashed text-sm">
                          Henüz görsel seçilmedi
                        </div>
                      )}
                      <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="self-start"
                        disabled={isUploading}
                        onClick={() => fileInputRef.current?.click()}
                      >
                        {isUploading ? <Loader2 className="size-4 animate-spin" /> : <ImagePlus className="size-4" />}
                        {field.value ? 'Görseli Değiştir' : 'Görsel Yükle'}
                      </Button>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="link_url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tıklama Bağlantısı (opsiyonel)</FormLabel>
                  <FormControl>
                    <Input placeholder="/paketler veya https://..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="sort_order"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sıra</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="is_active"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center gap-2 pt-6">
                    <FormControl>
                      <Switch checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                    <FormLabel>Aktif</FormLabel>
                  </FormItem>
                )}
              />
            </div>
            <Button type="submit" size="lg" disabled={isPending} className="self-end">
              {isPending ? <Loader2 className="size-4 animate-spin" /> : null}
              {initialData ? 'Kaydet' : 'Oluştur'}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
