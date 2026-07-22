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
import { useCreateVideo, useUpdateVideo } from '@/hooks/useVideos'
import type { VideoRow } from '@/types/database'

const videoSchema = z.object({
  title: z.string().min(2, 'Başlık giriniz.'),
  description: z.string(),
  youtube_id: z.string().min(3, 'YouTube video ID giriniz.'),
  thumbnail_url: z.string(),
  sort_order: z.coerce.number().int(),
  is_active: z.boolean(),
})

type VideoFormValues = z.infer<typeof videoSchema>

const emptyValues: VideoFormValues = {
  title: '',
  description: '',
  youtube_id: '',
  thumbnail_url: '',
  sort_order: 0,
  is_active: true,
}

type VideoFormDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialData: VideoRow | null
}

export function VideoFormDialog({ open, onOpenChange, initialData }: VideoFormDialogProps) {
  const createMutation = useCreateVideo()
  const updateMutation = useUpdateVideo()
  const isPending = createMutation.isPending || updateMutation.isPending

  const form = useForm<VideoFormValues>({
    resolver: zodResolver(videoSchema) as Resolver<VideoFormValues>,
    defaultValues: emptyValues,
    values: initialData
      ? {
          title: initialData.title,
          description: initialData.description ?? '',
          youtube_id: initialData.youtube_id,
          thumbnail_url: initialData.thumbnail_url ?? '',
          sort_order: initialData.sort_order,
          is_active: initialData.is_active,
        }
      : emptyValues,
  })

  async function onSubmit(values: VideoFormValues) {
    const payload = {
      ...values,
      description: values.description || null,
      thumbnail_url: values.thumbnail_url || null,
    }
    try {
      if (initialData) {
        await updateMutation.mutateAsync({ id: initialData.id, payload })
        toast.success('Video güncellendi.')
      } else {
        await createMutation.mutateAsync(payload)
        toast.success('Video eklendi.')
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
          <DialogTitle>{initialData ? 'Videoyu Düzenle' : 'Yeni Video'}</DialogTitle>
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
            <FormField
              control={form.control}
              name="thumbnail_url"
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
