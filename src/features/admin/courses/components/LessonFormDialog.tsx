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
import { useCreateLesson, useUpdateLesson } from '@/hooks/useCourses'
import type { LessonWithAttachments } from '@/types/content'

const lessonSchema = z.object({
  title: z.string().min(2, 'Başlık giriniz.'),
  description: z.string(),
  youtube_id: z.string().min(3, 'YouTube video ID giriniz.'),
  duration_seconds: z.coerce.number().int().min(0),
  sort_order: z.coerce.number().int(),
  is_active: z.boolean(),
  attachments: z.array(z.object({ label: z.string().min(1, 'Boş olamaz.'), file_url: z.string().min(1, 'Boş olamaz.') })),
})

type LessonFormValues = z.infer<typeof lessonSchema>

const emptyValues: LessonFormValues = {
  title: '',
  description: '',
  youtube_id: '',
  duration_seconds: 0,
  sort_order: 0,
  is_active: true,
  attachments: [],
}

type LessonFormDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  courseId: string
  initialData: LessonWithAttachments | null
}

export function LessonFormDialog({ open, onOpenChange, courseId, initialData }: LessonFormDialogProps) {
  const createMutation = useCreateLesson(courseId)
  const updateMutation = useUpdateLesson(courseId)
  const isPending = createMutation.isPending || updateMutation.isPending

  const form = useForm<LessonFormValues>({
    resolver: zodResolver(lessonSchema) as Resolver<LessonFormValues>,
    defaultValues: emptyValues,
    values: initialData
      ? {
          title: initialData.title,
          description: initialData.description,
          youtube_id: initialData.youtube_id,
          duration_seconds: initialData.duration_seconds,
          sort_order: initialData.sort_order,
          is_active: initialData.is_active,
          attachments: initialData.attachments.map((a) => ({ label: a.label, file_url: a.file_url })),
        }
      : emptyValues,
  })

  const { fields, append, remove } = useFieldArray({ control: form.control, name: 'attachments' })

  async function onSubmit(values: LessonFormValues) {
    try {
      if (initialData) {
        await updateMutation.mutateAsync({ id: initialData.id, payload: values })
        toast.success('Ders güncellendi.')
      } else {
        await createMutation.mutateAsync(values)
        toast.success('Ders eklendi.')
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
          <DialogTitle>{initialData ? 'Dersi Düzenle' : 'Yeni Ders'}</DialogTitle>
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
              name="youtube_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>YouTube Video ID</FormLabel>
                  <FormControl>
                    <Input placeholder="ör. dQw4w9WgXcQ" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid gap-5 sm:grid-cols-3">
              <FormField
                control={form.control}
                name="duration_seconds"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Süre (saniye)</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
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

            <div className="flex flex-col gap-2">
              <Label>Ders Materyalleri</Label>
              {fields.map((item, index) => (
                <div key={item.id} className="flex items-center gap-2">
                  <FormField
                    control={form.control}
                    name={`attachments.${index}.label`}
                    render={({ field }) => (
                      <FormItem className="w-40">
                        <FormControl>
                          <Input placeholder="Etiket" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={`attachments.${index}.file_url`}
                    render={({ field }) => (
                      <FormItem className="flex-1">
                        <FormControl>
                          <Input placeholder="Dosya URL" {...field} />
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
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="self-start"
                onClick={() => append({ label: '', file_url: '' })}
              >
                <Plus className="size-4" />
                Materyal Ekle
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
