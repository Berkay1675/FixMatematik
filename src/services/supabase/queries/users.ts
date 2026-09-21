import { supabase } from '@/services/supabase/client'
import type { ProfileRow, UserRole } from '@/types/database'
import type { EnrollmentWithCourse } from '@/types/content'

export async function fetchAllProfilesAdmin(): Promise<ProfileRow[]> {
  const { data, error } = await supabase.from('profiles').select('*').order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

export async function updateUserRole(userId: string, role: UserRole): Promise<void> {
  const { error } = await supabase.from('profiles').update({ role }).eq('id', userId)
  if (error) throw error
}

export async function deleteProfile(userId: string): Promise<void> {
  const { error } = await supabase.from('profiles').delete().eq('id', userId)
  if (error) throw error
}

export async function fetchEnrollmentsForStudent(studentId: string): Promise<EnrollmentWithCourse[]> {
  const { data, error } = await supabase
    .from('enrollments')
    .select('*, course:courses(id, slug, title)')
    .eq('student_id', studentId)
  if (error) throw error
  return (data ?? []) as unknown as EnrollmentWithCourse[]
}

export async function enrollStudentInCourse(studentId: string, courseId: string): Promise<void> {
  const { error } = await supabase.from('enrollments').insert([{ student_id: studentId, course_id: courseId }])
  if (error) throw error
}

export async function unenrollStudent(enrollmentId: string): Promise<void> {
  const { error } = await supabase.from('enrollments').delete().eq('id', enrollmentId)
  if (error) throw error
}
