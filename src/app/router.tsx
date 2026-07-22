import * as React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { StudentLayout } from '@/components/layout/StudentLayout'
import { AdminLayout } from '@/components/layout/AdminLayout'
import { PageLoader } from '@/components/common/PageLoader'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import { GuestRoute } from '@/components/auth/GuestRoute'

const HomePage = React.lazy(() => import('@/pages/HomePage'))
const PackagesPage = React.lazy(() => import('@/features/packages/pages/PackagesPage'))
const PackageDetailPage = React.lazy(() => import('@/features/packages/pages/PackageDetailPage'))
const FaqPage = React.lazy(() => import('@/features/faq/pages/FaqPage'))
const BlogListPage = React.lazy(() => import('@/features/blog/pages/BlogListPage'))
const BlogPostPage = React.lazy(() => import('@/features/blog/pages/BlogPostPage'))
const ContactPage = React.lazy(() => import('@/features/contact/pages/ContactPage'))
const PrivacyPolicyPage = React.lazy(() => import('@/features/legal/pages/PrivacyPolicyPage'))
const TermsOfUsePage = React.lazy(() => import('@/features/legal/pages/TermsOfUsePage'))
const KvkkPage = React.lazy(() => import('@/features/legal/pages/KvkkPage'))
const NotFoundPage = React.lazy(() => import('@/pages/NotFoundPage'))

const LoginPage = React.lazy(() => import('@/features/auth/pages/LoginPage'))
const RegisterPage = React.lazy(() => import('@/features/auth/pages/RegisterPage'))
const ForgotPasswordPage = React.lazy(() => import('@/features/auth/pages/ForgotPasswordPage'))
const ResetPasswordPage = React.lazy(() => import('@/features/auth/pages/ResetPasswordPage'))
const AuthCallbackPage = React.lazy(() => import('@/features/auth/pages/AuthCallbackPage'))
const ProfilePage = React.lazy(() => import('@/features/profile/pages/ProfilePage'))

const StudentDashboardPage = React.lazy(() => import('@/features/student/dashboard/pages/DashboardPage'))
const CoursesListPage = React.lazy(() => import('@/features/student/courses/pages/CoursesListPage'))
const CourseDetailPage = React.lazy(() => import('@/features/student/courses/pages/CourseDetailPage'))
const LessonPlayerPage = React.lazy(() => import('@/features/student/player/pages/LessonPlayerPage'))
const WatchHistoryPage = React.lazy(() => import('@/features/student/history/pages/WatchHistoryPage'))
const StudentAnnouncementsPage = React.lazy(() => import('@/features/student/announcements/pages/AnnouncementsPage'))
const StudentCalendarPage = React.lazy(() => import('@/features/student/calendar/pages/CalendarPage'))
const StudentHomeworkPage = React.lazy(() => import('@/features/student/homework/pages/HomeworkPage'))
const StudentExamResultsPage = React.lazy(() => import('@/features/student/exams/pages/ExamResultsPage'))
const StudentExamLinksPage = React.lazy(() => import('@/features/student/examLinks/pages/ExamLinksPage'))

const AdminDashboardPage = React.lazy(() => import('@/features/admin/dashboard/pages/DashboardPage'))
const BannersAdminPage = React.lazy(() => import('@/features/admin/banners/pages/BannersAdminPage'))
const PackagesAdminPage = React.lazy(() => import('@/features/admin/packages/pages/PackagesAdminPage'))
const VideosAdminPage = React.lazy(() => import('@/features/admin/videos/pages/VideosAdminPage'))
const WhatsappAdminPage = React.lazy(() => import('@/features/admin/whatsapp/pages/WhatsappAdminPage'))
const FaqAdminPage = React.lazy(() => import('@/features/admin/faq/pages/FaqAdminPage'))
const TestimonialsAdminPage = React.lazy(() => import('@/features/admin/testimonials/pages/TestimonialsAdminPage'))
const BlogAdminPage = React.lazy(() => import('@/features/admin/blog/pages/BlogAdminPage'))
const SiteSettingsAdminPage = React.lazy(() => import('@/features/admin/settings/pages/SiteSettingsAdminPage'))
const ContactMessagesAdminPage = React.lazy(() => import('@/features/admin/messages/pages/ContactMessagesAdminPage'))
const CoursesAdminPage = React.lazy(() => import('@/features/admin/courses/pages/CoursesAdminPage'))
const CourseDetailAdminPage = React.lazy(() => import('@/features/admin/courses/pages/CourseDetailAdminPage'))
const AdminAnnouncementsPage = React.lazy(() => import('@/features/admin/announcements/pages/AnnouncementsAdminPage'))
const LiveSessionsAdminPage = React.lazy(() => import('@/features/admin/calendar/pages/LiveSessionsAdminPage'))
const UsersAdminPage = React.lazy(() => import('@/features/admin/users/pages/UsersAdminPage'))
const HomeworkAdminPage = React.lazy(() => import('@/features/admin/homework/pages/HomeworkAdminPage'))
const ExamsAdminPage = React.lazy(() => import('@/features/admin/exams/pages/ExamsAdminPage'))
const ExamDetailAdminPage = React.lazy(() => import('@/features/admin/exams/pages/ExamDetailAdminPage'))
const ExamLinksAdminPage = React.lazy(() => import('@/features/admin/examLinks/pages/ExamLinksAdminPage'))

