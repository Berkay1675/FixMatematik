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
import { useCreateExamLink, useUpdateExamLink } from '@/hooks/useExamLinks'
import { useAllCoursesAdmin } from '@/hooks/useCourses'
import type { ExamLinkRow } from '@/types/database'

const NO_COURSE = 'none'

const examLinkSchema = z.object({
  title: z.string().min(2, 'Başlık giriniz.'),
  description: z.string(),
  course_id: z.string(),
  exam_date: z.string().min(1, 'Tarih seçiniz.'),
  resource_url: z.string(),
  is_active: z.boolean(),
})

type ExamLinkFormValues = z.infer<typeof examLinkSchema>

function toLocalInputValue(iso: string): string {
  const date = new Date(iso)
  const offset = date.getTimezoneOffset()
  const local = new Date(date.getTime() - offset * 60000)
  return local.toISOString().slice(0, 16)
}

const emptyValues: ExamLinkFormValues = {
  title: '',
  description: '',
  course_id: NO_COURSE,
  exam_date: '',
  resource_url: '',
  is_active: true,
}

type ExamLinkFormDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialData: ExamLinkRow | null
}

export function ExamLinkFormDialog({ open, onOpenChange, initialData }: ExamLinkFormDialogProps) {
  const { data: courses } = useAllCoursesAdmin()
  const createMutation = useCreateExamLink()
  const updateMutation = useUpdateExamLink()
  const isPending = createMutation.isPending || updateMutation.isPending

  const form = useForm<ExamLinkFormValues>({
    resolver: zodResolver(examLinkSchema) as Resolver<ExamLinkFormValues>,
    defaultValues: emptyValues,
    values: initialData
      ? {
          title: initialData.title,
          description: initialData.description,
          course_id: initialData.course_id ?? NO_COURSE,
          exam_date: toLocalInputValue(initialData.exam_date),
          resource_url: initialData.resource_url ?? '',
          is_active: initialData.is_active,
        }
      : emptyValues,
  })

  async function onSubmit(values: ExamLinkFormValues) {
    const payload = {
      ...values,
      course_id: values.course_id === NO_COURSE ? null : values.course_id,
      resource_url: values.resource_url || null,
      exam_date: new Date(values.exam_date).toISOString(),
    }
    try {
      if (initialData) {
        await updateMutation.mutateAsync({ id: initialData.id, payload })
        toast.success('Sınav güncellendi.')
      } else {
        await createMutation.mutateAsync(payload)
        toast.success('Sınav eklendi.')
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
          <DialogTitle>{initialData ? 'Sınavı Düzenle' : 'Yeni Sınav'}</DialogTitle>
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
                    <Input placeholder="ör. Nisan Ayı LGS Denemesi" {...field} />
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
                name="exam_date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sınav Tarihi</FormLabel>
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
                  <FormLabel>Sınav Bağlantısı (opsiyonel)</FormLabel>
                  <FormControl>
                    <Input placeholder="ör. sınavın yapılacağı bağlantı" {...field} />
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
