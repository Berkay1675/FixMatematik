import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Calendar } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Seo } from '@/components/common/Seo'
import { PageLoader } from '@/components/common/PageLoader'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { useBlogPost, useRelatedPosts } from '@/hooks/useBlog'
import { formatDate } from '@/utils/formatters'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/constants/site'
import { RelatedPosts } from '@/features/blog/components/RelatedPosts'

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>()
  const { data: post, isLoading, isError, refetch } = useBlogPost(slug)
  const { data: relatedPosts } = useRelatedPosts(post)

  if (isLoading) return <PageLoader />
  if (isError) {
    return (
      <Container className="py-24">
        <ErrorState onRetry={() => refetch()} />
      </Container>
    )
  }
  if (!post) {
    return (
      <Container className="py-24">
        <EmptyState title="Yazı bulunamadı" description="Aradığınız yazı kaldırılmış veya yanlış bağlantıya sahip olabilir." />
      </Container>
    )
  }

  const canonicalUrl = `${SITE.url}${ROUTES.blogPost(post.slug)}`

  return (
    <>
      <Seo
        title={post.seo_title || `${post.title} | ${SITE.name}`}
        description={post.seo_description || post.excerpt}
        image={post.cover_image_url ?? undefined}
        type="article"
        url={canonicalUrl}
        canonical={canonicalUrl}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.title,
          description: post.seo_description || post.excerpt,
          image: post.cover_image_url ?? undefined,
          datePublished: post.published_at ?? undefined,
          author: { '@type': 'Organization', name: SITE.name },
          publisher: {
            '@type': 'Organization',
            name: SITE.name,
            logo: { '@type': 'ImageObject', url: `${SITE.url}/logo-icon.png` },
          },
          mainEntityOfPage: canonicalUrl,
        }}
      />
      <article className="py-16">
        <Container className="max-w-3xl">
          <Link to={ROUTES.blog} className="text-muted-foreground hover:text-primary mb-8 inline-flex items-center gap-2 text-sm font-medium">
            <ArrowLeft className="size-4" />
            Tüm yazılara dön
          </Link>

          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-3">
              {post.category ? <Badge variant="accent">{post.category.name}</Badge> : null}
              {post.published_at ? (
                <span className="text-muted-foreground flex items-center gap-1.5 text-xs">
                  <Calendar className="size-3.5" />
                  {formatDate(post.published_at)}
                </span>
              ) : null}
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">{post.title}</h1>
            <p className="text-muted-foreground text-lg leading-relaxed">{post.excerpt}</p>
          </div>

          {post.cover_image_url ? (
            <div className="mt-8 aspect-video w-full overflow-hidden rounded-2xl">
              <img src={post.cover_image_url} alt={post.title} className="size-full object-cover" />
            </div>
          ) : null}

          <div className="mt-10 max-w-none">
            {post.content.split('\n').map((paragraph, index) =>
              paragraph.trim() ? (
                <p key={index} className="text-foreground/90 mb-4 leading-relaxed">
                  {paragraph}
                </p>
              ) : null,
            )}
          </div>

          {relatedPosts?.length ? (
            <>
              <Separator className="my-14" />
              <RelatedPosts posts={relatedPosts} />
            </>
          ) : null}
        </Container>
      </article>
    </>
  )
}
