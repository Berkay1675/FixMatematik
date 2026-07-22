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
import { useCreateFaqItem, useUpdateFaqItem } from '@/hooks/useFaqItems'
import type { FaqItemRow } from '@/types/database'

const faqSchema = z.object({
  question: z.string().min(2, 'Soru giriniz.'),
  answer: z.string().min(2, 'Cevap giriniz.'),
  sort_order: z.coerce.number().int(),
  is_active: z.boolean(),
})

type FaqFormValues = z.infer<typeof faqSchema>

const emptyValues: FaqFormValues = { question: '', answer: '', sort_order: 0, is_active: true }

type FaqFormDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialData: FaqItemRow | null
}

export function FaqFormDialog({ open, onOpenChange, initialData }: FaqFormDialogProps) {
  const createMutation = useCreateFaqItem()
  const updateMutation = useUpdateFaqItem()
  const isPending = createMutation.isPending || updateMutation.isPending

  const form = useForm<FaqFormValues>({
    resolver: zodResolver(faqSchema) as Resolver<FaqFormValues>,
    defaultValues: emptyValues,
    values: initialData
      ? {
          question: initialData.question,
          answer: initialData.answer,
          sort_order: initialData.sort_order,
          is_active: initialData.is_active,
        }
      : emptyValues,
  })

  async function onSubmit(values: FaqFormValues) {
    try {
      if (initialData) {
        await updateMutation.mutateAsync({ id: initialData.id, payload: values })
        toast.success('Soru güncellendi.')
      } else {
        await createMutation.mutateAsync(values)
        toast.success('Soru eklendi.')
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
          <DialogTitle>{initialData ? 'Soruyu Düzenle' : 'Yeni Soru'}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5">
            <FormField
              control={form.control}
              name="question"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Soru</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="answer"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Cevap</FormLabel>
                  <FormControl>
                    <Textarea className="min-h-32" {...field} />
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
