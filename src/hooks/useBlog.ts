import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createBlogCategory,
  createBlogPost,
  deleteBlogCategory,
  deleteBlogPost,
  fetchAllBlogPostsAdmin,
  fetchBlogCategories,
  fetchBlogPostBySlug,
  fetchBlogPosts,
  fetchRelatedPosts,
  updateBlogCategory,
  updateBlogPost,
  type BlogCategoryAdminPayload,
  type BlogListFilters,
  type BlogPostAdminPayload,
} from '@/services/supabase/queries/blog'
import type { BlogPostWithCategory } from '@/types/content'

export function useBlogCategories() {
  return useQuery({
    queryKey: ['blog-categories'],
    queryFn: fetchBlogCategories,
    staleTime: 10 * 60 * 1000,
  })
}

export function useBlogPosts(filters: BlogListFilters) {
  return useQuery({
    queryKey: ['blog-posts', filters],
    queryFn: () => fetchBlogPosts(filters),
    staleTime: 60 * 1000,
  })
}

export function useBlogPost(slug: string | undefined) {
  return useQuery({
    queryKey: ['blog-posts', 'slug', slug],
    queryFn: () => fetchBlogPostBySlug(slug as string),
    enabled: Boolean(slug),
    staleTime: 60 * 1000,
  })
}

export function useRelatedPosts(post: BlogPostWithCategory | null | undefined) {
  return useQuery({
    queryKey: ['blog-posts', 'related', post?.id],
    queryFn: () => fetchRelatedPosts(post as BlogPostWithCategory),
    enabled: Boolean(post),
    staleTime: 60 * 1000,
  })
}

export function useAllBlogPostsAdmin() {
  return useQuery({
    queryKey: ['blog-posts', 'admin'],
    queryFn: fetchAllBlogPostsAdmin,
    staleTime: 30 * 1000,
  })
}

export function useCreateBlogPost() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: BlogPostAdminPayload) => createBlogPost(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['blog-posts'] }),
  })
}

export function useUpdateBlogPost() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: BlogPostAdminPayload }) => updateBlogPost(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['blog-posts'] }),
  })
}

export function useDeleteBlogPost() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteBlogPost(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['blog-posts'] }),
  })
}

export function useCreateBlogCategory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: BlogCategoryAdminPayload) => createBlogCategory(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['blog-categories'] }),
  })
}

export function useUpdateBlogCategory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: BlogCategoryAdminPayload }) => updateBlogCategory(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['blog-categories'] }),
  })
}

export function useDeleteBlogCategory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteBlogCategory(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['blog-categories'] }),
  })
}
