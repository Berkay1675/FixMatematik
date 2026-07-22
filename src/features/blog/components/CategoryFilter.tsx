import { cn } from '@/utils/cn'
import type { BlogCategoryRow } from '@/types/database'
import { Button } from '@/components/ui/button'

type CategoryFilterProps = {
  categories: BlogCategoryRow[]
  activeSlug?: string
  onChange: (slug: string | undefined) => void
}

export function CategoryFilter({ categories, activeSlug, onChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        type="button"
        size="sm"
        variant={!activeSlug ? 'default' : 'outline'}
        onClick={() => onChange(undefined)}
        className={cn('rounded-full')}
      >
        Tümü
      </Button>
      {categories.map((category) => (
        <Button
          key={category.id}
          type="button"
          size="sm"
          variant={activeSlug === category.slug ? 'default' : 'outline'}
          onClick={() => onChange(category.slug)}
          className="rounded-full"
        >
          {category.name}
        </Button>
      ))}
    </div>
  )
}
