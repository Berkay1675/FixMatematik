import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react'
import type { CourseWithProgress } from '@/types/content'
import { Card, CardContent } from '@/components/ui/card'
import { ProgressBar } from '@/components/common/ProgressBar'
import { ROUTES } from '@/constants/routes'

export function CourseCard({ course, index = 0 }: { course: CourseWithProgress; index?: number }) {
  const percent = course.totalLessons === 0 ? 0 : Math.round((course.completedLessons / course.totalLessons) * 100)
  const isDone = course.totalLessons > 0 && course.completedLessons === course.totalLessons

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
    >
      <Link to={ROUTES.studentCourseDetail(course.slug)} className="block h-full">
        <Card className="h-full transition-all hover:-translate-y-1 hover:shadow-glow">
          <CardContent className="flex h-full flex-col gap-4 pt-6">
            <div className="flex items-start justify-between gap-3">
              <span className="bg-accent text-primary flex size-11 items-center justify-center rounded-xl">
                <BookOpen className="size-5" />
              </span>
              {isDone ? <CheckCircle2 className="text-success size-5" /> : null}
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">{course.title}</h3>
              <p className="text-muted-foreground mt-1 line-clamp-2 text-sm leading-relaxed">{course.description}</p>
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="text-muted-foreground flex items-center justify-between text-xs">
                <span>
                  {course.completedLessons}/{course.totalLessons} ders tamamlandı
                </span>
                <span>%{percent}</span>
              </div>
              <ProgressBar value={percent} />
            </div>
            <span className="text-primary inline-flex items-center gap-1 text-sm font-medium">
              Kursa Git <ArrowRight className="size-3.5" />
            </span>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  )
}
