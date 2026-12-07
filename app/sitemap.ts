import type { MetadataRoute } from 'next'
import { COUNTRIES } from '@/lib/countries'
import { INDUSTRIES, PAGES } from '@/lib/pages'
import { POSTS } from '@/lib/blog'
import { abs, keyAlternates, p, SHARED_SECTIONS, sharedAlternates } from '@/lib/seo'

// One sitemap with hreflang alternates for every country page.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const out: MetadataRoute.Sitemap = [
    { url: abs('/'), lastModified: now, priority: 1, alternates: { languages: sharedAlternates('') } },
  ]
  for (const c of COUNTRIES) {
    for (const s of SHARED_SECTIONS) {
      out.push({ url: abs(p(c.code, s)), lastModified: now, priority: s === '' ? 1 : 0.6, alternates: { languages: sharedAlternates(s) } })
    }
    for (const pg of PAGES[c.code]) {
      out.push({ url: abs(p(c.code, pg.slug)), lastModified: now, priority: pg.kind === 'guide' ? 0.6 : 0.9, alternates: { languages: keyAlternates(pg.key) } })
    }
    for (const ind of INDUSTRIES) {
      out.push({ url: abs(p(c.code, 'industries', ind.slug)), lastModified: now, priority: 0.5, alternates: { languages: sharedAlternates(`industries/${ind.slug}`) } })
    }
  }
  for (const post of POSTS) out.push({ url: abs(p('uk', 'blog', post.slug)), lastModified: new Date(post.modified), priority: 0.5 })
  out.push({ url: abs('/privacy/'), lastModified: now, priority: 0.2 }, { url: abs('/cookies/'), lastModified: now, priority: 0.2 })
  return out
}
