import type {
  PackageFeatureRow,
  PackageRow,
  BlogPostRow,
  BlogCategoryRow,
  CourseRow,
  LessonRow,
  LessonAttachmentRow,
  LessonProgressRow,
  EnrollmentRow,
  HomeworkRow,
  HomeworkCompletionRow,
  ExamLinkRow,
  ExamLinkCompletionRow,
  ExamRow,
  ExamResultRow,
  ExamSubjectScoreRow,
  ProfileRow,
} from '@/types/database'

export type PackageWithFeatures = PackageRow & {
  features: PackageFeatureRow[]
}

export type BlogPostWithCategory = BlogPostRow & {
  category: BlogCategoryRow | null
}

export type LessonWithProgress = LessonRow & {
  progress: LessonProgressRow | null
}

export type CourseWithLessons = CourseRow & {
  lessons: LessonWithProgress[]
}

export type CourseWithProgress = CourseRow & {
  totalLessons: number
  completedLessons: number
}

export type LessonWithAttachments = LessonRow & {
  attachments: LessonAttachmentRow[]
}

export type WatchHistoryEntry = LessonProgressRow & {
  lesson: LessonRow & { course: Pick<CourseRow, 'id' | 'slug' | 'title'> }
}

export type EnrollmentWithCourse = EnrollmentRow & {
  course: Pick<CourseRow, 'id' | 'slug' | 'title'>
}

export type HomeworkWithCompletion = HomeworkRow & {
  course: Pick<CourseRow, 'id' | 'title'> | null
  completion: HomeworkCompletionRow | null
}

export type ExamLinkWithCompletion = ExamLinkRow & {
  course: Pick<CourseRow, 'id' | 'title'> | null
  completion: ExamLinkCompletionRow | null
}

export type ExamResultWithSubjects = ExamResultRow & {
  exam: ExamRow
  subjects: ExamSubjectScoreRow[]
}

export type ExamResultWithStudent = ExamResultRow & {
  student: Pick<ProfileRow, 'id' | 'full_name' | 'email'>
  subjects: ExamSubjectScoreRow[]
}
