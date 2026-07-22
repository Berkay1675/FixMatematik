import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useCreateAnnouncement, useUpdateAnnouncement } from '@/hooks/useAnnouncements'
import type { AnnouncementRow } from '@/types/database'

const announcementSchema = z.object({
  title: z.string().min(2, 'Başlık giriniz.'),
  content: z.string().min(2, 'İçerik giriniz.'),
  is_pinned: z.boolean(),
})

type AnnouncementFormValues = z.infer<typeof announcementSchema>

const emptyValues: AnnouncementFormValues = { title: '', content: '', is_pinned: false }

type AnnouncementFormDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialData: AnnouncementRow | null
}

export function AnnouncementFormDialog({ open, onOpenChange, initialData }: AnnouncementFormDialogProps) {
  const createMutation = useCreateAnnouncement()
  const updateMutation = useUpdateAnnouncement()
  const isPending = createMutation.isPending || updateMutation.isPending

  const form = useForm<AnnouncementFormValues>({
    resolver: zodResolver(announcementSchema),
    defaultValues: emptyValues,
    values: initialData
      ? { title: initialData.title, content: initialData.content, is_pinned: initialData.is_pinned }
      : emptyValues,
  })

  async function onSubmit(values: AnnouncementFormValues) {
    const payload = { ...values, published_at: initialData?.published_at ?? new Date().toISOString() }
    try {
      if (initialData) {
        await updateMutation.mutateAsync({ id: initialData.id, payload })
        toast.success('Duyuru güncellendi.')
      } else {
        await createMutation.mutateAsync(payload)
        toast.success('Duyuru oluşturuldu.')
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
          <DialogTitle>{initialData ? 'Duyuruyu Düzenle' : 'Yeni Duyuru'}</DialogTitle>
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
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>İçerik</FormLabel>
                  <FormControl>
                    <Textarea className="min-h-28" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="is_pinned"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center gap-2">
                  <FormControl>
                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <FormLabel>Sabitlenmiş</FormLabel>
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
