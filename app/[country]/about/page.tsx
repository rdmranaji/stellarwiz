import { EngagementModels, TechExpertise, FinalCta, PageHero, Pod, Security, ServiceCatalogue, Team, WhoWeServe, Stats, CaseStudies } from '@/components/site'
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
      <PageHero country={c.code} crumbs={[{ name: c.name, href: p(c.code) }, { name: 'About', href: p(c.code, 'about') }]} h1="Expertise and technology, working for your firm"
        answer="Stellarwiz is a UK-registered accounting outsourcing firm, with its delivery centre run by Stellarwiz Global Solutions Pvt. Ltd. in Ahmedabad since 2023. It is led by chartered and cost & management accountants, certified to ISO 9001 and ISO 27001, an ACCA Approved Employer (Gold), and a regular exhibitor at Accountex London." />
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
      <Stats />
      <Team country={c} />
      <section className="wrap" style={{ paddingBottom: 48 }}>
        <div className="row" style={{ gap: 20 }}>
          <div className="card grow"><p className="eyebrow">Registered</p><p style={{ margin: '10px 0 0', lineHeight: 1.7, color: 'var(--body)' }}>UK-registered company. Delivery centre: Stellarwiz Global Solutions Pvt. Ltd., Ahmedabad, India (est. 2023, Udyam UDYAM-GJ-01-0322381).</p></div>
          <div className="card grow"><p className="eyebrow">Certified</p><p style={{ margin: '10px 0 0', lineHeight: 1.7, color: 'var(--body)' }}>ISO 9001 quality management and ISO 27001 information security (BSI). ACCA Approved Employer, Trainee Development (Gold).</p></div>
          <div className="card grow"><p className="eyebrow">Seen at</p><p style={{ margin: '10px 0 0', lineHeight: 1.7, color: 'var(--body)' }}>A regular exhibitor at Accountex London (ExCeL), the UK’s largest accountancy show, where we meet UK practices every year.</p></div>
        </div>
      </section>
      <ServiceCatalogue country={c} />
      <TechExpertise />
      <EngagementModels country={c} />
      <Pod />
      <Security country={c} />
      <WhoWeServe country={c} />
      <CaseStudies country={c} />
      <FinalCta country={c} />
    </main>
  )
}
