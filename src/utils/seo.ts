function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export function setRobotsMeta(noindex: boolean) {
  setMetaTag('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')
}

function setCanonicalLink(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

const JSON_LD_ID = 'seo-page-jsonld'

function setJsonLd(data: object | object[]) {
  let el = document.getElementById(JSON_LD_ID) as HTMLScriptElement | null
  if (!el) {
    el = document.createElement('script')
    el.id = JSON_LD_ID
    el.type = 'application/ld+json'
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(data)
}

function clearJsonLd() {
  document.getElementById(JSON_LD_ID)?.remove()
}

export type SeoOptions = {
  title: string
  description: string
  image?: string
  url?: string
  type?: 'website' | 'article'
  canonical?: string
  noindex?: boolean
  jsonLd?: object | object[]
}

export function applySeo({ title, description, image, url, type = 'website', canonical, noindex = false, jsonLd }: SeoOptions) {
  document.title = title
  setMetaTag('name', 'description', description)
  setRobotsMeta(noindex)

  setMetaTag('property', 'og:title', title)
  setMetaTag('property', 'og:description', description)
  setMetaTag('property', 'og:type', type)
  setMetaTag('property', 'og:site_name', 'FixMatematik')
  setMetaTag('property', 'og:locale', 'tr_TR')
  if (url) setMetaTag('property', 'og:url', url)
  if (image) setMetaTag('property', 'og:image', image)

  setMetaTag('name', 'twitter:card', image ? 'summary_large_image' : 'summary')
  setMetaTag('name', 'twitter:title', title)
  setMetaTag('name', 'twitter:description', description)
  if (image) setMetaTag('name', 'twitter:image', image)

  if (canonical) setCanonicalLink(canonical)
  if (jsonLd) {
    setJsonLd(jsonLd)
  } else {
    clearJsonLd()
  }
}
