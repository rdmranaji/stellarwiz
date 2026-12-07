import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AuthorBox, FinalCta, JsonLd, PageHero } from '@/components/site'
import { DEADLINES } from '@/lib/resources'
import { countryOr404 } from '@/lib/route'
import { abs, breadcrumbLd, buildMetadata, p } from '@/lib/seo'

export const dynamicParams = false
export const generateStaticParams = () => [{ country: 'uk' }, { country: 'us' }]

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const c = await countryOr404(params)
  const d = DEADLINES[c.code]
  if (!d) notFound()
  return buildMetadata({ title: d.title, description: d.description, path: p(c.code, 'tax-deadlines'), languages: { 'en-GB': abs('/uk/tax-deadlines/'), 'en-US': abs('/us/tax-deadlines/') }, country: c })
}

export default async function Deadlines({ params }: { params: Promise<{ country: string }> }) {
  const c = await countryOr404(params)
  const d = DEADLINES[c.code]
  if (!d) notFound()
  const crumbs = [{ name: c.name, href: p(c.code) }, { name: 'Tax deadlines', href: p(c.code, 'tax-deadlines') }]
  return (
    <main>
      <PageHero country={c.code} crumbs={crumbs} h1={d.h1} answer={d.intro} />
      <section className="wrap" style={{ paddingTop: 48, paddingBottom: 48 }}>
        {d.groups.map((g) => (
          <div key={g.title} className="dl-group">
            <h2>{g.title}</h2>
            <ul className="dl">{g.items.map((i) => <li key={i.when + i.what}><span className="when">{i.when}</span><span>{i.what}</span></li>)}</ul>
          </div>
        ))}
        <p className="lead">Peak coming up? <a href={p(c.code, 'hire')}>Add offshore staff</a> a month before, and scale back after. {c.code === 'uk' && <>Check when <a href={p('uk', 'mtd-income-tax-checker')}>MTD for Income Tax</a> applies to your clients.</>}</p>
        <div style={{ marginTop: 28 }}><AuthorBox country={c} /></div>
      </section>
      <FinalCta country={c} />
      <JsonLd data={breadcrumbLd(crumbs.map((x) => ({ name: x.name, path: x.href })))} />
    </main>
  )
}
