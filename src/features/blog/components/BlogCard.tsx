import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Calendar } from 'lucide-react'
import type { BlogPostWithCategory } from '@/types/content'
import { formatDate } from '@/utils/formatters'
import { ROUTES } from '@/constants/routes'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'

export function BlogCard({ post, index = 0 }: { post: BlogPostWithCategory; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="h-full"
    >
      <Link to={ROUTES.blogPost(post.slug)} className="block h-full">
        <Card className="h-full overflow-hidden transition-all hover:-translate-y-1 hover:shadow-glow">
          <div className="from-primary/80 to-primary relative aspect-video w-full overflow-hidden bg-gradient-to-br via-blue-500">
            {post.cover_image_url ? (
              <img src={post.cover_image_url} alt={post.title} className="size-full object-cover" loading="lazy" />
            ) : null}
          </div>
          <CardContent className="flex flex-col gap-3 pt-6">
            <div className="flex items-center justify-between gap-2">
              {post.category ? <Badge variant="accent">{post.category.name}</Badge> : <span />}
              {post.published_at ? (
                <span className="text-muted-foreground flex items-center gap-1.5 text-xs">
                  <Calendar className="size-3.5" />
                  {formatDate(post.published_at)}
                </span>
              ) : null}
            </div>
            <h3 className="line-clamp-2 font-semibold">{post.title}</h3>
            <p className="text-muted-foreground line-clamp-2 text-sm leading-relaxed">{post.excerpt}</p>
            <span className="text-primary mt-1 inline-flex items-center gap-1 text-sm font-medium">
              Devamını oku
              <ArrowUpRight className="size-3.5" />
            </span>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  )
}
