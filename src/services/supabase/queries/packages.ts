import { supabase } from '@/services/supabase/client'
import type { PackageWithFeatures } from '@/types/content'

export async function fetchPackages(): Promise<PackageWithFeatures[]> {
  const { data, error } = await supabase
    .from('packages')
    .select('*, features:package_features(*)')
    .eq('is_active', true)
    .order('sort_order', { ascending: true })

  if (error) throw error

  const packages = (data ?? []) as unknown as PackageWithFeatures[]
  return packages.map((pkg) => ({
    ...pkg,
    features: [...pkg.features].sort((a, b) => a.sort_order - b.sort_order),
  }))
}

export async function fetchPackageBySlug(slug: string): Promise<PackageWithFeatures | null> {
  const { data, error } = await supabase
    .from('packages')
    .select('*, features:package_features(*)')
    .eq('slug', slug)
    .eq('is_active', true)
    .maybeSingle()

  if (error) throw error
  if (!data) return null

  const pkg = data as unknown as PackageWithFeatures
  return { ...pkg, features: [...pkg.features].sort((a, b) => a.sort_order - b.sort_order) }
}

export type PackageAdminPayload = {
  slug: string
  name: string
  description: string
  price: number
  campaign_price: number | null
  billing_period: string
  is_popular: boolean
  is_recommended: boolean
  cta_label: string
  sort_order: number
  is_active: boolean
  features: string[]
}

export async function fetchAllPackagesAdmin(): Promise<PackageWithFeatures[]> {
  const { data, error } = await supabase
    .from('packages')
    .select('*, features:package_features(*)')
    .order('sort_order', { ascending: true })

  if (error) throw error

  const packages = (data ?? []) as unknown as PackageWithFeatures[]
  return packages.map((pkg) => ({
    ...pkg,
    features: [...pkg.features].sort((a, b) => a.sort_order - b.sort_order),
  }))
}

async function replacePackageFeatures(packageId: string, features: string[]) {
  const { error: deleteError } = await supabase.from('package_features').delete().eq('package_id', packageId)
  if (deleteError) throw deleteError
  if (!features.length) return
  const rows = features.map((label, index) => ({ package_id: packageId, label, sort_order: index }))
  const { error: insertError } = await supabase.from('package_features').insert(rows)
  if (insertError) throw insertError
}

export async function createPackage(payload: PackageAdminPayload): Promise<void> {
  const { features, ...fields } = payload
  const { data: pkg, error } = await supabase.from('packages').insert([fields]).select().single()
  if (error) throw error
  await replacePackageFeatures(pkg.id, features)
}

export async function updatePackage(id: string, payload: PackageAdminPayload): Promise<void> {
  const { features, ...fields } = payload
  const { error } = await supabase.from('packages').update(fields).eq('id', id)
  if (error) throw error
  await replacePackageFeatures(id, features)
}

export async function deletePackage(id: string): Promise<void> {
  const { error } = await supabase.from('packages').delete().eq('id', id)
  if (error) throw error
}
