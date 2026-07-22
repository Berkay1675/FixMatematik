import type { BlogPostWithCategory } from '@/types/content'
import { BlogCard } from '@/features/blog/components/BlogCard'

export function RelatedPosts({ posts }: { posts: BlogPostWithCategory[] }) {
  if (!posts.length) return null

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-xl font-bold">İlgili Yazılar</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, index) => (
          <BlogCard key={post.id} post={post} index={index} />
        ))}
      </div>
    </div>
  )
}
