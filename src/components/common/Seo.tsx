import * as React from 'react'
import { applySeo, type SeoOptions } from '@/utils/seo'

export function Seo(options: SeoOptions) {
  React.useEffect(() => {
    applySeo(options)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options.title, options.description, options.image, options.url, options.type, options.canonical, options.noindex, options.jsonLd])

  return null
}
