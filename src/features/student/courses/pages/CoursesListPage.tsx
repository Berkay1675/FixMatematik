import { BookOpen } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Seo } from '@/components/common/Seo'
import { Skeleton } from '@/components/ui/skeleton'
import { useEnrolledCourses } from '@/hooks/useCourses'
import { SITE } from '@/constants/site'
import { CourseCard } from '@/features/student/courses/components/CourseCard'

export default function CoursesListPage() {
  const { data: courses, isLoading, isError, refetch } = useEnrolledCourses()

  return (
    <>
      <Seo title={`Kurslarım | ${SITE.name}`} description="Kayıtlı olduğunuz kurslar." />
      <Container className="flex flex-col gap-6 py-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Kurslarım</h1>
          <p className="text-muted-foreground mt-1">Kayıtlı olduğun kurslara buradan erişebilirsin.</p>
        </div>

        {isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : isLoading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-56 w-full" />
            ))}
          </div>
        ) : !courses?.length ? (
          <EmptyState icon={BookOpen} title="Henüz kursun yok" description="Bir paket satın aldığında veya kayıt yapıldığında kursların burada görünecek." />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course, index) => (
              <CourseCard key={course.id} course={course} index={index} />
            ))}
          </div>
        )}
      </Container>
    </>
  )
}
