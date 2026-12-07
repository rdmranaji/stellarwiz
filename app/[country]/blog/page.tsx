import { FinalCta, PageHero } from '@/components/site'
import { type CountryCode } from '@/lib/countries'
import { fmtDate, POSTS } from '@/lib/blog'
import { countryParams, sharedMeta } from '@/lib/meta'
import { countryOr404 } from '@/lib/route'
import { p } from '@/lib/seo'

export const generateStaticParams = countryParams
export const generateMetadata = sharedMeta('blog',
  (n) => `Accounting Outsourcing Insights (${n}) | Stellarwiz Blog`,
  (n) => `Guides for accounting firms and businesses in ${n}: outsourcing, bookkeeping, payroll, VAT, year-end and tax deadlines.`)

export default async function Blog({ params }: { params: Promise<{ country: string }> }) {
  const c = await countryOr404(params)
  const cc = c.code as CountryCode
  return (
    <main>
      <PageHero country={cc} crumbs={[{ name: c.name, href: p(cc) }, { name: 'Blog', href: p(cc, 'blog') }]} h1="Insights for accounting firms"
        answer={`${POSTS.length} practical guides on outsourcing, bookkeeping, payroll, VAT, year-end accounts and tax deadlines, written by the Stellarwiz team.`} />
      <section className="wrap" style={{ paddingTop: 48, paddingBottom: 96 }}>
        <div className="posts">
          {POSTS.map((post, i) => (
            <a key={post.slug} href={p(cc, 'blog', post.slug)} className={`post-card lift${i === 0 ? ' first' : ''}`}>
              {post.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={post.image} alt="" loading={i < 3 ? 'eager' : 'lazy'} />
              )}
              <span className="post-meta">{fmtDate(post.date)}</span>
              <span className="post-title">{post.title}</span>
              <span className="post-ex">{post.excerpt}</span>
            </a>
          ))}
        </div>
      </section>
      <FinalCta country={c} />
    </main>
  )
}
