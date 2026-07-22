import * as React from 'react'
import { useLocation } from 'react-router-dom'
import { setRobotsMeta } from '@/utils/seo'

const NOINDEX_CONTENT = 'noindex, nofollow'

/**
 * Panel pages lazy-load, so a page's own <Seo> effect can commit AFTER this
 * guard's (Suspense resolves later than the layout mount), overwriting the
 * robots tag back to indexable. A MutationObserver keeps re-asserting
 * noindex regardless of that ordering race.
 */
export function NoIndexGuard() {
  const { pathname } = useLocation()

  React.useEffect(() => {
    setRobotsMeta(true)

    const meta = document.head.querySelector('meta[name="robots"]')
    if (!meta) return

    const observer = new MutationObserver(() => {
      if (meta.getAttribute('content') !== NOINDEX_CONTENT) {
        meta.setAttribute('content', NOINDEX_CONTENT)
      }
    })
    observer.observe(meta, { attributes: true, attributeFilter: ['content'] })

    return () => observer.disconnect()
  }, [pathname])

  return null
}
