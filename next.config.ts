import type { NextConfig } from 'next'
import posts from './data/blog-posts.json'

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  // Old WordPress addresses keep their Google rankings: 301 to the new pages
  async redirects() {
    return [
      // One address for search engines: www.stellarwiz.com → stellarwiz.com
      { source: '/:path*', has: [{ type: 'host', value: 'www.stellarwiz.com' }], destination: 'https://stellarwiz.com/:path*', permanent: true },
      ...(posts as { slug: string }[]).map((x) => ({ source: `/${x.slug}`, destination: `/uk/blog/${x.slug}/`, permanent: true })),
      { source: '/blogs', destination: '/uk/blog/', permanent: true },
      // UK-only posts live in /uk/blog/; the same address in another country's folder moves there
      ...(posts as { slug: string; market: string }[]).filter((x) => x.market === 'uk').map((x) => ({
        source: `/:cc(us|ca|au|nz|eu|hk|ae)/blog/${x.slug}/`, destination: `/uk/blog/${x.slug}/`, permanent: true,
      })),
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
