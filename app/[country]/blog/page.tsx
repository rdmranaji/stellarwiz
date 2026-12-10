import { BlogList } from '@/components/client'
import { FinalCta, PageHero } from '@/components/site'
import { type CountryCode } from '@/lib/countries'
import { fmtDate, localiseText, postsFor, TOPICS } from '@/lib/blog'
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
  const list = postsFor(cc)
  const loc = (t: string, market: string) => (market === 'all' ? localiseText(t, cc) : t)
  const cards = list.map(({ slug, title, excerpt, image, date, topic, minutes, market }) => ({ slug, title: loc(title, market), excerpt: loc(excerpt, market), image, topic, minutes, date: fmtDate(date), href: p(cc, 'blog', slug) }))
  const where = /^United/.test(c.name) ? `the ${c.name}` : c.name
  const vat = cc === 'uk' || cc === 'ae' || cc === 'eu' ? 'VAT' : 'tax'
  return (
    <main>
      <PageHero country={cc} crumbs={[{ name: c.name, href: p(cc) }, { name: 'Blog', href: p(cc, 'blog') }]} h1={`Insights for accounting firms in ${where}`}
        answer={`${list.length} practical guides for firms and businesses in ${where} on outsourcing, bookkeeping, payroll, ${vat}, year-end accounts and deadlines, written by the Stellarwiz team. New local posts on rules, tax and regulation are added regularly.`} />
      <section className="wrap" style={{ paddingTop: 40, paddingBottom: 96 }}>
        <BlogList posts={cards} topics={TOPICS.filter((t) => cards.some((x) => x.topic === t))} />
      </section>
      <FinalCta country={c} />
    </main>
  )
}
