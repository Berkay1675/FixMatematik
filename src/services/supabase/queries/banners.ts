import { supabase } from '@/services/supabase/client'
import type { BannerRow } from '@/types/database'

export async function fetchBanners(): Promise<BannerRow[]> {
  const { data, error } = await supabase.from('banners').select('*').eq('is_active', true).order('sort_order', { ascending: true })
  if (error) throw error
  return data ?? []
}

export type BannerAdminPayload = Omit<BannerRow, 'id' | 'created_at'>

export async function fetchAllBannersAdmin(): Promise<BannerRow[]> {
  const { data, error } = await supabase.from('banners').select('*').order('sort_order', { ascending: true })
  if (error) throw error
  return data ?? []
}

export async function createBanner(payload: BannerAdminPayload): Promise<void> {
  const { error } = await supabase.from('banners').insert([payload])
  if (error) throw error
}

export async function updateBanner(id: string, payload: BannerAdminPayload): Promise<void> {
  const { error } = await supabase.from('banners').update(payload).eq('id', id)
  if (error) throw error
}

export async function deleteBanner(id: string): Promise<void> {
  const { error } = await supabase.from('banners').delete().eq('id', id)
  if (error) throw error
}
