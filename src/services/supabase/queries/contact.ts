import { supabase } from '@/services/supabase/client'
import type { ContactMessageInsert, ContactMessageRow } from '@/types/database'

export async function submitContactMessage(payload: ContactMessageInsert): Promise<void> {
  const { error } = await supabase.from('contact_messages').insert([payload])
  if (error) throw error
}

export async function fetchAllContactMessagesAdmin(): Promise<ContactMessageRow[]> {
  const { data, error } = await supabase.from('contact_messages').select('*').order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function setContactMessageRead(id: string, isRead: boolean): Promise<void> {
  const { error } = await supabase.from('contact_messages').update({ is_read: isRead }).eq('id', id)
  if (error) throw error
}

export async function deleteContactMessage(id: string): Promise<void> {
  const { error } = await supabase.from('contact_messages').delete().eq('id', id)
  if (error) throw error
}
