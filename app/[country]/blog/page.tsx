import { BlogList } from '@/components/client'
import { FinalCta, PageHero } from '@/components/site'
import { type CountryCode } from '@/lib/countries'
import { fmtDate, POSTS, TOPICS } from '@/lib/blog'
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
  const cards = POSTS.map(({ slug, title, excerpt, image, date, topic, minutes }) => ({ slug, title, excerpt, image, topic, minutes, date: fmtDate(date), href: p(cc, 'blog', slug) }))
  return (
    <main>
      <PageHero country={cc} crumbs={[{ name: c.name, href: p(cc) }, { name: 'Blog', href: p(cc, 'blog') }]} h1="Insights for accounting firms"
        answer={`${POSTS.length} practical guides on outsourcing, bookkeeping, payroll, VAT, year-end accounts and tax deadlines, written by the Stellarwiz team.`} />
      <section className="wrap" style={{ paddingTop: 40, paddingBottom: 96 }}>
        <BlogList posts={cards} topics={TOPICS} />
      </section>
      <FinalCta country={c} />
    </main>
  )
}
