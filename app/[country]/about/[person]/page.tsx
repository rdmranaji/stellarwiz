import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { FinalCta, JsonLd, PageHero } from '@/components/site'
import { TEAM } from '@/lib/company'
import { COUNTRY_CODES } from '@/lib/countries'
import { countryOr404 } from '@/lib/route'
import { abs, breadcrumbLd, buildMetadata, p, sharedAlternates } from '@/lib/seo'

type Props = { params: Promise<{ country: string; person: string }> }
export const dynamicParams = false
export const generateStaticParams = () => COUNTRY_CODES.flatMap((country) => TEAM.map((m) => ({ country, person: m.slug })))

async function load(params: Props['params']) {
  const { person } = await params
  const c = await countryOr404(params)
  const m = TEAM.find((x) => x.slug === person)
  if (!m) notFound()
  return { c, m }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { c, m } = await load(params)
  return buildMetadata({ title: `${m.name}, ${m.role} | Stellarwiz`, description: m.summary, path: p(c.code, 'about', m.slug), languages: sharedAlternates(`about/${m.slug}`), country: c })
}

export default async function Profile({ params }: Props) {
  const { c, m } = await load(params)
  const crumbs = [{ name: c.name, href: p(c.code) }, { name: 'About', href: p(c.code, 'about') }, { name: m.name, href: p(c.code, 'about', m.slug) }]
  const others = TEAM.filter((x) => x.slug !== m.slug)
  return (
    <main>
      <PageHero country={c.code} crumbs={crumbs} h1={m.name} answer={`${m.role}, Stellarwiz. ${m.summary}`} />
      <section className="wrap profile" style={{ paddingTop: 48, paddingBottom: 72 }}>
        <div className="profile-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={m.photo} alt={`${m.name}, ${m.role}`} />
          {m.linkedin && <a className="btn btn-navy" href={m.linkedin} rel="noopener" target="_blank">Connect on LinkedIn</a>}
          <ul className="chips" style={{ listStyle: 'none', padding: 0, margin: 0 }}>{m.credentials.map((x) => <li key={x}><span className="chip" style={{ fontSize: 13, padding: '8px 12px' }}>{x}</span></li>)}</ul>
        </div>
        <div>
          <p className="eyebrow">Story</p>
          <div className="prose" style={{ marginTop: 12 }}>{m.story.map((s) => <p key={s.slice(0, 20)}>{s}</p>)}</div>
          <div className="row" style={{ gap: 32, marginTop: 24 }}>
            <div className="grow"><p className="eyebrow" style={{ marginBottom: 14 }}>Expertise</p><ul className="ticks" style={{ gridTemplateColumns: '1fr' }}>{m.expertise.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div className="grow"><p className="eyebrow" style={{ marginBottom: 14 }}>Milestones</p><ul className="milestones">{m.milestones.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </div>
          <p className="eyebrow" style={{ marginTop: 40 }}>Also leading Stellarwiz</p>
          <ul style={{ paddingLeft: 18, lineHeight: 2 }}>{others.map((o) => <li key={o.slug}><a href={p(c.code, 'about', o.slug)}>{o.name}, {o.role}</a></li>)}</ul>
        </div>
      </section>
      <FinalCta country={c} />
      <JsonLd data={[
        { '@context': 'https://schema.org', '@type': 'Person', name: m.name.replace(/^(CMA|CA) /, ''), honorificPrefix: m.name.split(' ')[0], jobTitle: m.role, image: abs(m.photo), url: abs(p(c.code, 'about', m.slug)), sameAs: m.linkedin ? [m.linkedin] : undefined, worksFor: { '@id': abs('/#org') }, knowsAbout: m.expertise, hasCredential: m.credentials },
        breadcrumbLd(crumbs.map((x) => ({ name: x.name, path: x.href }))),
      ]} />
    </main>
  )
}
