import { FinalCta, JsonLd, PageHero, Proof, Stats } from '@/components/site'
import { EnquiryForm } from '@/components/client'
import { type CountryCode } from '@/lib/countries'
import { countryParams, sharedMeta } from '@/lib/meta'
import { CASE_STUDIES } from '@/lib/proof'
import { countryOr404 } from '@/lib/route'
import { breadcrumbLd, p } from '@/lib/seo'

export const generateStaticParams = countryParams
export const generateMetadata = sharedMeta('case-studies',
  () => 'Accounting Outsourcing Case Studies & Results | Stellarwiz',
  (n) => `How accounting firms cut processing costs by up to 40%, turned work around 60% faster and added capacity without hiring. Anonymous case studies for firms in ${n}.`)

export default async function CaseStudiesPage({ params }: { params: Promise<{ country: string }> }) {
  const c = await countryOr404(params)
  const cc = c.code as CountryCode
  const crumbs = [{ name: c.name, href: p(cc) }, { name: 'Case studies', href: p(cc, 'case-studies') }]
  return (
    <main>
      <PageHero country={cc} crumbs={crumbs} h1="Accounting outsourcing case studies"
        answer="Accounting firms that outsource to Stellarwiz have cut processing costs by 35–40%, turned peak-season work around 60% faster, delivered 98% of work on time and added capacity without recruiting. These are real engagements, shared without client names under GDPR." />
      <Stats />
      <section className="wrap" style={{ paddingTop: 48, paddingBottom: 48, display: 'grid', gap: 28 }}>
        {CASE_STUDIES.map((cs, i) => (
          <article key={cs.slug} id={cs.slug} className="card" style={{ scrollMarginTop: 24, display: 'grid', gap: 20 }}>
            <div className="row" style={{ gap: 12, alignItems: 'center' }}>
              <span className="tag">Case study {i + 1}</span>
              {cs.region && <span className="tag">{cs.region}</span>}
            </div>
            <h2 className="h2" style={{ marginBottom: 0 }}>{cs.title}</h2>
            <ul className="case-nums" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
              {cs.highlights.map((h) => <li key={h.label}><b>{h.value}</b><span>{h.label}</span></li>)}
            </ul>
            <p style={{ margin: 0, color: 'var(--body)', lineHeight: 1.7, fontSize: 17, maxWidth: 880 }}>{cs.summary}</p>
            {cs.quote && <blockquote style={{ margin: 0, fontFamily: 'var(--font-head)', fontSize: 22, fontWeight: 600 }}>“{cs.quote}” <span style={{ fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--muted)', fontWeight: 500 }}>Client feedback</span></blockquote>}
            <div className="table-wrap" style={{ background: '#fff' }}>
              <table className="stack">
                <caption className="sr-only">Engagement details: {cs.title}</caption>
                <tbody>{cs.facts.map(([k, v]) => <tr key={k}><th scope="row" style={{ background: '#fff', fontSize: 15, color: 'var(--ink)' }}>{k}</th><td style={{ fontWeight: 600 }}>{v}</td></tr>)}</tbody>
              </table>
            </div>
          </article>
        ))}
        <p className="reg-note">Results are from individual engagements as reported by Stellarwiz. Your results depend on your volumes, processes and engagement model.</p>
      </section>
      <Proof />
      <section className="tint">
        <div className="wrap section row" style={{ gap: 48 }}>
          <div style={{ flex: '1 1 320px' }}>
            <p className="eyebrow">Your firm next</p>
            <h2 className="h2">Want results like these?</h2>
            <p className="lead">Tell us your volumes and the work that’s piling up. Start with 10 free hours on real work.</p>
          </div>
          <div style={{ flex: '2 1 520px', background: '#fff', borderRadius: 24, padding: 32 }}><EnquiryForm country={cc} /></div>
        </div>
      </section>
      <FinalCta country={c} />
      <JsonLd data={breadcrumbLd(crumbs.map((x) => ({ name: x.name, path: x.href })))} />
    </main>
  )
}
