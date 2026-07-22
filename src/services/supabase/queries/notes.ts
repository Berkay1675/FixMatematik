import { supabase } from '@/services/supabase/client'
import type { LessonNoteInsert, LessonNoteRow } from '@/types/database'

export async function fetchLessonNotes(studentId: string, lessonId: string): Promise<LessonNoteRow[]> {
  const { data, error } = await supabase
    .from('lesson_notes')
    .select('*')
    .eq('student_id', studentId)
    .eq('lesson_id', lessonId)
    .order('timestamp_seconds', { ascending: true, nullsFirst: false })
  if (error) throw error
  return data ?? []
}

export async function createLessonNote(payload: LessonNoteInsert): Promise<LessonNoteRow> {
  const { data, error } = await supabase.from('lesson_notes').insert([payload]).select().single()
  if (error) throw error
  return data
}

export async function deleteLessonNote(noteId: string): Promise<void> {
  const { error } = await supabase.from('lesson_notes').delete().eq('id', noteId)
  if (error) throw error
}
