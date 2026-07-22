import { supabase } from '@/services/supabase/client'
import type { WhatsappGroupRow } from '@/types/database'

export async function fetchWhatsappGroups(): Promise<WhatsappGroupRow[]> {
  const { data, error } = await supabase
    .from('whatsapp_groups')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true })

  if (error) throw error
  return data ?? []
}

export type WhatsappGroupAdminPayload = Omit<WhatsappGroupRow, 'id'>

export async function fetchAllWhatsappGroupsAdmin(): Promise<WhatsappGroupRow[]> {
  const { data, error } = await supabase.from('whatsapp_groups').select('*').order('sort_order', { ascending: true })
  if (error) throw error
  return data ?? []
}

export async function createWhatsappGroup(payload: WhatsappGroupAdminPayload): Promise<void> {
  const { error } = await supabase.from('whatsapp_groups').insert([payload])
  if (error) throw error
}

export async function updateWhatsappGroup(id: string, payload: WhatsappGroupAdminPayload): Promise<void> {
  const { error } = await supabase.from('whatsapp_groups').update(payload).eq('id', id)
  if (error) throw error
}

export async function deleteWhatsappGroup(id: string): Promise<void> {
  const { error } = await supabase.from('whatsapp_groups').delete().eq('id', id)
  if (error) throw error
}
