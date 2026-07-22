import { supabase } from '@/services/supabase/client'
import type { SiteSettingsRow } from '@/types/database'

export async function fetchSiteSettings(): Promise<SiteSettingsRow> {
  const { data, error } = await supabase.from('site_settings').select('*').eq('id', 1).single()
  if (error) throw error
  return data
}

export type SiteSettingsAdminPayload = Omit<SiteSettingsRow, 'id' | 'updated_at'>

export async function updateSiteSettings(payload: SiteSettingsAdminPayload): Promise<void> {
  const { error } = await supabase.from('site_settings').update(payload).eq('id', 1)
  if (error) throw error
}
