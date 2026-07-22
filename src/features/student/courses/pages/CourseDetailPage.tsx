import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, PlayCircle } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Seo } from '@/components/common/Seo'
import { PageLoader } from '@/components/common/PageLoader'
import { ProgressBar } from '@/components/common/ProgressBar'
import { Card, CardContent } from '@/components/ui/card'
import { useCourse } from '@/hooks/useCourses'
import { SITE } from '@/constants/site'
import { ROUTES } from '@/constants/routes'
import { cn } from '@/utils/cn'

export default function CourseDetailPage() {
  const { courseSlug } = useParams<{ courseSlug: string }>()
  const { data: course, isLoading, isError, refetch } = useCourse(courseSlug)

  if (isLoading) return <PageLoader />
  if (isError) {
    return (
      <Container className="py-8">
        <ErrorState onRetry={() => refetch()} />
      </Container>
    )
  }
  if (!course) {
    return (
      <Container className="py-8">
        <EmptyState title="Kurs bulunamadı" description="Bu kursa erişiminiz olmayabilir." />
      </Container>
    )
  }

  const totalLessons = course.lessons.length
  const completedLessons = course.lessons.filter((l) => l.progress?.is_completed).length
  const percent = totalLessons === 0 ? 0 : Math.round((completedLessons / totalLessons) * 100)

  return (
    <>
      <Seo title={`${course.title} | ${SITE.name}`} description={course.description} />
      <Container className="flex flex-col gap-6 py-8">
        <Link to={ROUTES.studentCourses} className="text-muted-foreground hover:text-primary inline-flex items-center gap-2 text-sm font-medium">
          <ArrowLeft className="size-4" />
          Tüm kurslarım
        </Link>

        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{course.title}</h1>
          <p className="text-muted-foreground mt-1">{course.description}</p>
        </div>

        <div className="flex flex-col gap-1.5 sm:max-w-sm">
          <div className="text-muted-foreground flex items-center justify-between text-xs">
            <span>
              {completedLessons}/{totalLessons} ders tamamlandı
            </span>
            <span>%{percent}</span>
          </div>
          <ProgressBar value={percent} />
        </div>

        {!course.lessons.length ? (
          <EmptyState title="Henüz ders eklenmedi" description="Yakında burada yer alacak." />
        ) : (
          <div className="flex flex-col gap-3">
            {course.lessons.map((lesson, index) => {
              const isCompleted = lesson.progress?.is_completed
              const isStarted = Boolean(lesson.progress) && !isCompleted
              return (
                <Link key={lesson.id} to={ROUTES.studentLesson(course.slug, lesson.id)}>
                  <Card className="transition-all hover:-translate-y-0.5 hover:shadow-glow">
                    <CardContent className="flex items-center gap-4 py-4">
                      <span
                        className={cn(
                          'flex size-10 shrink-0 items-center justify-center rounded-full',
                          isCompleted ? 'bg-success/15 text-success' : 'bg-accent text-primary',
                        )}
                      >
                        {isCompleted ? <CheckCircle2 className="size-5" /> : <PlayCircle className="size-5" />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-muted-foreground text-xs">Ders {index + 1}</p>
                        <p className="truncate font-medium">{lesson.title}</p>
                      </div>
                      {isStarted ? <span className="text-primary text-xs font-medium">Devam ediyor</span> : null}
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        )}
      </Container>
    </>
  )
}
