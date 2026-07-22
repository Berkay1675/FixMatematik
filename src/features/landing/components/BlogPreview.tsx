import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { SectionHeading } from '@/components/common/SectionHeading'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { useBlogPosts } from '@/hooks/useBlog'
import { ROUTES } from '@/constants/routes'
import { BlogCard } from '@/features/blog/components/BlogCard'

export function BlogPreview() {
  const { data: posts, isLoading, isError, refetch } = useBlogPosts({})

  return (
    <section className="py-24">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Blog"
          title="LGS ve YKS hazırlığına dair güncel içerikler"
          description="Uzman kadromuzdan çalışma teknikleri, konu anlatımları ve sınav stratejileri."
        />

        {isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : isLoading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-80 w-full" />
            ))}
          </div>
        ) : !posts?.length ? (
          <EmptyState icon={BookOpen} title="Henüz yazı eklenmedi" description="Yakında burada yer alacak." />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.slice(0, 3).map((post, index) => (
              <BlogCard key={post.id} post={post} index={index} />
            ))}
          </div>
        )}

        <div className="flex justify-center">
          <Button variant="outline" size="lg" asChild>
            <Link to={ROUTES.blog}>
              Tüm Yazıları Gör
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  )
}
