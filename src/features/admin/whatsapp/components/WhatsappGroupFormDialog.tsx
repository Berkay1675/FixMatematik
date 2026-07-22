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
import { useCreateWhatsappGroup, useUpdateWhatsappGroup } from '@/hooks/useWhatsappGroups'
import type { WhatsappGroupRow } from '@/types/database'

const groupSchema = z.object({
  title: z.string().min(2, 'Başlık giriniz.'),
  description: z.string(),
  image_url: z.string(),
  join_url: z.string().min(4, 'Katılım bağlantısı giriniz.'),
  sort_order: z.coerce.number().int(),
  is_active: z.boolean(),
})

type GroupFormValues = z.infer<typeof groupSchema>

const emptyValues: GroupFormValues = {
  title: '',
  description: '',
  image_url: '',
  join_url: '',
  sort_order: 0,
  is_active: true,
}

type WhatsappGroupFormDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialData: WhatsappGroupRow | null
}

export function WhatsappGroupFormDialog({ open, onOpenChange, initialData }: WhatsappGroupFormDialogProps) {
  const createMutation = useCreateWhatsappGroup()
  const updateMutation = useUpdateWhatsappGroup()
  const isPending = createMutation.isPending || updateMutation.isPending

  const form = useForm<GroupFormValues>({
    resolver: zodResolver(groupSchema) as Resolver<GroupFormValues>,
    defaultValues: emptyValues,
    values: initialData
      ? {
          title: initialData.title,
          description: initialData.description,
          image_url: initialData.image_url ?? '',
          join_url: initialData.join_url,
          sort_order: initialData.sort_order,
          is_active: initialData.is_active,
        }
      : emptyValues,
  })

  async function onSubmit(values: GroupFormValues) {
    const payload = { ...values, image_url: values.image_url || null }
    try {
      if (initialData) {
        await updateMutation.mutateAsync({ id: initialData.id, payload })
        toast.success('Grup güncellendi.')
      } else {
        await createMutation.mutateAsync(payload)
        toast.success('Grup eklendi.')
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
          <DialogTitle>{initialData ? 'Grubu Düzenle' : 'Yeni WhatsApp Grubu'}</DialogTitle>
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
              name="join_url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Katılım Bağlantısı</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="image_url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Görsel URL (opsiyonel)</FormLabel>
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
