import { supabase } from '@/services/supabase/client'
import type { ContactMessageRow, ProfileRow } from '@/types/database'

export type AdminDashboardStats = {
  studentCount: number
  packageCount: number
  courseCount: number
  blogPostCount: number
  unreadMessageCount: number
  upcomingLiveSessionCount: number
  recentMessages: ContactMessageRow[]
  recentStudents: ProfileRow[]
}

export async function fetchAdminDashboardStats(): Promise<AdminDashboardStats> {
  const [
    studentCount,
    packageCount,
    courseCount,
    blogPostCount,
    unreadMessageCount,
    upcomingLiveSessionCount,
    recentMessagesResult,
    recentStudentsResult,
  ] = await Promise.all([
    supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'student').then((r) => r.count ?? 0),
    supabase.from('packages').select('*', { count: 'exact', head: true }).then((r) => r.count ?? 0),
    supabase.from('courses').select('*', { count: 'exact', head: true }).then((r) => r.count ?? 0),
    supabase.from('blog_posts').select('*', { count: 'exact', head: true }).then((r) => r.count ?? 0),
    supabase.from('contact_messages').select('*', { count: 'exact', head: true }).eq('is_read', false).then((r) => r.count ?? 0),
    supabase
      .from('live_sessions')
      .select('*', { count: 'exact', head: true })
      .gte('starts_at', new Date().toISOString())
      .then((r) => r.count ?? 0),
    supabase.from('contact_messages').select('*').order('created_at', { ascending: false }).limit(5),
    supabase.from('profiles').select('*').eq('role', 'student').order('created_at', { ascending: false }).limit(5),
  ])

  if (recentMessagesResult.error) throw recentMessagesResult.error
  if (recentStudentsResult.error) throw recentStudentsResult.error

  return {
    studentCount,
    packageCount,
    courseCount,
    blogPostCount,
    unreadMessageCount,
    upcomingLiveSessionCount,
    recentMessages: recentMessagesResult.data ?? [],
    recentStudents: recentStudentsResult.data ?? [],
  }
}
