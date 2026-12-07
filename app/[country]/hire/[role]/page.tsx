import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { EnquiryForm } from '@/components/client'
import { FaqList, FinalCta, JsonLd, PageHero, Pod, Security } from '@/components/site'
import { getCountry, type CountryCode } from '@/lib/countries'
import { countryPhrase, getRoleBySlug, hireParams, roleAlternates, roleRate, ROLES } from '@/lib/hire'
import { countryOr404 } from '@/lib/route'
import { abs, breadcrumbLd, buildMetadata, faqLd, p, serviceLd } from '@/lib/seo'

type Props = { params: Promise<{ country: string; role: string }> }
export const dynamicParams = false
export const generateStaticParams = hireParams

async function load(params: Props['params']) {
  const { role } = await params
  const c = await countryOr404(params)
  const r = getRoleBySlug(c.code, role)
  if (!r) notFound()
  return { c, r }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { c, r } = await load(params)
  const rate = roleRate(c.code, r)
  return buildMetadata({
    title: `Hire an Offshore ${r.title(c.code).replace(/\b\w/g, (m) => m.toUpperCase())} (${c.shortName}) | Stellarwiz`,
    description: `Hire a qualified offshore ${r.title(c.code)} for your ${countryPhrase(c.code)} firm.${rate ? ` From ${getCountry(c.code)!.currencySymbol}${rate}/hr.` : ''} Works in your software, senior review on every file, 10 hours free.`,
    path: p(c.code, 'hire', r.slug(c.code)), languages: roleAlternates(r.key, abs), country: c,
  })
}

export default async function RolePage({ params }: Props) {
  const { c, r } = await load(params)
  const cc = c.code as CountryCode
  const title = r.title(cc)
  const rate = roleRate(cc, r)
  const sym = getCountry(cc)!.currencySymbol
  const crumbs = [{ name: c.name, href: p(cc) }, { name: 'Hire offshore staff', href: p(cc, 'hire') }, { name: `Offshore ${title}`, href: p(cc, 'hire', r.slug(cc)) }]
  const faqs = [
    { q: `How quickly can I hire an offshore ${title}?`, a: 'Usually within one to two weeks. You tell us what you need, interview shortlisted candidates if you want to, and start with 10 free hours of real work.' },
    { q: `How much does an offshore ${title} cost?`, a: rate ? `Hourly rates start at ${sym}${rate}. Part-time and full-time options are cheaper per hour. See our pricing page for the full table.` : `We quote in ${c.currency} after a few quick questions about your volume and needs. Use the quote checklist on our pricing page to get a quote code straight away.` },
    { q: 'Who checks the work?', a: 'Every file goes to a senior reviewer before it reaches you, and an engagement manager is your single point of contact.' },
    { q: 'Is my clients’ data safe?', a: 'We are ISO 27001 certified and GDPR compliant. Staff work through controlled access to your systems, USB drives and printers are disabled, and an NDA is signed before work starts.' },
  ]
  const others = ROLES.filter((x) => x.key !== r.key)
  return (
    <main>
      <PageHero country={cc} crumbs={crumbs} h1={`Hire an offshore ${title} for your ${countryPhrase(cc)} firm`} answer={r.intro + (rate ? ` From ${sym}${rate} an hour.` : '')}>
        <div className="hero-ctas">
          <a className="btn btn-cyan" href={p(cc, 'contact') + '?trial=1'}>Start with 10 free hours</a>
          <a className="btn btn-ghost" href={p(cc, 'pricing') + '#quote'}>Get a quote code</a>
        </div>
      </PageHero>
      <section className="wrap row" style={{ paddingTop: 48, paddingBottom: 48, gap: 32 }}>
        <div className="grow" style={{ flex: '2 1 480px' }}>
          <p className="eyebrow">What your {title} will do</p>
          <h2 className="h2">Work they take off your desk</h2>
          <ul className="ticks">{r.tasks(cc).map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
        <div className="card" style={{ flex: '1 1 300px' }}>
          <p className="eyebrow">Software they use</p>
          <ul className="chips" style={{ listStyle: 'none', padding: 0, margin: '14px 0 22px' }}>{r.skills(cc).map((s) => <li key={s} className="chip">{s}</li>)}</ul>
          <p className="eyebrow">How hiring works</p>
          <ol style={{ margin: '12px 0 0', paddingLeft: 20, lineHeight: 1.9, color: 'var(--body)' }}>
            <li>Tell us the role and volume</li><li>Meet your shortlisted {title}</li><li>10 free hours on real work</li><li>NDA, secure access, go live</li>
          </ol>
        </div>
      </section>
      <Pod />
      <Security country={c} />
      <FaqList faqs={faqs} title={`Hiring an offshore ${title}`} contactHref={p(cc, 'contact')} />
      <section className="tint">
        <div className="wrap section row" style={{ gap: 48 }}>
          <div style={{ flex: '1 1 320px' }}>
            <p className="eyebrow">Other roles</p>
            <ul style={{ paddingLeft: 18, lineHeight: 2.1 }}>{others.map((o) => <li key={o.key}><a href={p(cc, 'hire', o.slug(cc))}>Offshore {o.title(cc)}</a></li>)}</ul>
          </div>
          <div style={{ flex: '2 1 520px', background: '#fff', borderRadius: 24, padding: 32 }}><EnquiryForm country={cc} /></div>
        </div>
      </section>
      <FinalCta country={c} />
      <JsonLd data={[
        serviceLd({ name: `Offshore ${title}`, description: r.intro, path: p(cc, 'hire', r.slug(cc)), country: c, lowPrice: rate }),
        faqLd(faqs), breadcrumbLd(crumbs.map((x) => ({ name: x.name, path: x.href }))),
      ]} />
    </main>
  )
}
