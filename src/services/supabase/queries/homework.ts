import { supabase } from '@/services/supabase/client'
import type { CourseRow, HomeworkCompletionUpsert, HomeworkRow } from '@/types/database'
import type { HomeworkWithCompletion } from '@/types/content'

export async function fetchHomeworkForStudent(studentId: string): Promise<HomeworkWithCompletion[]> {
  const { data: homeworkRows, error } = await supabase.from('homework').select('*').order('due_date', { ascending: true })
  if (error) throw error
  const homework = homeworkRows ?? []
  if (!homework.length) return []

  const homeworkIds = homework.map((h) => h.id)
  const courseIds = [...new Set(homework.map((h) => h.course_id).filter((id): id is string => Boolean(id)))]

  const { data: completions, error: completionsError } = await supabase
    .from('homework_completions')
    .select('*')
    .eq('student_id', studentId)
    .in('homework_id', homeworkIds)
  if (completionsError) throw completionsError

  let coursesById = new Map<string, Pick<CourseRow, 'id' | 'title'>>()
  if (courseIds.length) {
    const { data: courses, error: coursesError } = await supabase.from('courses').select('id, title').in('id', courseIds)
    if (coursesError) throw coursesError
    coursesById = new Map((courses ?? []).map((c) => [c.id, c]))
  }

  const completionsByHomework = new Map((completions ?? []).map((c) => [c.homework_id, c]))

  return homework.map((h) => ({
    ...h,
    course: h.course_id ? (coursesById.get(h.course_id) ?? null) : null,
    completion: completionsByHomework.get(h.id) ?? null,
  }))
}

export async function upsertHomeworkCompletion(payload: HomeworkCompletionUpsert): Promise<void> {
  const { error } = await supabase.from('homework_completions').upsert([payload], { onConflict: 'homework_id,student_id' })
  if (error) throw error
}

// ---------------------------------------------------------------------------
// admin
// ---------------------------------------------------------------------------

export type HomeworkAdminPayload = Omit<HomeworkRow, 'id' | 'created_at'>

export async function fetchAllHomeworkAdmin(): Promise<HomeworkRow[]> {
  const { data, error } = await supabase.from('homework').select('*').order('due_date', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function createHomework(payload: HomeworkAdminPayload): Promise<void> {
  const { error } = await supabase.from('homework').insert([payload])
  if (error) throw error
}

export async function updateHomework(id: string, payload: HomeworkAdminPayload): Promise<void> {
  const { error } = await supabase.from('homework').update(payload).eq('id', id)
  if (error) throw error
}

export async function deleteHomework(id: string): Promise<void> {
  const { error } = await supabase.from('homework').delete().eq('id', id)
  if (error) throw error
}
