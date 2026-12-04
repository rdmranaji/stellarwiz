import { FinalCta, PageHero, Pod, Security, WhoWeServe } from '@/components/site'
import { countryParams, sharedMeta } from '@/lib/meta'
import { countryOr404 } from '@/lib/route'
import { p } from '@/lib/seo'

export const generateStaticParams = countryParams
export const generateMetadata = sharedMeta('about',
  (n) => `About Stellarwiz | Accounting Outsourcing Partner (${n})`,
  (n) => `Stellarwiz Global Solutions: finance and accounting outsourcing since 2023 for firms in ${n} and worldwide. ISO 9001 and ISO 27001 certified.`)

export default async function About({ params }: { params: Promise<{ country: string }> }) {
  const c = await countryOr404(params)
  return (
    <main>
      <PageHero crumbs={[{ name: c.name, href: p(c.code) }, { name: 'About', href: p(c.code, 'about') }]} h1="Expertise and technology, working for your firm"
        answer="Stellarwiz Global Solutions Pvt. Ltd. has supported accounting firms and businesses with finance and accounting outsourcing since 2023. We are ISO 9001 and ISO 27001 certified, an ACCA Approved Employer (Gold), and we exhibited at Accountex London in 2024 and 2025." />
      <section className="wrap row" style={{ paddingTop: 48, paddingBottom: 80, gap: 24 }}>
        <div className="card grow">
          <p className="eyebrow">Our vision</p>
          <p style={{ margin: '12px 0 0', lineHeight: 1.7, color: 'var(--body)' }}>To lead in financial excellence by redefining the accounting field through the synergy of expertise and technology, and by providing customised accounting solutions that empower businesses to thrive. We want our clients to get exceptional financial insight, efficiency and peace of mind, so they can concentrate on growth and innovation.</p>
        </div>
        <div className="card grow">
          <p className="eyebrow">Our mission</p>
          <p style={{ margin: '12px 0 0', lineHeight: 1.7, color: 'var(--body)' }}>To support businesses globally with expert financial guidance and services, optimising efficiency, compliance and strategic decision-making for their success.</p>
        </div>
      </section>
      <section className="wrap" style={{ paddingBottom: 80 }}>
        <p className="eyebrow">The team</p>
        <h2 className="h2">The people behind your files</h2>
        <p className="lead placeholder">[Team photos and short bios: Malhar Dalwadi (Director) and team. Photos are in the client’s Google Drive folder.]</p>
      </section>
      <Pod />
      <Security country={c} />
      <WhoWeServe country={c} />
      <FinalCta country={c} />
    </main>
  )
}
