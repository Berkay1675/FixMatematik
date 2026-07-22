import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useCreateBlogCategory, useUpdateBlogCategory } from '@/hooks/useBlog'
import type { BlogCategoryRow } from '@/types/database'

const categorySchema = z.object({
  name: z.string().min(2, 'Ad giriniz.'),
  slug: z.string().min(2, 'Slug giriniz.'),
})

type CategoryFormValues = z.infer<typeof categorySchema>

type BlogCategoryFormDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialData: BlogCategoryRow | null
}

export function BlogCategoryFormDialog({ open, onOpenChange, initialData }: BlogCategoryFormDialogProps) {
  const createMutation = useCreateBlogCategory()
  const updateMutation = useUpdateBlogCategory()
  const isPending = createMutation.isPending || updateMutation.isPending

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: { name: '', slug: '' },
    values: initialData ? { name: initialData.name, slug: initialData.slug } : { name: '', slug: '' },
  })

  async function onSubmit(values: CategoryFormValues) {
    try {
      if (initialData) {
        await updateMutation.mutateAsync({ id: initialData.id, payload: values })
        toast.success('Kategori güncellendi.')
      } else {
        await createMutation.mutateAsync(values)
        toast.success('Kategori oluşturuldu.')
      }
      onOpenChange(false)
    } catch {
      toast.error('Bir hata oluştu.')
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>{initialData ? 'Kategoriyi Düzenle' : 'Yeni Kategori'}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Ad</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="slug"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Slug</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isPending} className="self-end">
              {isPending ? <Loader2 className="size-4 animate-spin" /> : null}
              {initialData ? 'Kaydet' : 'Oluştur'}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
