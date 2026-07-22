import { supabase } from '@/services/supabase/client'

const BANNERS_BUCKET = 'banners'

export const BANNER_IMAGE_MAX_BYTES = 5 * 1024 * 1024

export async function uploadBannerImage(file: File): Promise<string> {
  const ext = file.name.includes('.') ? file.name.split('.').pop() : 'jpg'
  const path = `${crypto.randomUUID()}.${ext}`
  const { error } = await supabase.storage.from(BANNERS_BUCKET).upload(path, file, { cacheControl: '3600' })
  if (error) throw error
  const { data } = supabase.storage.from(BANNERS_BUCKET).getPublicUrl(path)
  return data.publicUrl
}

export async function deleteBannerImage(imageUrl: string): Promise<void> {
  const marker = `/storage/v1/object/public/${BANNERS_BUCKET}/`
  const index = imageUrl.indexOf(marker)
  if (index === -1) return
  const path = imageUrl.slice(index + marker.length)
  await supabase.storage.from(BANNERS_BUCKET).remove([path])
}
