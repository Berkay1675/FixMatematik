import { supabase } from '@/services/supabase/client'
import type { LessonProgressUpsert } from '@/types/database'
import type { WatchHistoryEntry } from '@/types/content'

export async function upsertLessonProgress(payload: LessonProgressUpsert): Promise<void> {
  const { error } = await supabase.from('lesson_progress').upsert(payload, { onConflict: 'student_id,lesson_id' })
  if (error) throw error
}

export async function fetchWatchHistory(studentId: string): Promise<WatchHistoryEntry[]> {
  const { data, error } = await supabase
    .from('lesson_progress')
    .select('*, lesson:lessons(*, course:courses(id, slug, title))')
    .eq('student_id', studentId)
    .gt('progress_seconds', 0)
    .order('last_watched_at', { ascending: false })

  if (error) throw error
  const entries = (data ?? []) as unknown as WatchHistoryEntry[]
  return entries.filter((entry) => entry.lesson?.course)
}
