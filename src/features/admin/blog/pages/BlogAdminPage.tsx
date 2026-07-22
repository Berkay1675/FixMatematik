import * as React from 'react'
import toast from 'react-hot-toast'
import { Newspaper, Pencil, Plus, Tag, Trash2 } from 'lucide-react'
import { AdminPageHeader } from '@/components/admin/AdminPageHeader'
import { ConfirmDialog } from '@/components/admin/ConfirmDialog'
import { Container } from '@/components/common/Container'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Seo } from '@/components/common/Seo'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useAllBlogPostsAdmin, useBlogCategories, useDeleteBlogCategory, useDeleteBlogPost } from '@/hooks/useBlog'
import { formatDate } from '@/utils/formatters'
import { SITE } from '@/constants/site'
import { BlogPostFormDialog } from '@/features/admin/blog/components/BlogPostFormDialog'
import { BlogCategoryFormDialog } from '@/features/admin/blog/components/BlogCategoryFormDialog'
import type { BlogPostWithCategory } from '@/types/content'
import type { BlogCategoryRow } from '@/types/database'

export default function BlogAdminPage() {
  return (
    <>
      <Seo title={`Blog | ${SITE.name} Admin`} description="Blog yazılarını ve kategorileri yönetin." />
      <Container className="flex flex-col gap-6 py-8">
        <AdminPageHeader title="Blog" description="Blog yazılarını ve kategorilerini yönetin." />
        <Tabs defaultValue="posts">
          <TabsList>
            <TabsTrigger value="posts">Yazılar</TabsTrigger>
            <TabsTrigger value="categories">Kategoriler</TabsTrigger>
          </TabsList>
          <TabsContent value="posts" className="mt-6">
            <PostsTab />
          </TabsContent>
          <TabsContent value="categories" className="mt-6">
            <CategoriesTab />
          </TabsContent>
        </Tabs>
      </Container>
    </>
  )
}

function PostsTab() {
  const { data: posts, isLoading, isError, refetch } = useAllBlogPostsAdmin()
  const deleteMutation = useDeleteBlogPost()

  const [formOpen, setFormOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<BlogPostWithCategory | null>(null)
  const [deleteTarget, setDeleteTarget] = React.useState<BlogPostWithCategory | null>(null)

  async function handleDelete() {
    if (!deleteTarget) return
    try {
      await deleteMutation.mutateAsync(deleteTarget.id)
      toast.success('Yazı silindi.')
      setDeleteTarget(null)
    } catch {
      toast.error('Yazı silinemedi.')
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end">
        <Button
          onClick={() => {
            setEditing(null)
            setFormOpen(true)
          }}
        >
          <Plus className="size-4" />
          Yeni Yazı
        </Button>
      </div>

      {isError ? (
        <ErrorState onRetry={() => refetch()} />
      ) : isLoading ? (
        <Skeleton className="h-64 w-full" />
      ) : !posts?.length ? (
        <EmptyState icon={Newspaper} title="Henüz yazı yok" />
      ) : (
        <div className="border-border/60 overflow-hidden rounded-2xl border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Başlık</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead>Durum</TableHead>
                <TableHead>Tarih</TableHead>
                <TableHead className="text-right">İşlemler</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {posts.map((post) => (
                <TableRow key={post.id}>
                  <TableCell className="max-w-xs truncate font-medium">{post.title}</TableCell>
                  <TableCell>{post.category ? <Badge variant="accent">{post.category.name}</Badge> : '—'}</TableCell>
                  <TableCell>
                    {post.published_at ? <Badge variant="success">Yayında</Badge> : <Badge variant="outline">Taslak</Badge>}
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">{formatDate(post.created_at)}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        setEditing(post)
                        setFormOpen(true)
                      }}
                    >
                      <Pencil className="size-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(post)}>
                      <Trash2 className="text-destructive size-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <BlogPostFormDialog open={formOpen} onOpenChange={setFormOpen} initialData={editing} />
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Yazıyı sil"
        description={`"${deleteTarget?.title}" yazısını silmek istediğinize emin misiniz?`}
        isPending={deleteMutation.isPending}
        onConfirm={handleDelete}
      />
    </div>
  )
}

function CategoriesTab() {
  const { data: categories, isLoading, isError, refetch } = useBlogCategories()
  const deleteMutation = useDeleteBlogCategory()

  const [formOpen, setFormOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<BlogCategoryRow | null>(null)
  const [deleteTarget, setDeleteTarget] = React.useState<BlogCategoryRow | null>(null)

  async function handleDelete() {
    if (!deleteTarget) return
    try {
      await deleteMutation.mutateAsync(deleteTarget.id)
      toast.success('Kategori silindi.')
      setDeleteTarget(null)
    } catch {
      toast.error('Kategori silinemedi.')
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end">
        <Button
          onClick={() => {
            setEditing(null)
            setFormOpen(true)
          }}
        >
          <Plus className="size-4" />
          Yeni Kategori
        </Button>
      </div>

      {isError ? (
        <ErrorState onRetry={() => refetch()} />
      ) : isLoading ? (
        <Skeleton className="h-40 w-full" />
      ) : !categories?.length ? (
        <EmptyState icon={Tag} title="Henüz kategori yok" />
      ) : (
        <div className="border-border/60 overflow-hidden rounded-2xl border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ad</TableHead>
                <TableHead>Slug</TableHead>
                <TableHead className="text-right">İşlemler</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {categories.map((category) => (
                <TableRow key={category.id}>
                  <TableCell className="font-medium">{category.name}</TableCell>
                  <TableCell className="text-muted-foreground">{category.slug}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        setEditing(category)
                        setFormOpen(true)
                      }}
                    >
                      <Pencil className="size-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(category)}>
                      <Trash2 className="text-destructive size-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <BlogCategoryFormDialog open={formOpen} onOpenChange={setFormOpen} initialData={editing} />
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Kategoriyi sil"
        description={`"${deleteTarget?.name}" kategorisini silmek istediğinize emin misiniz?`}
        isPending={deleteMutation.isPending}
        onConfirm={handleDelete}
      />
    </div>
  )
}
