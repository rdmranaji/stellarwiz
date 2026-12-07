import type { Metadata } from 'next'
import { AuthorBox, FinalCta, JsonLd, PageHero, Security } from '@/components/site'
import { type CountryCode } from '@/lib/countries'
import { countryParams } from '@/lib/meta'
import { GUIDES } from '@/lib/resources'
import { countryOr404 } from '@/lib/route'
import { abs, breadcrumbLd, buildMetadata, p, sharedAlternates } from '@/lib/seo'

export const generateStaticParams = countryParams
export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const c = await countryOr404(params)
  const g = GUIDES[c.code]
  return buildMetadata({ title: g.title, description: g.description, path: p(c.code, 'offshoring-compliance'), languages: sharedAlternates('offshoring-compliance'), country: c })
}

export default async function Compliance({ params }: { params: Promise<{ country: string }> }) {
  const c = await countryOr404(params)
  const cc = c.code as CountryCode
  const g = GUIDES[cc]
  const crumbs = [{ name: c.name, href: p(cc) }, { name: 'Offshoring compliance', href: p(cc, 'offshoring-compliance') }]
  return (
    <main>
      <PageHero country={cc} crumbs={crumbs} h1={g.h1} answer={g.answer} />
      <section className="wrap" style={{ paddingTop: 48, paddingBottom: 48 }}>
        <p className="eyebrow">The rules, and how we meet them</p>
        <h2 className="h2">What you need before work leaves your office</h2>
        <div className="rules">
          {g.rules.map((r) => (
            <article key={r.name} className="rule">
              <h3>{r.name}</h3>
              <p><span className="lbl">What it requires</span>{r.what}</p>
              <p className="ours"><span className="lbl">How Stellarwiz meets it</span>{r.how}</p>
            </article>
          ))}
        </div>
        <p style={{ marginTop: 18, fontSize: 14, color: 'var(--muted)' }}>Source: {g.source.map((s) => <a key={s.url} href={s.url} rel="noopener">{s.label}</a>)}. Rules change, so check the latest official guidance.</p>
        <div style={{ marginTop: 28 }}><AuthorBox country={c} /></div>
      </section>
      <Security country={c} />
      <FinalCta country={c} />
      <JsonLd data={[
        { '@context': 'https://schema.org', '@type': 'Article', headline: g.h1, description: g.description, author: { '@type': 'Organization', name: 'Stellarwiz' }, publisher: { '@id': abs('/#org') }, mainEntityOfPage: abs(p(cc, 'offshoring-compliance')) },
        breadcrumbLd(crumbs.map((x) => ({ name: x.name, path: x.href }))),
      ]} />
    </main>
  )
}
