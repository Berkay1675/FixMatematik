import { zodResolver } from '@hookform/resolvers/zod'
import { useFieldArray, useForm, type Resolver } from 'react-hook-form'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { Loader2, Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useCreatePackage, useUpdatePackage } from '@/hooks/usePackages'
import type { PackageWithFeatures } from '@/types/content'

const packageSchema = z.object({
  slug: z.string().min(2, 'Slug en az 2 karakter olmalı.'),
  name: z.string().min(2, 'Ad giriniz.'),
  description: z.string(),
  price: z.coerce.number().min(0),
  campaign_price: z.coerce.number().min(0).optional(),
  billing_period: z.string().min(1),
  cta_label: z.string().min(1),
  sort_order: z.coerce.number().int(),
  is_popular: z.boolean(),
  is_recommended: z.boolean(),
  is_active: z.boolean(),
  features: z.array(z.object({ label: z.string().min(1, 'Boş olamaz.') })),
})

type PackageFormValues = z.infer<typeof packageSchema>

const emptyValues: PackageFormValues = {
  slug: '',
  name: '',
  description: '',
  price: 0,
  campaign_price: undefined,
  billing_period: 'aylık',
  cta_label: 'Paketi Seç',
  sort_order: 0,
  is_popular: false,
  is_recommended: false,
  is_active: true,
  features: [],
}

type PackageFormDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialData: PackageWithFeatures | null
}

export function PackageFormDialog({ open, onOpenChange, initialData }: PackageFormDialogProps) {
  const createMutation = useCreatePackage()
  const updateMutation = useUpdatePackage()
  const isPending = createMutation.isPending || updateMutation.isPending

  const form = useForm<PackageFormValues>({
    resolver: zodResolver(packageSchema) as Resolver<PackageFormValues>,
    defaultValues: emptyValues,
    values: initialData
      ? {
          slug: initialData.slug,
          name: initialData.name,
          description: initialData.description,
          price: initialData.price,
          campaign_price: initialData.campaign_price ?? undefined,
          billing_period: initialData.billing_period,
          cta_label: initialData.cta_label,
          sort_order: initialData.sort_order,
          is_popular: initialData.is_popular,
          is_recommended: initialData.is_recommended,
          is_active: initialData.is_active,
          features: initialData.features.map((f) => ({ label: f.label })),
        }
      : emptyValues,
  })

  const { fields, append, remove } = useFieldArray({ control: form.control, name: 'features' })

  async function onSubmit(values: PackageFormValues) {
    const payload = {
      ...values,
      campaign_price: values.campaign_price ?? null,
      features: values.features.map((f) => f.label),
    }
    try {
      if (initialData) {
        await updateMutation.mutateAsync({ id: initialData.id, payload })
        toast.success('Paket güncellendi.')
      } else {
        await createMutation.mutateAsync(payload)
        toast.success('Paket oluşturuldu.')
      }
      onOpenChange(false)
    } catch {
      toast.error('Bir hata oluştu.')
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{initialData ? 'Paketi Düzenle' : 'Yeni Paket'}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Paket Adı</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="slug"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Slug</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Açıklama</FormLabel>
                  <FormControl>
                    <Textarea {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid gap-5 sm:grid-cols-3">
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Fiyat (₺)</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.01" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="campaign_price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Kampanya Fiyatı</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.01" {...field} value={field.value ?? ''} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="billing_period"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Periyot</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="cta_label"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Buton Metni</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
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
            </div>

            <div className="flex flex-wrap gap-6">
              <FormField
                control={form.control}
                name="is_popular"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center gap-2">
                    <FormControl>
                      <Switch checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                    <FormLabel>Popüler</FormLabel>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="is_recommended"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center gap-2">
                    <FormControl>
                      <Switch checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                    <FormLabel>Tavsiye Edilen</FormLabel>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="is_active"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center gap-2">
                    <FormControl>
                      <Switch checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                    <FormLabel>Aktif</FormLabel>
                  </FormItem>
                )}
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label>Özellikler</Label>
              {fields.map((item, index) => (
                <div key={item.id} className="flex items-center gap-2">
                  <FormField
                    control={form.control}
                    name={`features.${index}.label`}
                    render={({ field }) => (
                      <FormItem className="flex-1">
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
                    <Trash2 className="text-destructive size-4" />
                  </Button>
                </div>
              ))}
              <Button type="button" variant="outline" size="sm" className="self-start" onClick={() => append({ label: '' })}>
                <Plus className="size-4" />
                Özellik Ekle
              </Button>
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
