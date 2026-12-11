import type { Metadata } from 'next'
import { PriceBuilder } from '@/components/client'
import {
  EngagementModels, TechExpertise, FaqList, FinalCta, Hero, HowItWorks, JsonLd, Markets, Pod, Problems, Proof, Security, ServiceCatalogue, Team, TrustMarquee, WhoWeServe, Stats, CaseStudies, RegionalServices, PricingNote,
} from '@/components/site'
import { COUNTRY_CODES, type CountryCode } from '@/lib/countries'
import { HUBS, mainFaqs, PAGES, RATES } from '@/lib/pages'
import { countryOr404 } from '@/lib/route'
import { buildMetadata, faqLd, p, serviceLd, sharedAlternates } from '@/lib/seo'

type Props = { params: Promise<{ country: string }> }

const ADJ: Record<CountryCode, string> = { uk: 'UK', us: 'US', ca: 'Canadian', au: 'Australian', nz: 'New Zealand', eu: 'European', hk: 'Hong Kong', ae: 'UAE' }

export function generateStaticParams() {
  return COUNTRY_CODES.map((country) => ({ country }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await countryOr404(params)
  const hub = HUBS[c.code]
  return buildMetadata({ title: hub.title, description: hub.description, path: p(c.code), languages: sharedAlternates(''), country: c })
}

export default async function CountryHub({ params }: Props) {
  const c = await countryOr404(params)
  const cc = c.code as CountryCode
  const services = PAGES[cc].filter((pg) => pg.kind === 'service')
  const guides = PAGES[cc].filter((pg) => pg.kind === 'guide')
  return (
    <main>
      <Hero country={c} />
      <TrustMarquee />
      <Stats />
      <section id="services" className="wrap" style={{ paddingTop: 56, paddingBottom: 80 }}>
        <p className="eyebrow">What we do in {c.name}</p>
        <h2 className="h2" style={{ maxWidth: 820, marginBottom: 32 }}>Outsourced accounting for {ADJ[cc]} firms, built around your local rules.</h2>
        <div className="markets">
          {services.map((s) => (
            <a key={s.slug} href={p(cc, s.slug)} className="market lift">
              <span style={{ fontSize: 21, fontWeight: 800, fontFamily: 'var(--font-head)' }}>{s.h1}</span>
              <span className="focus" style={{ lineHeight: 1.6 }}>{s.description}</span>
              <span className="more">Learn more →</span>
            </a>
          ))}
          <a href={p(cc, 'pricing')} className="market featured lift">
            <span style={{ fontSize: 21, fontWeight: 800, fontFamily: 'var(--font-head)' }}>Pricing in {c.currency}</span>
            <span className="focus" style={{ lineHeight: 1.6 }}>Full-time, part-time, hourly or a fixed price per job. Every option includes senior review.</span>
            <span className="more">See prices →</span>
          </a>
        </div>
        <p style={{ marginTop: 24, display: 'flex', flexWrap: 'wrap', gap: 12 }}><a href={p(cc, 'services')} className="btn btn-navy">See all services</a><a href={p(cc, 'hire')} className="btn" style={{ border: '1px solid var(--navy)', color: 'var(--navy)' }}>Hire offshore staff</a><a href={p(cc, 'offshoring-compliance')} className="btn" style={{ border: '1px solid var(--line)', color: 'var(--ink)' }}>Is offshoring compliant? Read the guide</a></p>
        {guides.length > 0 && (
          <p style={{ marginTop: 24, color: 'var(--body)' }}>Weighing it up? {guides.map((g) => <a key={g.slug} href={p(cc, g.slug)} style={{ fontWeight: 700 }}>{g.h1}</a>)}</p>
        )}
      </section>
      <RegionalServices country={c} />
      <ServiceCatalogue country={c} />
      <TechExpertise />
      <Problems />
      <Pod />
      <Team country={c} />
      <Security country={c} />
      <section className="wrap" style={{ paddingTop: 96, paddingBottom: 48 }}>
        <PriceBuilder country={cc} quoteHref={p(cc, 'contact') + '?trial=1'} />
        <PricingNote />
      </section>
      <EngagementModels country={c} />
      <WhoWeServe country={c} />
      <HowItWorks />
      <CaseStudies country={c} />
      <Proof />
      <FaqList faqs={mainFaqs(cc)} contactHref={p(cc, 'contact')} />
      <Markets current={c} />
      <FinalCta country={c} />
      <JsonLd data={[
        serviceLd({ name: `Outsourced accounting services, ${c.name}`, description: HUBS[cc].description, path: p(cc), country: c, lowPrice: RATES[cc][0].hourly }),
        faqLd(mainFaqs(cc)),
      ]} />
    </main>
  )
}
