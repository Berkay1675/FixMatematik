import * as React from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { PageLoader } from '@/components/common/PageLoader'
import { Seo } from '@/components/common/Seo'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/contexts/AuthContext'
import { useLessonPlayerData } from '@/hooks/useCourses'
import { useUpsertLessonProgress } from '@/hooks/useLessonProgress'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/constants/site'
import { LessonVideoPlayer } from '@/features/student/player/components/LessonVideoPlayer'
import { LessonNotes } from '@/features/student/player/components/LessonNotes'
import { LessonAttachments } from '@/features/student/player/components/LessonAttachments'

const PROGRESS_SAVE_INTERVAL_SECONDS = 8
const COMPLETION_THRESHOLD = 0.9

export default function LessonPlayerPage() {
  const { courseSlug, lessonId } = useParams<{ courseSlug: string; lessonId: string }>()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { data, isLoading, isError, refetch } = useLessonPlayerData(lessonId)
  const upsertProgress = useUpsertLessonProgress()

  const [currentTime, setCurrentTime] = React.useState(0)
  const lastSavedAtRef = React.useRef(0)

  function saveProgress(seconds: number, duration: number, forceCompleted = false) {
    if (!user || !lessonId) return
    const isCompleted = forceCompleted || (duration > 0 && seconds / duration >= COMPLETION_THRESHOLD)
    upsertProgress.mutate({
      student_id: user.id,
      lesson_id: lessonId,
      progress_seconds: seconds,
      is_completed: isCompleted,
      last_watched_at: new Date().toISOString(),
    })
  }

  function handleProgress(seconds: number, duration: number) {
    setCurrentTime(seconds)
    if (seconds - lastSavedAtRef.current < PROGRESS_SAVE_INTERVAL_SECONDS) return
    lastSavedAtRef.current = seconds
    saveProgress(seconds, duration)
  }

  function handleEnded() {
    saveProgress(currentTime, currentTime || 1, true)
  }

  if (isLoading) return <PageLoader />
  if (isError) {
    return (
      <Container className="py-8">
        <ErrorState onRetry={() => refetch()} />
      </Container>
    )
  }
  if (!data) {
    return (
      <Container className="py-8">
        <EmptyState title="Ders bulunamadı" description="Bu derse erişiminiz olmayabilir." />
      </Container>
    )
  }

  const { lesson, course, attachments, siblings, progress } = data
  const currentIndex = siblings.findIndex((s) => s.id === lesson.id)
  const previousLesson = currentIndex > 0 ? siblings[currentIndex - 1] : null
  const nextLesson = currentIndex >= 0 && currentIndex < siblings.length - 1 ? siblings[currentIndex + 1] : null

  return (
    <>
      <Seo title={`${lesson.title} | ${SITE.name}`} description={lesson.description} />
      <Container className="flex flex-col gap-6 py-8">
        <Link
          to={ROUTES.studentCourseDetail(courseSlug ?? course.slug)}
          className="text-muted-foreground hover:text-primary inline-flex items-center gap-2 text-sm font-medium"
        >
          <ArrowLeft className="size-4" />
          {course.title}
        </Link>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="flex flex-col gap-6 lg:col-span-2">
            <LessonVideoPlayer
              key={lesson.id}
              youtubeId={lesson.youtube_id}
              startAtSeconds={progress?.progress_seconds ?? 0}
              onProgress={handleProgress}
              onEnded={handleEnded}
            />

            <div>
              <h1 className="text-xl font-bold tracking-tight sm:text-2xl">{lesson.title}</h1>
              {lesson.description ? <p className="text-muted-foreground mt-2 leading-relaxed">{lesson.description}</p> : null}
            </div>

            <div className="flex items-center justify-between gap-3">
              <Button
                variant="outline"
                disabled={!previousLesson}
                onClick={() => previousLesson && navigate(ROUTES.studentLesson(course.slug, previousLesson.id))}
              >
                <ChevronLeft className="size-4" />
                Önceki Ders
              </Button>
              <Button disabled={!nextLesson} onClick={() => nextLesson && navigate(ROUTES.studentLesson(course.slug, nextLesson.id))}>
                Sonraki Ders
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <LessonAttachments attachments={attachments} />
            <LessonNotes lessonId={lesson.id} currentTime={currentTime} />
          </div>
        </div>
      </Container>
    </>
  )
}
