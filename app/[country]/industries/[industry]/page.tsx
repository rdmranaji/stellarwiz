import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { FinalCta, PageHero, Pod } from '@/components/site'
import { COUNTRY_CODES } from '@/lib/countries'
import { INDUSTRIES, PAGES } from '@/lib/pages'
import { countryOr404 } from '@/lib/route'
import { buildMetadata, p, sharedAlternates } from '@/lib/seo'

type Props = { params: Promise<{ country: string; industry: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return COUNTRY_CODES.flatMap((country) => INDUSTRIES.map((i) => ({ country, industry: i.slug })))
}

async function load(params: Props['params']) {
  const { industry } = await params
  const c = await countryOr404(params)
  const ind = INDUSTRIES.find((i) => i.slug === industry)
  if (!ind) notFound()
  return { c, ind }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { c, ind } = await load(params)
  return buildMetadata({
    title: `${ind.name} Accounting & Bookkeeping Outsourcing (${c.shortName})`,
    description: `Outsourced bookkeeping, tax and reporting for ${ind.name.toLowerCase()} clients in ${c.name}, prepared and reviewed by Stellarwiz.`,
    path: p(c.code, 'industries', ind.slug), languages: sharedAlternates(`industries/${ind.slug}`), country: c,
  })
}

export default async function IndustryPage({ params }: Props) {
  const { c, ind } = await load(params)
  const services = PAGES[c.code].filter((pg) => pg.kind === 'service')
  return (
    <main>
      <PageHero crumbs={[{ name: c.name, href: p(c.code) }, { name: 'Industries', href: p(c.code, 'industries') }, { name: ind.name, href: p(c.code, 'industries', ind.slug) }]}
        h1={`Accounting outsourcing for ${ind.name.toLowerCase()} clients in ${c.name}`}
        answer={`Stellarwiz prepares bookkeeping, tax and reporting for accounting firms and businesses in ${c.name} with ${ind.name.toLowerCase()} clients. Every file is prepared in your software and checked by a senior reviewer before it reaches you.`} />
      <section className="wrap" style={{ paddingTop: 48, paddingBottom: 48 }}>
        <p className="eyebrow">Sector know-how</p>
        <h2 className="h2">What we handle for {ind.name.toLowerCase()} businesses</h2>
        <p className="lead placeholder">[Add 3–4 sector specifics from Stellarwiz, e.g. inventory and job costing for manufacturing, WIP and CIS for construction.]</p>
        <p className="eyebrow" style={{ marginTop: 40 }}>Services in {c.name}</p>
        <ul style={{ paddingLeft: 18, lineHeight: 2 }}>{services.map((s) => <li key={s.slug}><a href={p(c.code, s.slug)}>{s.h1}</a></li>)}</ul>
      </section>
      <Pod />
      <FinalCta country={c} />
    </main>
  )
}
