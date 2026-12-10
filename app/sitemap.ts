import type { MetadataRoute } from 'next'
import { COUNTRIES, COUNTRY_CODES } from '@/lib/countries'
import { INDUSTRIES, PAGES } from '@/lib/pages'
import { postsFor } from '@/lib/blog'
import { ROLES, roleAlternates } from '@/lib/hire'
import { TEAM } from '@/lib/company'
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
    for (const m of TEAM) out.push({ url: abs(p(c.code, 'about', m.slug)), lastModified: now, priority: 0.5, alternates: { languages: sharedAlternates(`about/${m.slug}`) } })
    for (const r of ROLES) out.push({ url: abs(p(c.code, 'hire', r.slug(c.code))), lastModified: now, priority: 0.8, alternates: { languages: roleAlternates(r.key, abs) } })
    for (const ind of INDUSTRIES) {
      out.push({ url: abs(p(c.code, 'industries', ind.slug)), lastModified: now, priority: 0.5, alternates: { languages: sharedAlternates(`industries/${ind.slug}`) } })
    }
  }
  out.push({ url: abs('/uk/tax-deadlines/'), lastModified: now, priority: 0.7 }, { url: abs('/us/tax-deadlines/'), lastModified: now, priority: 0.7 }, { url: abs('/uk/mtd-income-tax-checker/'), lastModified: now, priority: 0.7 })
  for (const cc of COUNTRY_CODES) for (const post of postsFor(cc)) out.push({ url: abs(p(cc, 'blog', post.slug)), lastModified: new Date(post.modified), priority: 0.5 })
  out.push({ url: abs('/privacy/'), lastModified: now, priority: 0.2 }, { url: abs('/cookies/'), lastModified: now, priority: 0.2 })
  return out
}
