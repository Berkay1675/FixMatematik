import { supabase } from '@/services/supabase/client'
import type { CourseRow, LessonAttachmentRow, LessonProgressRow, LessonRow } from '@/types/database'
import type { CourseWithLessons, CourseWithProgress, LessonWithAttachments } from '@/types/content'

export async function fetchEnrolledCourses(studentId: string): Promise<CourseWithProgress[]> {
  const { data: enrollments, error } = await supabase
    .from('enrollments')
    .select('course:courses(*)')
    .eq('student_id', studentId)
  if (error) throw error

  const courses = ((enrollments ?? []) as unknown as { course: CourseRow }[]).map((e) => e.course)
  if (!courses.length) return []

  const courseIds = courses.map((c) => c.id)

  const { data: lessons, error: lessonsError } = await supabase
    .from('lessons')
    .select('id, course_id')
    .in('course_id', courseIds)
    .eq('is_active', true)
  if (lessonsError) throw lessonsError

  const { data: progress, error: progressError } = await supabase
    .from('lesson_progress')
    .select('lesson_id, is_completed')
    .eq('student_id', studentId)
  if (progressError) throw progressError

  const completedLessonIds = new Set((progress ?? []).filter((p) => p.is_completed).map((p) => p.lesson_id))

  return courses
    .slice()
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((course) => {
      const courseLessons = (lessons ?? []).filter((l) => l.course_id === course.id)
      const completedLessons = courseLessons.filter((l) => completedLessonIds.has(l.id)).length
      return { ...course, totalLessons: courseLessons.length, completedLessons }
    })
}

export async function fetchCourseBySlug(slug: string, studentId: string): Promise<CourseWithLessons | null> {
  const { data: course, error } = await supabase.from('courses').select('*').eq('slug', slug).maybeSingle()
  if (error) throw error
  if (!course) return null

  const { data: lessons, error: lessonsError } = await supabase
    .from('lessons')
    .select('*')
    .eq('course_id', course.id)
    .eq('is_active', true)
    .order('sort_order', { ascending: true })
  if (lessonsError) throw lessonsError

  const lessonIds = (lessons ?? []).map((l) => l.id)
  const progressRows =
    lessonIds.length === 0
      ? []
      : await supabase
          .from('lesson_progress')
          .select('*')
          .eq('student_id', studentId)
          .in('lesson_id', lessonIds)
          .then(({ data, error: progressError }) => {
            if (progressError) throw progressError
            return data ?? []
          })

  const progressByLesson = new Map(progressRows.map((p) => [p.lesson_id, p]))

  return {
    ...course,
    lessons: (lessons ?? []).map((lesson) => ({ ...lesson, progress: progressByLesson.get(lesson.id) ?? null })),
  }
}

export type LessonPlayerData = {
  lesson: LessonRow
  course: CourseRow
  attachments: LessonAttachmentRow[]
  progress: LessonProgressRow | null
  siblings: LessonRow[]
}

export async function fetchLessonPlayerData(lessonId: string, studentId: string): Promise<LessonPlayerData | null> {
  const { data, error } = await supabase.from('lessons').select('*, course:courses(*)').eq('id', lessonId).maybeSingle()
  if (error) throw error
  if (!data) return null

  const { course, ...lesson } = data as unknown as LessonRow & { course: CourseRow }

  const [attachmentsResult, siblingsResult, progressResult] = await Promise.all([
    supabase.from('lesson_attachments').select('*').eq('lesson_id', lessonId).order('sort_order', { ascending: true }),
    supabase.from('lessons').select('*').eq('course_id', course.id).eq('is_active', true).order('sort_order', { ascending: true }),
    supabase.from('lesson_progress').select('*').eq('student_id', studentId).eq('lesson_id', lessonId).maybeSingle(),
  ])

  if (attachmentsResult.error) throw attachmentsResult.error
  if (siblingsResult.error) throw siblingsResult.error
  if (progressResult.error) throw progressResult.error

  return {
    lesson,
    course,
    attachments: attachmentsResult.data ?? [],
    siblings: siblingsResult.data ?? [],
    progress: progressResult.data ?? null,
  }
}

// ---------------------------------------------------------------------------
// admin
// ---------------------------------------------------------------------------

export type CourseAdminPayload = Omit<CourseRow, 'id' | 'created_at'>

export async function fetchAllCoursesAdmin(): Promise<CourseRow[]> {
  const { data, error } = await supabase.from('courses').select('*').order('sort_order', { ascending: true })
  if (error) throw error
  return data ?? []
}

export async function fetchCourseAdminById(courseId: string): Promise<CourseRow | null> {
  const { data, error } = await supabase.from('courses').select('*').eq('id', courseId).maybeSingle()
  if (error) throw error
  return data
}

export async function createCourse(payload: CourseAdminPayload): Promise<CourseRow> {
  const { data, error } = await supabase.from('courses').insert([payload]).select().single()
  if (error) throw error
  return data
}

export async function updateCourse(id: string, payload: CourseAdminPayload): Promise<void> {
  const { error } = await supabase.from('courses').update(payload).eq('id', id)
  if (error) throw error
}

export async function deleteCourse(id: string): Promise<void> {
  const { error } = await supabase.from('courses').delete().eq('id', id)
  if (error) throw error
}

export async function fetchLessonsForCourseAdmin(courseId: string): Promise<LessonWithAttachments[]> {
  const { data, error } = await supabase
    .from('lessons')
    .select('*, attachments:lesson_attachments(*)')
    .eq('course_id', courseId)
    .order('sort_order', { ascending: true })
  if (error) throw error

  const lessons = (data ?? []) as unknown as LessonWithAttachments[]
  return lessons.map((lesson) => ({
    ...lesson,
    attachments: [...lesson.attachments].sort((a, b) => a.sort_order - b.sort_order),
  }))
}

export type LessonAttachmentInput = { label: string; file_url: string }

export type LessonAdminPayload = Omit<LessonRow, 'id' | 'created_at' | 'course_id'> & {
  attachments: LessonAttachmentInput[]
}

async function replaceLessonAttachments(lessonId: string, attachments: LessonAttachmentInput[]) {
  const { error: deleteError } = await supabase.from('lesson_attachments').delete().eq('lesson_id', lessonId)
  if (deleteError) throw deleteError
  if (!attachments.length) return
  const rows = attachments.map((attachment, index) => ({
    lesson_id: lessonId,
    label: attachment.label,
    file_url: attachment.file_url,
    sort_order: index,
  }))
  const { error: insertError } = await supabase.from('lesson_attachments').insert(rows)
  if (insertError) throw insertError
}

export async function createLesson(courseId: string, payload: LessonAdminPayload): Promise<void> {
  const { attachments, ...fields } = payload
  const { data: lesson, error } = await supabase
    .from('lessons')
    .insert([{ ...fields, course_id: courseId }])
    .select()
    .single()
  if (error) throw error
  await replaceLessonAttachments(lesson.id, attachments)
}

export async function updateLesson(id: string, payload: LessonAdminPayload): Promise<void> {
  const { attachments, ...fields } = payload
  const { error } = await supabase.from('lessons').update(fields).eq('id', id)
  if (error) throw error
  await replaceLessonAttachments(id, attachments)
}

export async function deleteLesson(id: string): Promise<void> {
  const { error } = await supabase.from('lessons').delete().eq('id', id)
  if (error) throw error
}