function withSuspense(element: React.ReactNode) {
  return <React.Suspense fallback={<PageLoader />}>{element}</React.Suspense>
}

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: '/', element: withSuspense(<HomePage />) },
      { path: '/paketler', element: withSuspense(<PackagesPage />) },
      { path: '/paketler/:slug', element: withSuspense(<PackageDetailPage />) },
      { path: '/sss', element: withSuspense(<FaqPage />) },
      { path: '/blog', element: withSuspense(<BlogListPage />) },
      { path: '/blog/:slug', element: withSuspense(<BlogPostPage />) },
      { path: '/iletisim', element: withSuspense(<ContactPage />) },
      { path: '/gizlilik-politikasi', element: withSuspense(<PrivacyPolicyPage />) },
      { path: '/kullanim-sartlari', element: withSuspense(<TermsOfUsePage />) },
      { path: '/kvkk', element: withSuspense(<KvkkPage />) },

      { path: '/giris', element: withSuspense(<GuestRoute><LoginPage /></GuestRoute>) },
      { path: '/kayit', element: withSuspense(<GuestRoute><RegisterPage /></GuestRoute>) },
      { path: '/sifremi-unuttum', element: withSuspense(<GuestRoute><ForgotPasswordPage /></GuestRoute>) },
      { path: '/sifre-sifirla', element: withSuspense(<ResetPasswordPage />) },
      { path: '/auth/callback', element: withSuspense(<AuthCallbackPage />) },

      { path: '/profil', element: withSuspense(<ProtectedRoute><ProfilePage /></ProtectedRoute>) },

      { path: '*', element: withSuspense(<NotFoundPage />) },
    ],
  },
  {
    path: '/panel',
    element: (
      <ProtectedRoute requireRole="student">
        <StudentLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: withSuspense(<StudentDashboardPage />) },
      { path: 'kurslarim', element: withSuspense(<CoursesListPage />) },
      { path: 'kurslarim/:courseSlug', element: withSuspense(<CourseDetailPage />) },
      { path: 'kurslarim/:courseSlug/:lessonId', element: withSuspense(<LessonPlayerPage />) },
      { path: 'gecmis', element: withSuspense(<WatchHistoryPage />) },
      { path: 'duyurular', element: withSuspense(<StudentAnnouncementsPage />) },
      { path: 'takvim', element: withSuspense(<StudentCalendarPage />) },
      { path: 'odevler', element: withSuspense(<StudentHomeworkPage />) },
      { path: 'sinav-sonuclarim', element: withSuspense(<StudentExamResultsPage />) },
      { path: 'sinavlarim', element: withSuspense(<StudentExamLinksPage />) },
    ],
  },
  {
    path: '/admin',
    element: (
      <ProtectedRoute requireRole="admin">
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: withSuspense(<AdminDashboardPage />) },
      { path: 'bannerlar', element: withSuspense(<BannersAdminPage />) },
      { path: 'paketler', element: withSuspense(<PackagesAdminPage />) },
      { path: 'videolar', element: withSuspense(<VideosAdminPage />) },
      { path: 'whatsapp', element: withSuspense(<WhatsappAdminPage />) },
      { path: 'sss', element: withSuspense(<FaqAdminPage />) },
      { path: 'yorumlar', element: withSuspense(<TestimonialsAdminPage />) },
      { path: 'blog', element: withSuspense(<BlogAdminPage />) },
      { path: 'site-ayarlari', element: withSuspense(<SiteSettingsAdminPage />) },
      { path: 'mesajlar', element: withSuspense(<ContactMessagesAdminPage />) },
      { path: 'kurslar', element: withSuspense(<CoursesAdminPage />) },
      { path: 'kurslar/:courseId', element: withSuspense(<CourseDetailAdminPage />) },
      { path: 'duyurular', element: withSuspense(<AdminAnnouncementsPage />) },
      { path: 'takvim', element: withSuspense(<LiveSessionsAdminPage />) },
      { path: 'kullanicilar', element: withSuspense(<UsersAdminPage />) },
      { path: 'odevler', element: withSuspense(<HomeworkAdminPage />) },
      { path: 'sinavlar', element: withSuspense(<ExamsAdminPage />) },
      { path: 'sinavlar/:examId', element: withSuspense(<ExamDetailAdminPage />) },
      { path: 'sinav-baglantilari', element: withSuspense(<ExamLinksAdminPage />) },
    ],
  },
])
