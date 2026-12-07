import { AuthorBox, FinalCta, JsonLd, PageHero } from '@/components/site'
import { type CountryCode } from '@/lib/countries'
import { countryParams, sharedMeta } from '@/lib/meta'
import { PARTNER_CHECKS } from '@/lib/resources'
import { countryOr404 } from '@/lib/route'
import { abs, breadcrumbLd, p } from '@/lib/seo'

export const generateStaticParams = countryParams
export const generateMetadata = sharedMeta('choose-an-outsourcing-partner',
  (n) => `How to Choose an Offshore Accounting Partner: 12 Checks (${n})`,
  (n) => `A 12-point checklist for accounting firms in ${n} choosing an offshore or outsourced accounting partner: security, review, pricing and more.`)

export default async function Checklist({ params }: { params: Promise<{ country: string }> }) {
  const c = await countryOr404(params)
  const cc = c.code as CountryCode
  const crumbs = [{ name: c.name, href: p(cc) }, { name: 'Choosing a partner', href: p(cc, 'choose-an-outsourcing-partner') }]
  return (
    <main>
      <PageHero country={cc} crumbs={crumbs} h1="How to choose an offshore accounting partner: 12 checks"
        answer="The right partner protects your clients’ data, checks every file before it reaches you, knows your local rules and works in your software. Use these 12 checks to compare any provider, including us." />
      <section className="wrap" style={{ paddingTop: 48, paddingBottom: 48 }}>
        <ol className="checks">{PARTNER_CHECKS.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ol>
        <p className="lead" style={{ marginTop: 28 }}>Stellarwiz meets all 12. The easiest way to check is to <a href={p(cc, 'contact') + '?trial=1'}>try us with 10 free hours</a> of real work.</p>
        <div style={{ marginTop: 28 }}><AuthorBox country={c} /></div>
      </section>
      <FinalCta country={c} />
      <JsonLd data={[
        { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to choose an offshore accounting partner', step: PARTNER_CHECKS.map(([t, d], i) => ({ '@type': 'HowToStep', position: i + 1, name: t, text: d })) },
        { '@context': 'https://schema.org', '@type': 'Article', headline: 'How to choose an offshore accounting partner: 12 checks', publisher: { '@id': abs('/#org') } },
        breadcrumbLd(crumbs.map((x) => ({ name: x.name, path: x.href }))),
      ]} />
    </main>
  )
}
