import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useCreateExam, useUpdateExam } from '@/hooks/useExams'
import type { ExamRow } from '@/types/database'

const examSchema = z.object({
  title: z.string().min(2, 'Başlık giriniz.'),
  exam_date: z.string().min(1, 'Tarih seçiniz.'),
  exam_type: z.string(),
})

type ExamFormValues = z.infer<typeof examSchema>

const emptyValues: ExamFormValues = { title: '', exam_date: '', exam_type: '' }

type ExamFormDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialData: ExamRow | null
}

export function ExamFormDialog({ open, onOpenChange, initialData }: ExamFormDialogProps) {
  const createMutation = useCreateExam()
  const updateMutation = useUpdateExam()
  const isPending = createMutation.isPending || updateMutation.isPending

  const form = useForm<ExamFormValues>({
    resolver: zodResolver(examSchema),
    defaultValues: emptyValues,
    values: initialData
      ? { title: initialData.title, exam_date: initialData.exam_date, exam_type: initialData.exam_type ?? '' }
      : emptyValues,
  })

  async function onSubmit(values: ExamFormValues) {
    const payload = { ...values, exam_type: values.exam_type || null }
    try {
      if (initialData) {
        await updateMutation.mutateAsync({ id: initialData.id, payload })
        toast.success('Sınav güncellendi.')
      } else {
        await createMutation.mutateAsync(payload)
        toast.success('Sınav oluşturuldu.')
      }
      onOpenChange(false)
    } catch {
      toast.error('Bir hata oluştu.')
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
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
                    <Input placeholder="ör. Nisan Ayı Genel Deneme" {...field} />
                  </FormControl>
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
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="exam_type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sınav Türü (opsiyonel)</FormLabel>
                    <FormControl>
                      <Input placeholder="ör. LGS, TYT, AYT" {...field} />
                    </FormControl>
                    <FormMessage />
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
