import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, type Resolver } from 'react-hook-form'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useCreateLiveSession, useUpdateLiveSession } from '@/hooks/useLiveSessions'
import { useAllCoursesAdmin } from '@/hooks/useCourses'
import type { LiveSessionRow } from '@/types/database'

const NO_COURSE = 'none'

const sessionSchema = z.object({
  title: z.string().min(2, 'Başlık giriniz.'),
  description: z.string(),
  course_id: z.string(),
  starts_at: z.string().min(1, 'Tarih seçiniz.'),
  meeting_url: z.string().min(4, 'Bağlantı giriniz.'),
  sort_order: z.coerce.number().int(),
})

type SessionFormValues = z.infer<typeof sessionSchema>

function toLocalInputValue(iso: string): string {
  const date = new Date(iso)
  const offset = date.getTimezoneOffset()
  const local = new Date(date.getTime() - offset * 60000)
  return local.toISOString().slice(0, 16)
}

const emptyValues: SessionFormValues = {
  title: '',
  description: '',
  course_id: NO_COURSE,
  starts_at: '',
  meeting_url: '',
  sort_order: 0,
}

type LiveSessionFormDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialData: LiveSessionRow | null
}

export function LiveSessionFormDialog({ open, onOpenChange, initialData }: LiveSessionFormDialogProps) {
  const { data: courses } = useAllCoursesAdmin()
  const createMutation = useCreateLiveSession()
  const updateMutation = useUpdateLiveSession()
  const isPending = createMutation.isPending || updateMutation.isPending

  const form = useForm<SessionFormValues>({
    resolver: zodResolver(sessionSchema) as Resolver<SessionFormValues>,
    defaultValues: emptyValues,
    values: initialData
      ? {
          title: initialData.title,
          description: initialData.description,
          course_id: initialData.course_id ?? NO_COURSE,
          starts_at: toLocalInputValue(initialData.starts_at),
          meeting_url: initialData.meeting_url,
          sort_order: initialData.sort_order,
        }
      : emptyValues,
  })

  async function onSubmit(values: SessionFormValues) {
    const payload = {
      ...values,
      course_id: values.course_id === NO_COURSE ? null : values.course_id,
      starts_at: new Date(values.starts_at).toISOString(),
    }
    try {
      if (initialData) {
        await updateMutation.mutateAsync({ id: initialData.id, payload })
        toast.success('Canlı ders güncellendi.')
      } else {
        await createMutation.mutateAsync(payload)
        toast.success('Canlı ders oluşturuldu.')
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
          <DialogTitle>{initialData ? 'Canlı Dersi Düzenle' : 'Yeni Canlı Ders'}</DialogTitle>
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
                      <SelectItem value={NO_COURSE}>Genel (kurs seçilmedi)</SelectItem>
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
                name="starts_at"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tarih &amp; Saat</FormLabel>
                    <FormControl>
                      <Input type="datetime-local" {...field} />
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
            <FormField
              control={form.control}
              name="meeting_url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Bağlantı (Zoom/Meet)</FormLabel>
                  <FormControl>
                    <Input {...field} />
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
