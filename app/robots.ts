import type { MetadataRoute } from 'next'
import { abs } from '@/lib/seo'

// Search engines and AI assistants are welcome everywhere except the admin area.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin/', '/api/'] }],
    sitemap: abs('/sitemap.xml'),
  }
}
