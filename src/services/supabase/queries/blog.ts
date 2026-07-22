import { supabase } from '@/services/supabase/client'
import type { BlogPostWithCategory } from '@/types/content'
import type { BlogCategoryRow, BlogPostRow } from '@/types/database'

export type BlogListFilters = {
  categorySlug?: string
  search?: string
}

export async function fetchBlogCategories(): Promise<BlogCategoryRow[]> {
  const { data, error } = await supabase.from('blog_categories').select('*').order('name', { ascending: true })
  if (error) throw error
  return data ?? []
}

export async function fetchBlogPosts(filters: BlogListFilters = {}): Promise<BlogPostWithCategory[]> {
  let query = supabase
    .from('blog_posts')
    .select('*, category:blog_categories(*)')
    .not('published_at', 'is', null)
    .lte('published_at', new Date().toISOString())
    .order('published_at', { ascending: false })

  if (filters.search) {
    query = query.ilike('title', `%${filters.search}%`)
  }

  const { data, error } = await query
  if (error) throw error

  let posts = (data ?? []) as BlogPostWithCategory[]

  if (filters.categorySlug) {
    posts = posts.filter((post) => post.category?.slug === filters.categorySlug)
  }

  return posts
}

export async function fetchBlogPostBySlug(slug: string): Promise<BlogPostWithCategory | null> {
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*, category:blog_categories(*)')
    .eq('slug', slug)
    .not('published_at', 'is', null)
    .lte('published_at', new Date().toISOString())
    .maybeSingle()

  if (error) throw error
  return data as BlogPostWithCategory | null
}

export async function fetchRelatedPosts(post: BlogPostWithCategory, limit = 3): Promise<BlogPostWithCategory[]> {
  if (!post.category_id) return []

  const { data, error } = await supabase
    .from('blog_posts')
    .select('*, category:blog_categories(*)')
    .eq('category_id', post.category_id)
    .neq('id', post.id)
    .not('published_at', 'is', null)
    .lte('published_at', new Date().toISOString())
    .order('published_at', { ascending: false })
    .limit(limit)

  if (error) throw error
  return (data ?? []) as BlogPostWithCategory[]
}

export type BlogPostAdminPayload = Omit<BlogPostRow, 'id' | 'created_at'>
export type BlogCategoryAdminPayload = Omit<BlogCategoryRow, 'id'>

export async function fetchAllBlogPostsAdmin(): Promise<BlogPostWithCategory[]> {
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*, category:blog_categories(*)')
    .order('created_at', { ascending: false })
  if (error) throw error
  return (data ?? []) as unknown as BlogPostWithCategory[]
}

export async function createBlogPost(payload: BlogPostAdminPayload): Promise<void> {
  const { error } = await supabase.from('blog_posts').insert([payload])
  if (error) throw error
}

export async function updateBlogPost(id: string, payload: BlogPostAdminPayload): Promise<void> {
  const { error } = await supabase.from('blog_posts').update(payload).eq('id', id)
  if (error) throw error
}

export async function deleteBlogPost(id: string): Promise<void> {
  const { error } = await supabase.from('blog_posts').delete().eq('id', id)
  if (error) throw error
}

export async function createBlogCategory(payload: BlogCategoryAdminPayload): Promise<void> {
  const { error } = await supabase.from('blog_categories').insert([payload])
  if (error) throw error
}

export async function updateBlogCategory(id: string, payload: BlogCategoryAdminPayload): Promise<void> {
  const { error } = await supabase.from('blog_categories').update(payload).eq('id', id)
  if (error) throw error
}

export async function deleteBlogCategory(id: string): Promise<void> {
  const { error } = await supabase.from('blog_categories').delete().eq('id', id)
  if (error) throw error
}
