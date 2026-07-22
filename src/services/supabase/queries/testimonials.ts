import { supabase } from '@/services/supabase/client'
import type { TestimonialRow } from '@/types/database'

export async function fetchTestimonials(): Promise<TestimonialRow[]> {
  const { data, error } = await supabase
    .from('testimonials')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true })

  if (error) throw error
  return data ?? []
}

export type TestimonialAdminPayload = Omit<TestimonialRow, 'id'>

export async function fetchAllTestimonialsAdmin(): Promise<TestimonialRow[]> {
  const { data, error } = await supabase.from('testimonials').select('*').order('sort_order', { ascending: true })
  if (error) throw error
  return data ?? []
}

export async function createTestimonial(payload: TestimonialAdminPayload): Promise<void> {
  const { error } = await supabase.from('testimonials').insert([payload])
  if (error) throw error
}

export async function updateTestimonial(id: string, payload: TestimonialAdminPayload): Promise<void> {
  const { error } = await supabase.from('testimonials').update(payload).eq('id', id)
  if (error) throw error
}

export async function deleteTestimonial(id: string): Promise<void> {
  const { error } = await supabase.from('testimonials').delete().eq('id', id)
  if (error) throw error
}
