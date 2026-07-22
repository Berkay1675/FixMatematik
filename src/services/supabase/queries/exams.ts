import { supabase } from '@/services/supabase/client'
import type { ExamRow, ExamSubjectScoreRow } from '@/types/database'
import type { ExamResultWithStudent, ExamResultWithSubjects } from '@/types/content'

export async function fetchExamResultsForStudent(studentId: string): Promise<ExamResultWithSubjects[]> {
  const { data: results, error } = await supabase
    .from('exam_results')
    .select('*')
    .eq('student_id', studentId)
  if (error) throw error
  const examResults = results ?? []
  if (!examResults.length) return []

  const examIds = [...new Set(examResults.map((r) => r.exam_id))]
  const resultIds = examResults.map((r) => r.id)

  const [examsResult, subjectsResult] = await Promise.all([
    supabase.from('exams').select('*').in('id', examIds),
    supabase.from('exam_subject_scores').select('*').in('exam_result_id', resultIds).order('sort_order', { ascending: true }),
  ])
  if (examsResult.error) throw examsResult.error
  if (subjectsResult.error) throw subjectsResult.error

  const examsById = new Map((examsResult.data ?? []).map((e) => [e.id, e]))
  const subjectsByResult = groupBySortedResult(subjectsResult.data ?? [])

  return examResults
    .map((result) => ({
      ...result,
      exam: examsById.get(result.exam_id) as ExamRow,
      subjects: subjectsByResult.get(result.id) ?? [],
    }))
    .sort((a, b) => new Date(b.exam.exam_date).getTime() - new Date(a.exam.exam_date).getTime())
}

function groupBySortedResult(subjects: ExamSubjectScoreRow[]): Map<string, ExamSubjectScoreRow[]> {
  const map = new Map<string, ExamSubjectScoreRow[]>()
  for (const subject of subjects) {
    const list = map.get(subject.exam_result_id) ?? []
    list.push(subject)
    map.set(subject.exam_result_id, list)
  }
  return map
}

// ---------------------------------------------------------------------------
// admin
// ---------------------------------------------------------------------------

export type ExamAdminPayload = Omit<ExamRow, 'id' | 'created_at'>

export async function fetchAllExamsAdmin(): Promise<ExamRow[]> {
  const { data, error } = await supabase.from('exams').select('*').order('exam_date', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function fetchExamAdminById(examId: string): Promise<ExamRow | null> {
  const { data, error } = await supabase.from('exams').select('*').eq('id', examId).maybeSingle()
  if (error) throw error
  return data
}

export async function createExam(payload: ExamAdminPayload): Promise<ExamRow> {
  const { data, error } = await supabase.from('exams').insert([payload]).select().single()
  if (error) throw error
  return data
}

export async function updateExam(id: string, payload: ExamAdminPayload): Promise<void> {
  const { error } = await supabase.from('exams').update(payload).eq('id', id)
  if (error) throw error
}

export async function deleteExam(id: string): Promise<void> {
  const { error } = await supabase.from('exams').delete().eq('id', id)
  if (error) throw error
}

export async function fetchExamResultsForExamAdmin(examId: string): Promise<ExamResultWithStudent[]> {
  const { data: results, error } = await supabase.from('exam_results').select('*').eq('exam_id', examId)
  if (error) throw error
  const examResults = results ?? []
  if (!examResults.length) return []

  const studentIds = [...new Set(examResults.map((r) => r.student_id))]
  const resultIds = examResults.map((r) => r.id)

  const [studentsResult, subjectsResult] = await Promise.all([
    supabase.from('profiles').select('id, full_name, email').in('id', studentIds),
    supabase.from('exam_subject_scores').select('*').in('exam_result_id', resultIds).order('sort_order', { ascending: true }),
  ])
  if (studentsResult.error) throw studentsResult.error
  if (subjectsResult.error) throw subjectsResult.error

  const studentsById = new Map((studentsResult.data ?? []).map((s) => [s.id, s]))
  const subjectsByResult = groupBySortedResult(subjectsResult.data ?? [])

  return examResults.map((result) => ({
    ...result,
    student: studentsById.get(result.student_id) as ExamResultWithStudent['student'],
    subjects: subjectsByResult.get(result.id) ?? [],
  }))
}

export type ExamSubjectScoreInput = { subject: string; correct: number; wrong: number; blank: number; net: number }
export type ExamResultAdminPayload = { student_id: string; total_net: number; subjects: ExamSubjectScoreInput[] }

async function replaceExamSubjectScores(examResultId: string, subjects: ExamSubjectScoreInput[]) {
  const { error: deleteError } = await supabase.from('exam_subject_scores').delete().eq('exam_result_id', examResultId)
  if (deleteError) throw deleteError
  if (!subjects.length) return
  const rows = subjects.map((subject, index) => ({ ...subject, exam_result_id: examResultId, sort_order: index }))
  const { error: insertError } = await supabase.from('exam_subject_scores').insert(rows)
  if (insertError) throw insertError
}

export async function upsertExamResult(examId: string, payload: ExamResultAdminPayload): Promise<void> {
  const { subjects, ...fields } = payload
  const { data: result, error } = await supabase
    .from('exam_results')
    .upsert([{ exam_id: examId, ...fields }], { onConflict: 'exam_id,student_id' })
    .select()
    .single()
  if (error) throw error
  await replaceExamSubjectScores(result.id, subjects)
}

export async function deleteExamResult(id: string): Promise<void> {
  const { error } = await supabase.from('exam_results').delete().eq('id', id)
  if (error) throw error
}
