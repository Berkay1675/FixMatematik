import { zodResolver } from '@hookform/resolvers/zod'
import { useFieldArray, useForm, type Resolver } from 'react-hook-form'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { Loader2, Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useUpsertExamResult } from '@/hooks/useExams'
import type { ExamResultWithStudent } from '@/types/content'
import type { ProfileRow } from '@/types/database'

const subjectSchema = z.object({
  subject: z.string().min(1, 'Ders adı giriniz.'),
  correct: z.coerce.number().min(0),
  wrong: z.coerce.number().min(0),
  blank: z.coerce.number().min(0),
  net: z.coerce.number(),
})

const resultSchema = z.object({
  student_id: z.string().min(1, 'Öğrenci seçiniz.'),
  total_net: z.coerce.number(),
  subjects: z.array(subjectSchema),
})

type ResultFormValues = z.infer<typeof resultSchema>

const emptyValues: ResultFormValues = { student_id: '', total_net: 0, subjects: [] }

type ExamResultFormDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  examId: string
  students: ProfileRow[]
  initialData: ExamResultWithStudent | null
}

export function ExamResultFormDialog({ open, onOpenChange, examId, students, initialData }: ExamResultFormDialogProps) {
  const upsertMutation = useUpsertExamResult(examId)

  const form = useForm<ResultFormValues>({
    resolver: zodResolver(resultSchema) as Resolver<ResultFormValues>,
    defaultValues: emptyValues,
    values: initialData
      ? {
          student_id: initialData.student_id,
          total_net: initialData.total_net,
          subjects: initialData.subjects.map((s) => ({ subject: s.subject, correct: s.correct, wrong: s.wrong, blank: s.blank, net: s.net })),
        }
      : emptyValues,
  })

  const { fields, append, remove } = useFieldArray({ control: form.control, name: 'subjects' })

  async function onSubmit(values: ResultFormValues) {
    try {
      await upsertMutation.mutateAsync(values)
      toast.success('Sonuç kaydedildi.')
      onOpenChange(false)
    } catch {
      toast.error('Bir hata oluştu.')
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{initialData ? 'Sonucu Düzenle' : 'Yeni Sonuç'}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="student_id"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Öğrenci</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange} disabled={Boolean(initialData)}>
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Öğrenci seçin" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {students.map((student) => (
                          <SelectItem key={student.id} value={student.id}>
                            {student.full_name || student.email}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="total_net"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Toplam Net</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.01" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label>Ders Bazlı Sonuçlar</Label>
              {fields.map((item, index) => (
                <div key={item.id} className="grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr_auto] items-center gap-2">
                  <FormField
                    control={form.control}
                    name={`subjects.${index}.subject`}
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input placeholder="Ders" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={`subjects.${index}.correct`}
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input type="number" step="0.01" placeholder="Doğru" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={`subjects.${index}.wrong`}
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input type="number" step="0.01" placeholder="Yanlış" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={`subjects.${index}.blank`}
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input type="number" step="0.01" placeholder="Boş" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={`subjects.${index}.net`}
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input type="number" step="0.01" placeholder="Net" {...field} />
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
                onClick={() => append({ subject: '', correct: 0, wrong: 0, blank: 0, net: 0 })}
              >
                <Plus className="size-4" />
                Ders Ekle
              </Button>
            </div>

            <Button type="submit" size="lg" disabled={upsertMutation.isPending} className="self-end">
              {upsertMutation.isPending ? <Loader2 className="size-4 animate-spin" /> : null}
              {initialData ? 'Kaydet' : 'Oluştur'}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
