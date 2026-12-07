import posts from '@/data/blog-posts.json'

// Posts imported from the old WordPress site (stellarwiz.com). They are UK-focused, so
// /uk/blog/<slug>/ is the canonical address; other country folders show the same posts
// (so links stay in the visitor's folder) with a canonical tag pointing to the UK copy.

export type Post = {
  slug: string; date: string; modified: string; title: string; excerpt: string; description: string
  image: string | null; imageAlt: string; html: string
}

export const POSTS = posts as Post[]
export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug)
export const fmtDate = (d: string) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
