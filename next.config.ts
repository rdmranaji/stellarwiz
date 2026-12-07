import type { NextConfig } from 'next'
import posts from './data/blog-posts.json'

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  // Old WordPress addresses keep their Google rankings: 301 to the new pages
  async redirects() {
    return [
      ...(posts as { slug: string }[]).map((x) => ({ source: `/${x.slug}`, destination: `/uk/blog/${x.slug}/`, permanent: true })),
      { source: '/blogs', destination: '/uk/blog/', permanent: true },
      { source: '/frequently-asked-questions', destination: '/uk/faq/', permanent: true },
      { source: '/data-security-and-gdpr', destination: '/uk/data-security/', permanent: true },
      { source: '/about-us', destination: '/uk/about/', permanent: true },
      { source: '/outsource-to-us', destination: '/uk/services/', permanent: true },
      { source: '/services/:path*', destination: '/uk/services/', permanent: true },
      { source: '/privacy-policy', destination: '/privacy/', permanent: true },
    ]
  },
}

export default nextConfig
