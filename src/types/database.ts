export type SiteSettingsRow = {
  id: number
  hero_headline: string
  hero_subtitle: string
  hero_cta_primary_label: string
  hero_cta_secondary_label: string
  stat_students: number
  stat_teachers: number
  stat_satisfaction: number
  phone: string
  whatsapp_number: string
  email: string
  address: string
  instagram_url: string | null
  youtube_url: string | null
  map_embed_url: string | null
  lgs_exam_date: string | null
  yks_exam_date: string | null
  updated_at: string
}

export type PackageRow = {
  id: string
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
  created_at: string
  updated_at: string
}

export type PackageFeatureRow = {
  id: string
  package_id: string
  label: string
  sort_order: number
}

export type VideoRow = {
  id: string
  title: string
  description: string | null
  youtube_id: string
  thumbnail_url: string | null
  sort_order: number
  is_active: boolean
  created_at: string
}

export type WhatsappGroupRow = {
  id: string
  title: string
  description: string
  image_url: string | null
  join_url: string
  sort_order: number
  is_active: boolean
}

export type FaqItemRow = {
  id: string
  question: string
  answer: string
  sort_order: number
  is_active: boolean
}

export type TestimonialRow = {
  id: string
  name: string
  role: string | null
  photo_url: string | null
  rating: number
  comment: string
  sort_order: number
  is_active: boolean
}

export type BlogCategoryRow = {
  id: string
  name: string
  slug: string
}

export type BlogPostRow = {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  cover_image_url: string | null
  category_id: string | null
  seo_title: string | null
  seo_description: string | null
  published_at: string | null
  created_at: string
}

export type ContactMessageRow = {
  id: string
  name: string
  email: string
  phone: string | null
  subject: string
  message: string
  is_read: boolean
  created_at: string
}

export type ContactMessageInsert = Omit<ContactMessageRow, 'id' | 'is_read' | 'created_at'>

export type UserRole = 'student' | 'admin'

export type ProfileRow = {
  id: string
  email: string
  full_name: string | null
  phone: string | null
  role: UserRole
  avatar_url: string | null
  created_at: string
  updated_at: string
}

export type ProfileUpdate = Partial<Pick<ProfileRow, 'full_name' | 'phone' | 'avatar_url' | 'role'>>

export type CourseRow = {
  id: string
  slug: string
  title: string
  description: string
  cover_image_url: string | null
  sort_order: number
  is_active: boolean
  created_at: string
}

export type LessonRow = {
  id: string
  course_id: string
  title: string
  description: string
  youtube_id: string
  duration_seconds: number
  sort_order: number
  is_active: boolean
  created_at: string
}

export type LessonAttachmentRow = {
  id: string
  lesson_id: string
  label: string
  file_url: string
  sort_order: number
}

export type EnrollmentRow = {
  id: string
  student_id: string
  course_id: string
  enrolled_at: string
}

export type LessonProgressRow = {
  id: string
  student_id: string
  lesson_id: string
  progress_seconds: number
  is_completed: boolean
  last_watched_at: string
}

export type LessonProgressUpsert = Omit<LessonProgressRow, 'id'>

export type LessonNoteRow = {
  id: string
  student_id: string
  lesson_id: string
  timestamp_seconds: number | null
  content: string
  created_at: string
}

export type LessonNoteInsert = Omit<LessonNoteRow, 'id' | 'created_at'>

export type AnnouncementRow = {
  id: string
  title: string
  content: string
  is_pinned: boolean
  published_at: string
  created_at: string
}

export type LiveSessionRow = {
  id: string
  title: string
  description: string
  course_id: string | null
  starts_at: string
  meeting_url: string
  sort_order: number
}

export type BannerRow = {
  id: string
  title: string
  subtitle: string | null
  image_url: string
  link_url: string | null
  sort_order: number
  is_active: boolean
  created_at: string
}

export type HomeworkRow = {
  id: string
  course_id: string | null
  title: string
  description: string
  due_date: string
  resource_url: string | null
  solution_url: string | null
  is_active: boolean
  created_at: string
}

export type HomeworkCompletionRow = {
  id: string
  homework_id: string
  student_id: string
  is_completed: boolean
  note: string | null
  completed_at: string | null
}

export type HomeworkCompletionUpsert = Omit<HomeworkCompletionRow, 'id'>

export type ExamLinkRow = {
  id: string
  course_id: string | null
  title: string
  description: string
  exam_date: string
  resource_url: string | null
  is_active: boolean
  created_at: string
}

export type ExamLinkCompletionRow = {
  id: string
  exam_link_id: string
  student_id: string
  is_completed: boolean
  note: string | null
  completed_at: string | null
}

export type ExamLinkCompletionUpsert = Omit<ExamLinkCompletionRow, 'id'>

export type ExamRow = {
  id: string
  title: string
  exam_date: string
  exam_type: string | null
  created_at: string
}

export type ExamResultRow = {
  id: string
  exam_id: string
  student_id: string
  total_net: number
  created_at: string
}

export type ExamSubjectScoreRow = {
  id: string
  exam_result_id: string
  subject: string
  correct: number
  wrong: number
  blank: number
  net: number
  sort_order: number
}

type Table<Row, Insert = Partial<Row>, Update = Partial<Row>> = {
  Row: Row
  Insert: Insert
  Update: Update
  Relationships: []
}

export type Database = {
  public: {
    Tables: {
      site_settings: Table<SiteSettingsRow>
      packages: Table<PackageRow>
      package_features: Table<PackageFeatureRow>
      videos: Table<VideoRow>
      whatsapp_groups: Table<WhatsappGroupRow>
      faq_items: Table<FaqItemRow>
      testimonials: Table<TestimonialRow>
      blog_categories: Table<BlogCategoryRow>
      blog_posts: Table<BlogPostRow>
      contact_messages: Table<ContactMessageRow, ContactMessageInsert>
      profiles: Table<ProfileRow, never, ProfileUpdate>
      courses: Table<CourseRow>
      lessons: Table<LessonRow>
      lesson_attachments: Table<LessonAttachmentRow>
      enrollments: Table<EnrollmentRow>
      lesson_progress: Table<LessonProgressRow, LessonProgressUpsert>
      lesson_notes: Table<LessonNoteRow, LessonNoteInsert>
      announcements: Table<AnnouncementRow>
      live_sessions: Table<LiveSessionRow>
      banners: Table<BannerRow>
      homework: Table<HomeworkRow>
      homework_completions: Table<HomeworkCompletionRow, HomeworkCompletionUpsert>
      exam_links: Table<ExamLinkRow>
      exam_link_completions: Table<ExamLinkCompletionRow, ExamLinkCompletionUpsert>
      exams: Table<ExamRow>
      exam_results: Table<ExamResultRow>
      exam_subject_scores: Table<ExamSubjectScoreRow>
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}
