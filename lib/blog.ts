import posts from '@/data/blog-posts.json'

// Posts imported from the old WordPress site (stellarwiz.com). They are UK-focused, so
// /uk/blog/<slug>/ is the canonical address; other country folders show the same posts
// (so links stay in the visitor's folder) with a canonical tag pointing to the UK copy.

type Raw = { slug: string; date: string; modified: string; title: string; excerpt: string; description: string; image: string | null; imageAlt: string; html: string }
export type Post = Raw & { topic: string; minutes: number; toc: { id: string; text: string }[] }

export const TOPICS = ['Outsourcing', 'Bookkeeping', 'VAT', 'Payroll', 'Year-end & tax', 'Software & AI'] as const

const RULES: [string, RegExp][] = [
  ['VAT', /\bvat\b|making tax digital|\bmtd\b/i],
  ['Payroll', /payroll/i],
  ['Year-end & tax', /year[- ]end|self[- ]assessment|corporat(e|ion) tax|tax return|tax deadline|tax planning|tax calendar/i],
  ['Software & AI', /xero|quickbooks|sage|software|\bai\b|automation|power bi/i],
  ['Bookkeeping', /bookkeep|management account|accounts receivable|accounts payable|cash flow|inventory/i],
]

const slugify = (t: string) => t.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60)

function enrich(r: Raw): Post {
  const topic = RULES.find(([, re]) => re.test(r.title))?.[0] ?? 'Outsourcing'
  const words = r.html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length
  const toc: Post['toc'] = []
  const used = new Set<string>()
  const html = r.html.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/g, (_m, attrs: string, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#8217;|&rsquo;/g, '’').replace(/&nbsp;/g, ' ').trim()
    let id = slugify(text) || 'section'
    while (used.has(id)) id += '-2'
    used.add(id)
    toc.push({ id, text })
    const clean = attrs.replace(/\sid="[^"]*"/, '')
    return `<h2 id="${id}"${clean}>${inner}</h2>`
  })
  return { ...r, html, topic, minutes: Math.max(2, Math.round(words / 230)), toc }
}

export const POSTS: Post[] = (posts as Raw[]).map(enrich)
export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug)
export const fmtDate = (d: string) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
