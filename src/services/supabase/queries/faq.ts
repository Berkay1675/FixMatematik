import { supabase } from '@/services/supabase/client'
import type { FaqItemRow } from '@/types/database'

export async function fetchFaqItems(): Promise<FaqItemRow[]> {
  const { data, error } = await supabase
    .from('faq_items')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true })

  if (error) throw error
  return data ?? []
}

export type FaqItemAdminPayload = Omit<FaqItemRow, 'id'>

export async function fetchAllFaqItemsAdmin(): Promise<FaqItemRow[]> {
  const { data, error } = await supabase.from('faq_items').select('*').order('sort_order', { ascending: true })
  if (error) throw error
  return data ?? []
}

export async function createFaqItem(payload: FaqItemAdminPayload): Promise<void> {
  const { error } = await supabase.from('faq_items').insert([payload])
  if (error) throw error
}

export async function updateFaqItem(id: string, payload: FaqItemAdminPayload): Promise<void> {
  const { error } = await supabase.from('faq_items').update(payload).eq('id', id)
  if (error) throw error
}

export async function deleteFaqItem(id: string): Promise<void> {
  const { error } = await supabase.from('faq_items').delete().eq('id', id)
  if (error) throw error
}
