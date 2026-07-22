import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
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
import { useBlogCategories, useCreateBlogPost, useUpdateBlogPost } from '@/hooks/useBlog'
import type { BlogPostWithCategory } from '@/types/content'

const NO_CATEGORY = 'none'

const postSchema = z.object({
  title: z.string().min(2, 'Başlık giriniz.'),
  slug: z.string().min(2, 'Slug giriniz.'),
  excerpt: z.string(),
  content: z.string(),
  cover_image_url: z.string(),
  category_id: z.string(),
  seo_title: z.string(),
  seo_description: z.string(),
  is_published: z.boolean(),
})

type PostFormValues = z.infer<typeof postSchema>

const emptyValues: PostFormValues = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  cover_image_url: '',
  category_id: NO_CATEGORY,
  seo_title: '',
  seo_description: '',
  is_published: false,
}

type BlogPostFormDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialData: BlogPostWithCategory | null
}

export function BlogPostFormDialog({ open, onOpenChange, initialData }: BlogPostFormDialogProps) {
  const { data: categories } = useBlogCategories()
  const createMutation = useCreateBlogPost()
  const updateMutation = useUpdateBlogPost()
  const isPending = createMutation.isPending || updateMutation.isPending

  const form = useForm<PostFormValues>({
    resolver: zodResolver(postSchema),
    defaultValues: emptyValues,
    values: initialData
      ? {
          title: initialData.title,
          slug: initialData.slug,
          excerpt: initialData.excerpt,
          content: initialData.content,
          cover_image_url: initialData.cover_image_url ?? '',
          category_id: initialData.category_id ?? NO_CATEGORY,
          seo_title: initialData.seo_title ?? '',
          seo_description: initialData.seo_description ?? '',
          is_published: Boolean(initialData.published_at),
        }
      : emptyValues,
  })

  async function onSubmit(values: PostFormValues) {
    const publishedAt = values.is_published ? (initialData?.published_at ?? new Date().toISOString()) : null
    const payload = {
      title: values.title,
      slug: values.slug,
      excerpt: values.excerpt,
      content: values.content,
      cover_image_url: values.cover_image_url || null,
      category_id: values.category_id === NO_CATEGORY ? null : values.category_id,
      seo_title: values.seo_title || null,
      seo_description: values.seo_description || null,
      published_at: publishedAt,
    }
    try {
      if (initialData) {
        await updateMutation.mutateAsync({ id: initialData.id, payload })
        toast.success('Yazı güncellendi.')
      } else {
        await createMutation.mutateAsync(payload)
        toast.success('Yazı oluşturuldu.')
      }
      onOpenChange(false)
    } catch {
      toast.error('Bir hata oluştu.')
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{initialData ? 'Yazıyı Düzenle' : 'Yeni Yazı'}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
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
            </div>

            <FormField
              control={form.control}
              name="excerpt"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Özet</FormLabel>
                  <FormControl>
                    <Textarea {...field} />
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
                    <Textarea className="min-h-40" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="cover_image_url"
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
              <FormField
                control={form.control}
                name="category_id"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Kategori</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value={NO_CATEGORY}>Kategori yok</SelectItem>
                        {categories?.map((category) => (
                          <SelectItem key={category.id} value={category.id}>
                            {category.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="seo_title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>SEO Başlık (opsiyonel)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="seo_description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>SEO Açıklama (opsiyonel)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="is_published"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center gap-2">
                  <FormControl>
                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <FormLabel>Yayında</FormLabel>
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
