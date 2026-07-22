import * as React from 'react'
import { Container } from '@/components/common/Container'
import { SectionHeading } from '@/components/common/SectionHeading'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { GradientBackdrop } from '@/components/common/GradientBackdrop'
import { Seo } from '@/components/common/Seo'
import { Skeleton } from '@/components/ui/skeleton'
import { useBlogCategories, useBlogPosts } from '@/hooks/useBlog'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/constants/site'
import { BlogCard } from '@/features/blog/components/BlogCard'
import { CategoryFilter } from '@/features/blog/components/CategoryFilter'
import { SearchBar } from '@/features/blog/components/SearchBar'

export default function BlogListPage() {
  const [search, setSearch] = React.useState('')
  const [categorySlug, setCategorySlug] = React.useState<string | undefined>(undefined)

  const { data: categories } = useBlogCategories()
  const { data: posts, isLoading, isError, refetch } = useBlogPosts({ search: search || undefined, categorySlug })

  return (
    <>
      <Seo
        title={`Blog | ${SITE.name}`}
        description="LGS ve YKS hazırlığına dair güncel içerikler, çalışma teknikleri ve konu anlatımları."
        canonical={`${SITE.url}${ROUTES.blog}`}
      />
      <section className="relative overflow-hidden pt-20 pb-24">
        <GradientBackdrop />
        <Container className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Blog"
            title="LGS ve YKS hazırlığına dair güncel içerikler"
            description="Uzman kadromuzdan çalışma teknikleri, konu anlatımları ve sınav stratejileri."
          />

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CategoryFilter categories={categories ?? []} activeSlug={categorySlug} onChange={setCategorySlug} />
            <SearchBar value={search} onChange={setSearch} />
          </div>

          {isError ? (
            <ErrorState onRetry={() => refetch()} />
          ) : isLoading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-80 w-full" />
              ))}
            </div>
          ) : !posts?.length ? (
            <EmptyState title="Sonuç bulunamadı" description="Aramanızla eşleşen bir yazı bulunamadı." />
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, index) => (
                <BlogCard key={post.id} post={post} index={index} />
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  )
}
