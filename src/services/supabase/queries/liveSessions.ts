import { supabase } from '@/services/supabase/client'
import type { LiveSessionRow } from '@/types/database'

export async function fetchLiveSessions(): Promise<LiveSessionRow[]> {
  const { data, error } = await supabase.from('live_sessions').select('*').order('starts_at', { ascending: true })
  if (error) throw error
  return data ?? []
}

export type LiveSessionAdminPayload = Omit<LiveSessionRow, 'id'>

export async function createLiveSession(payload: LiveSessionAdminPayload): Promise<void> {
  const { error } = await supabase.from('live_sessions').insert([payload])
  if (error) throw error
}

export async function updateLiveSession(id: string, payload: LiveSessionAdminPayload): Promise<void> {
  const { error } = await supabase.from('live_sessions').update(payload).eq('id', id)
  if (error) throw error
}

export async function deleteLiveSession(id: string): Promise<void> {
  const { error } = await supabase.from('live_sessions').delete().eq('id', id)
  if (error) throw error
}
