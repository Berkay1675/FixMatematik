import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, type Resolver } from 'react-hook-form'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useCreateTestimonial, useUpdateTestimonial } from '@/hooks/useTestimonials'
import type { TestimonialRow } from '@/types/database'

const testimonialSchema = z.object({
  name: z.string().min(2, 'Ad giriniz.'),
  role: z.string(),
  photo_url: z.string(),
  rating: z.coerce.number().int().min(1).max(5),
  comment: z.string().min(2, 'Yorum giriniz.'),
  sort_order: z.coerce.number().int(),
  is_active: z.boolean(),
})

type TestimonialFormValues = z.infer<typeof testimonialSchema>

const emptyValues: TestimonialFormValues = {
  name: '',
  role: '',
  photo_url: '',
  rating: 5,
  comment: '',
  sort_order: 0,
  is_active: true,
}

type TestimonialFormDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialData: TestimonialRow | null
}

export function TestimonialFormDialog({ open, onOpenChange, initialData }: TestimonialFormDialogProps) {
  const createMutation = useCreateTestimonial()
  const updateMutation = useUpdateTestimonial()
  const isPending = createMutation.isPending || updateMutation.isPending

  const form = useForm<TestimonialFormValues>({
    resolver: zodResolver(testimonialSchema) as Resolver<TestimonialFormValues>,
    defaultValues: emptyValues,
    values: initialData
      ? {
          name: initialData.name,
          role: initialData.role ?? '',
          photo_url: initialData.photo_url ?? '',
          rating: initialData.rating,
          comment: initialData.comment,
          sort_order: initialData.sort_order,
          is_active: initialData.is_active,
        }
      : emptyValues,
  })

  async function onSubmit(values: TestimonialFormValues) {
    const payload = { ...values, role: values.role || null, photo_url: values.photo_url || null }
    try {
      if (initialData) {
        await updateMutation.mutateAsync({ id: initialData.id, payload })
        toast.success('Yorum güncellendi.')
      } else {
        await createMutation.mutateAsync(payload)
        toast.success('Yorum eklendi.')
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
          <DialogTitle>{initialData ? 'Yorumu Düzenle' : 'Yeni Yorum'}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="name"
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
                control={form.control}
                name="role"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Unvan (opsiyonel)</FormLabel>
                    <FormControl>
                      <Input placeholder="ör. LGS 2025 Mezunu" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="comment"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Yorum</FormLabel>
                  <FormControl>
                    <Textarea {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="photo_url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Fotoğraf URL (opsiyonel)</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid gap-5 sm:grid-cols-3">
              <FormField
                control={form.control}
                name="rating"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Puan (1-5)</FormLabel>
                    <FormControl>
                      <Input type="number" min={1} max={5} {...field} />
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
