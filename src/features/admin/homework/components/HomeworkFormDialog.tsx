import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, type Resolver } from 'react-hook-form'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useCreateHomework, useUpdateHomework } from '@/hooks/useHomework'
import { useAllCoursesAdmin } from '@/hooks/useCourses'
import type { HomeworkRow } from '@/types/database'

const NO_COURSE = 'none'

const homeworkSchema = z.object({
  title: z.string().min(2, 'Başlık giriniz.'),
  description: z.string(),
  course_id: z.string(),
  due_date: z.string().min(1, 'Tarih seçiniz.'),
  resource_url: z.string(),
  solution_url: z.string(),
  is_active: z.boolean(),
})

type HomeworkFormValues = z.infer<typeof homeworkSchema>

function toLocalInputValue(iso: string): string {
  const date = new Date(iso)
  const offset = date.getTimezoneOffset()
  const local = new Date(date.getTime() - offset * 60000)
  return local.toISOString().slice(0, 16)
}

const emptyValues: HomeworkFormValues = {
  title: '',
  description: '',
  course_id: NO_COURSE,
  due_date: '',
  resource_url: '',
  solution_url: '',
  is_active: true,
}

type HomeworkFormDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialData: HomeworkRow | null
}

export function HomeworkFormDialog({ open, onOpenChange, initialData }: HomeworkFormDialogProps) {
  const { data: courses } = useAllCoursesAdmin()
  const createMutation = useCreateHomework()
  const updateMutation = useUpdateHomework()
  const isPending = createMutation.isPending || updateMutation.isPending

  const form = useForm<HomeworkFormValues>({
    resolver: zodResolver(homeworkSchema) as Resolver<HomeworkFormValues>,
    defaultValues: emptyValues,
    values: initialData
      ? {
          title: initialData.title,
          description: initialData.description,
          course_id: initialData.course_id ?? NO_COURSE,
          due_date: toLocalInputValue(initialData.due_date),
          resource_url: initialData.resource_url ?? '',
          solution_url: initialData.solution_url ?? '',
          is_active: initialData.is_active,
        }
      : emptyValues,
  })

  async function onSubmit(values: HomeworkFormValues) {
    const payload = {
      ...values,
      course_id: values.course_id === NO_COURSE ? null : values.course_id,
      resource_url: values.resource_url || null,
      solution_url: values.solution_url || null,
      due_date: new Date(values.due_date).toISOString(),
    }
    try {
      if (initialData) {
        await updateMutation.mutateAsync({ id: initialData.id, payload })
        toast.success('Ödev güncellendi.')
      } else {
        await createMutation.mutateAsync(payload)
        toast.success('Ödev oluşturuldu.')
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
          <DialogTitle>{initialData ? 'Ödevi Düzenle' : 'Yeni Ödev'}</DialogTitle>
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
              name="course_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Kurs (opsiyonel)</FormLabel>
                  <Select value={field.value} onValueChange={field.onChange}>
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value={NO_COURSE}>Genel (tüm öğrenciler)</SelectItem>
                      {courses?.map((course) => (
                        <SelectItem key={course.id} value={course.id}>
                          {course.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="due_date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Son Teslim Tarihi</FormLabel>
                    <FormControl>
                      <Input type="datetime-local" {...field} />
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
            <FormField
              control={form.control}
              name="resource_url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Kaynak Bağlantısı (opsiyonel)</FormLabel>
                  <FormControl>
                    <Input placeholder="ör. bir PDF veya sayfa bağlantısı" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="solution_url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Çözüm Bağlantısı (opsiyonel)</FormLabel>
                  <FormControl>
                    <Input placeholder="ör. çözüm PDF'i veya video bağlantısı" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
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
