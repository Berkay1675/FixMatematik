import { supabase } from '@/services/supabase/client'
import type { VideoRow } from '@/types/database'

export async function fetchVideos(): Promise<VideoRow[]> {
  const { data, error } = await supabase
    .from('videos')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true })

  if (error) throw error
  return data ?? []
}

export type VideoAdminPayload = Omit<VideoRow, 'id' | 'created_at'>

export async function fetchAllVideosAdmin(): Promise<VideoRow[]> {
  const { data, error } = await supabase.from('videos').select('*').order('sort_order', { ascending: true })
  if (error) throw error
  return data ?? []
}

export async function createVideo(payload: VideoAdminPayload): Promise<void> {
  const { error } = await supabase.from('videos').insert([payload])
  if (error) throw error
}

export async function updateVideo(id: string, payload: VideoAdminPayload): Promise<void> {
  const { error } = await supabase.from('videos').update(payload).eq('id', id)
  if (error) throw error
}

export async function deleteVideo(id: string): Promise<void> {
  const { error } = await supabase.from('videos').delete().eq('id', id)
  if (error) throw error
}
