import { supabase } from '@/services/supabase/client'
import type { CourseRow, ExamLinkCompletionUpsert, ExamLinkRow } from '@/types/database'
import type { ExamLinkWithCompletion } from '@/types/content'

export async function fetchExamLinksForStudent(studentId: string): Promise<ExamLinkWithCompletion[]> {
  const { data: examLinkRows, error } = await supabase.from('exam_links').select('*').order('exam_date', { ascending: true })
  if (error) throw error
  const examLinks = examLinkRows ?? []
  if (!examLinks.length) return []

  const examLinkIds = examLinks.map((e) => e.id)
  const courseIds = [...new Set(examLinks.map((e) => e.course_id).filter((id): id is string => Boolean(id)))]

  const { data: completions, error: completionsError } = await supabase
    .from('exam_link_completions')
    .select('*')
    .eq('student_id', studentId)
    .in('exam_link_id', examLinkIds)
  if (completionsError) throw completionsError

  let coursesById = new Map<string, Pick<CourseRow, 'id' | 'title'>>()
  if (courseIds.length) {
    const { data: courses, error: coursesError } = await supabase.from('courses').select('id, title').in('id', courseIds)
    if (coursesError) throw coursesError
    coursesById = new Map((courses ?? []).map((c) => [c.id, c]))
  }

  const completionsByExamLink = new Map((completions ?? []).map((c) => [c.exam_link_id, c]))

  return examLinks.map((e) => ({
    ...e,
    course: e.course_id ? (coursesById.get(e.course_id) ?? null) : null,
    completion: completionsByExamLink.get(e.id) ?? null,
  }))
}

export async function upsertExamLinkCompletion(payload: ExamLinkCompletionUpsert): Promise<void> {
  const { error } = await supabase.from('exam_link_completions').upsert([payload], { onConflict: 'exam_link_id,student_id' })
  if (error) throw error
}

// ---------------------------------------------------------------------------
// admin
// ---------------------------------------------------------------------------

export type ExamLinkAdminPayload = Omit<ExamLinkRow, 'id' | 'created_at'>

export async function fetchAllExamLinksAdmin(): Promise<ExamLinkRow[]> {
  const { data, error } = await supabase.from('exam_links').select('*').order('exam_date', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function createExamLink(payload: ExamLinkAdminPayload): Promise<void> {
  const { error } = await supabase.from('exam_links').insert([payload])
  if (error) throw error
}

export async function updateExamLink(id: string, payload: ExamLinkAdminPayload): Promise<void> {
  const { error } = await supabase.from('exam_links').update(payload).eq('id', id)
  if (error) throw error
}

export async function deleteExamLink(id: string): Promise<void> {
  const { error } = await supabase.from('exam_links').delete().eq('id', id)
  if (error) throw error
}
