import { supabase } from '@/services/supabase/client'
import type { AnnouncementRow } from '@/types/database'

export async function fetchAnnouncements(): Promise<AnnouncementRow[]> {
  const { data, error } = await supabase
    .from('announcements')
    .select('*')
    .order('is_pinned', { ascending: false })
    .order('published_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export type AnnouncementAdminPayload = Omit<AnnouncementRow, 'id' | 'created_at'>

export async function createAnnouncement(payload: AnnouncementAdminPayload): Promise<void> {
  const { error } = await supabase.from('announcements').insert([payload])
  if (error) throw error
}

export async function updateAnnouncement(id: string, payload: AnnouncementAdminPayload): Promise<void> {
  const { error } = await supabase.from('announcements').update(payload).eq('id', id)
  if (error) throw error
}

export async function deleteAnnouncement(id: string): Promise<void> {
  const { error } = await supabase.from('announcements').delete().eq('id', id)
  if (error) throw error
}
