import { FaqList, FinalCta, PageHero, Security } from '@/components/site'
import { SECURITY_CONTROLS } from '@/lib/company'
import { countryParams, sharedMeta } from '@/lib/meta'
import { countryOr404 } from '@/lib/route'
import { p } from '@/lib/seo'

export const generateStaticParams = countryParams
export const generateMetadata = sharedMeta('data-security',
  () => 'Data Security & GDPR | ISO 27001 Certified | Stellarwiz',
  (n) => `How Stellarwiz protects client data for firms in ${n}: ISO 27001, GDPR, NDAs and controlled access to your systems.`)

export default async function DataSecurity({ params }: { params: Promise<{ country: string }> }) {
  const c = await countryOr404(params)
  return (
    <main>
      <PageHero country={c.code} crumbs={[{ name: c.name, href: p(c.code) }, { name: 'Data security & GDPR', href: p(c.code, 'data-security') }]} h1="How we protect your clients’ data"
        answer="Stellarwiz is ISO 27001 certified for information security and ISO 9001 for quality. We handle personal data under GDPR, sign an NDA before any work starts, and work inside your systems through access your IT team controls." />
      <section className="wrap" style={{ paddingTop: 48, paddingBottom: 48 }}>
        <p className="eyebrow">Our controls</p>
        <h2 className="h2">What protects your files, every day</h2>
        <ul className="ticks">{SECURITY_CONTROLS.map((x) => <li key={x}>{x}</li>)}</ul>
        <p className="lead" style={{ marginTop: 24 }}>We never publish the names of the firms we work for.</p>
      </section>
      <Security country={c} />
      <FaqList faqs={[{ q: 'Can we see your certificates?', a: 'Yes. Ask us and we’ll share our ISO 9001 and ISO 27001 certificates and walk you through our controls on a call.' }]} title="Security questions" contactHref={p(c.code, 'contact')} />
      <FinalCta country={c} />
    </main>
  )
}
