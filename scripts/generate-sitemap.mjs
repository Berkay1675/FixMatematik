import { createClient } from '@supabase/supabase-js'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const rootDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const SITE_URL = 'https://fixmatematik.com'

function loadEnv() {
  const envPath = path.join(rootDir, '.env')
  const env = {}
  try {
    for (const line of readFileSync(envPath, 'utf-8').split('\n')) {
      const trimmed = line.trim()
      if (!trimmed || trimmed.startsWith('#')) continue
      const eq = trimmed.indexOf('=')
      if (eq === -1) continue
      env[trimmed.slice(0, eq).trim()] = trimmed.slice(eq + 1).trim()
    }
  } catch {
    // no .env file — fall back to already-exported process.env
  }
  return env
}

const env = { ...loadEnv(), ...process.env }
const supabaseUrl = env.VITE_SUPABASE_URL
const supabaseKey = env.VITE_SUPABASE_ANON_KEY

function urlEntry(loc, { lastmod, changefreq, priority }) {
  return [
    '  <url>',
    `    <loc>${SITE_URL}${loc}</loc>`,
    lastmod ? `    <lastmod>${lastmod}</lastmod>` : null,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    '  </url>',
  ]
    .filter(Boolean)
    .join('\n')
}

async function main() {
  const entries = [
    urlEntry('/', { changefreq: 'weekly', priority: '1.0' }),
    urlEntry('/paketler', { changefreq: 'weekly', priority: '0.9' }),
    urlEntry('/sss', { changefreq: 'monthly', priority: '0.6' }),
    urlEntry('/blog', { changefreq: 'daily', priority: '0.8' }),
    urlEntry('/iletisim', { changefreq: 'monthly', priority: '0.5' }),
    urlEntry('/gizlilik-politikasi', { changefreq: 'yearly', priority: '0.3' }),
    urlEntry('/kullanim-sartlari', { changefreq: 'yearly', priority: '0.3' }),
    urlEntry('/kvkk', { changefreq: 'yearly', priority: '0.3' }),
  ]

  if (supabaseUrl && supabaseKey) {
    const supabase = createClient(supabaseUrl, supabaseKey)

    const { data: packages } = await supabase.from('packages').select('slug, updated_at').eq('is_active', true)
    for (const pkg of packages ?? []) {
      entries.push(
        urlEntry(`/paketler/${pkg.slug}`, {
          lastmod: pkg.updated_at?.slice(0, 10),
          changefreq: 'weekly',
          priority: '0.8',
        }),
      )
    }

    const { data: posts } = await supabase.from('blog_posts').select('slug, published_at').not('published_at', 'is', null)
    for (const post of posts ?? []) {
      entries.push(
        urlEntry(`/blog/${post.slug}`, {
          lastmod: post.published_at?.slice(0, 10),
          changefreq: 'monthly',
          priority: '0.7',
        }),
      )
    }
  } else {
    console.warn('generate-sitemap: no Supabase credentials found, writing static routes only.')
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`

  writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), xml, 'utf-8')
  console.log(`generate-sitemap: wrote ${entries.length} URLs to public/sitemap.xml`)
}

main().catch((err) => {
  console.error('generate-sitemap failed:', err)
  process.exitCode = 1
})
