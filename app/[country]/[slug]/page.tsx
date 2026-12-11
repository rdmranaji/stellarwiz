import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { EnquiryForm, QuoteBuilder } from '@/components/client'
import { FaqList, FinalCta, HowItWorks, JsonLd, PageHero, Pod, Security, PricingNote, RegulatoryNote, CaseStudies } from '@/components/site'
import { COUNTRIES, type CountryCode } from '@/lib/countries'
import { getPage, PAGES, RATES } from '@/lib/pages'
import { countryOr404 } from '@/lib/route'
import { breadcrumbLd, buildMetadata, faqLd, keyAlternates, p, serviceLd } from '@/lib/seo'

type Props = { params: Promise<{ country: string; slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return COUNTRIES.flatMap((c) => PAGES[c.code].map((pg) => ({ country: c.code, slug: pg.slug })))
}

async function load(params: Props['params']) {
  const { slug } = await params
  const c = await countryOr404(params)
  const page = getPage(c.code, slug)
  if (!page) notFound()
  return { c, page }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { c, page } = await load(params)
  return buildMetadata({ title: page.title, description: page.description, path: p(c.code, page.slug), languages: keyAlternates(page.key), country: c })
}

function PricingTable({ cc }: { cc: CountryCode }) {
  const c = COUNTRIES.find((x) => x.code === cc)!
  const fmt = (v: number | null, unit: string) => (v ? `${c.currencySymbol}${v.toLocaleString('en-US')}${unit}` : 'On request')
  return (
    <div className="table-wrap">
      <table className="stack price-table">
        <caption className="sr-only">Starting rates in {c.currency}</caption>
        <thead><tr><th scope="col">Role</th><th scope="col">Hourly</th><th scope="col">Part-time (about 80 hrs/month)</th><th scope="col">Full-time (about 160 hrs/month)</th></tr></thead>
        <tbody>
          {RATES[cc].map((r) => (
            <tr key={r.id}><th scope="row" style={{ background: '#fff', fontSize: 15, color: 'var(--ink)' }}>{r.name}</th><td data-label="Hourly">{fmt(r.hourly, '/hr')}</td><td data-label="Part-time (about 80 hrs/month)">{fmt(r.partTime, '/mo')}</td><td data-label="Full-time (about 160 hrs/month)">{fmt(r.fullTime, '/mo')}</td></tr>
          ))}
          <tr><th scope="row" style={{ background: '#fff', fontSize: 15, color: 'var(--ink)' }}>Fixed price per job</th><td colSpan={3} data-label=""><em>Quoted after we review the scope</em></td></tr>
        </tbody>
      </table>
    </div>
  )
}

export default async function CountryPage({ params }: Props) {
  const { c, page } = await load(params)
  const cc = c.code as CountryCode
  const related = PAGES[cc].filter((x) => x.slug !== page.slug && x.kind === 'service').slice(0, 4)
  const crumbs = [
    { name: c.name, href: p(cc) },
    ...(page.kind === 'service' ? [{ name: 'Services', href: p(cc) + '#services' }] : []),
    { name: page.kind === 'pricing' ? 'Pricing' : page.h1, href: p(cc, page.slug) },
  ]
  const faqs = page.faqs ?? []
  return (
    <main>
      <PageHero country={c.code} crumbs={crumbs} h1={page.h1} answer={page.answer}>
        <div className="hero-ctas">
          <a className="btn btn-cyan" href={p(cc, 'contact') + '?trial=1'}>Start your 10-hour free trial</a>
          {page.kind !== 'pricing' && <a className="btn btn-ghost" href={p(cc, 'pricing')}>See {c.currency} pricing</a>}
        </div>
      </PageHero>

      {page.kind === 'pricing' && (
        <section className="wrap" style={{ paddingTop: 48, paddingBottom: 48 }}>
          <p className="eyebrow">Starting rates</p>
          <h2 className="h2">Four ways to work with us</h2>
          <PricingTable cc={cc} />
          <p style={{ marginTop: 18 }}><a className="btn btn-navy" href="#quote">Get a tailored quote</a></p>
          <p style={{ color: 'var(--muted)', fontSize: 14, marginTop: 14 }}>Every option includes senior review, an engagement manager, ISO 27001 secured access and a 10-hour free trial.</p>
          <PricingNote />
        </section>
      )}

      {page.kind === 'pricing' && (
        <section id="quote" className="tint" style={{ scrollMarginTop: 20 }}>
          <div className="wrap section row" style={{ gap: 48, alignItems: 'flex-start' }}>
            <div style={{ flex: '1 1 300px' }}>
              <p className="eyebrow">Get your quote</p>
              <h2 className="h2">Answer 8 quick questions. Get a quote code.</h2>
              <p className="lead">Tell us your volume, size and what you need. You’ll get a quote code straight away, and our team emails your tailored {c.currency} quote within one working day.</p>
            </div>
            <div style={{ flex: '2 1 560px', background: '#fff', borderRadius: 24, padding: 32 }}><QuoteBuilder country={cc} /></div>
          </div>
        </section>
      )}

      {page.includes && (
        <section className="wrap" style={{ paddingTop: 48, paddingBottom: 48 }}>
          <p className="eyebrow">{page.kind === 'guide' ? 'What to check' : 'What’s included'}</p>
          <h2 className="h2">{page.kind === 'guide' ? 'Four things to ask any provider' : 'Work we take off your desk'}</h2>
          <ul className="ticks">{page.includes.map((i) => <li key={i}>{i}</li>)}</ul>
          {page.kind === 'service' && <RegulatoryNote />}
        </section>
      )}

      <Pod />
      {page.kind !== 'guide' && <CaseStudies country={c} limit={3} heading="How firms use Stellarwiz" />}
      <Security country={c} />
      {page.kind !== 'pricing' && <HowItWorks />}
      {faqs.length > 0 && <FaqList faqs={faqs} title="Questions about this service" contactHref={p(cc, 'contact')} />}

      <section className="tint">
        <div className="wrap section row" style={{ gap: 48 }}>
          <div style={{ flex: '1 1 320px' }}>
            <p className="eyebrow">Get started</p>
            <h2 className="h2">Tell us what’s piling up</h2>
            <p className="lead">Our business development team replies within one working day. Prefer to talk? <a href={p(cc, 'contact') + '#book'}>Book a consultation</a>.</p>
            {related.length > 0 && (
              <>
                <p className="eyebrow" style={{ marginTop: 36 }}>Related services</p>
                <ul style={{ paddingLeft: 18, lineHeight: 2 }}>{related.map((r) => <li key={r.slug}><a href={p(cc, r.slug)}>{r.h1}</a></li>)}</ul>
              </>
            )}
          </div>
          <div style={{ flex: '2 1 520px', background: '#fff', borderRadius: 24, padding: 32 }}>
            <EnquiryForm country={cc} />
          </div>
        </div>
      </section>
      <FinalCta country={c} />
      <JsonLd data={[
        serviceLd({ name: page.h1, description: page.description, path: p(cc, page.slug), country: c, lowPrice: page.kind === 'pricing' || page.key === 'bookkeeping' ? RATES[cc][0].hourly : null }),
        breadcrumbLd(crumbs.map((x) => ({ name: x.name, path: x.href.replace(/#.*$/, '') }))),
        ...(faqs.length ? [faqLd(faqs)] : []),
      ]} />
    </main>
  )
}

