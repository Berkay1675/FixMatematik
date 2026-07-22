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
import { useCreateCourse, useUpdateCourse } from '@/hooks/useCourses'
import type { CourseRow } from '@/types/database'

const courseSchema = z.object({
  title: z.string().min(2, 'Başlık giriniz.'),
  slug: z.string().min(2, 'Slug giriniz.'),
  description: z.string(),
  cover_image_url: z.string(),
  sort_order: z.coerce.number().int(),
  is_active: z.boolean(),
})

type CourseFormValues = z.infer<typeof courseSchema>

const emptyValues: CourseFormValues = {
  title: '',
  slug: '',
  description: '',
  cover_image_url: '',
  sort_order: 0,
  is_active: true,
}

type CourseFormDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialData: CourseRow | null
}

export function CourseFormDialog({ open, onOpenChange, initialData }: CourseFormDialogProps) {
  const createMutation = useCreateCourse()
  const updateMutation = useUpdateCourse()
  const isPending = createMutation.isPending || updateMutation.isPending

  const form = useForm<CourseFormValues>({
    resolver: zodResolver(courseSchema) as Resolver<CourseFormValues>,
    defaultValues: emptyValues,
    values: initialData
      ? {
          title: initialData.title,
          slug: initialData.slug,
          description: initialData.description,
          cover_image_url: initialData.cover_image_url ?? '',
          sort_order: initialData.sort_order,
          is_active: initialData.is_active,
        }
      : emptyValues,
  })

  async function onSubmit(values: CourseFormValues) {
    const payload = { ...values, cover_image_url: values.cover_image_url || null }
    try {
      if (initialData) {
        await updateMutation.mutateAsync({ id: initialData.id, payload })
        toast.success('Kurs güncellendi.')
      } else {
        await createMutation.mutateAsync(payload)
        toast.success('Kurs oluşturuldu.')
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
          <DialogTitle>{initialData ? 'Kursu Düzenle' : 'Yeni Kurs'}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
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
            <FormField
              control={form.control}
              name="cover_image_url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Kapak Görseli URL (opsiyonel)</FormLabel>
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
