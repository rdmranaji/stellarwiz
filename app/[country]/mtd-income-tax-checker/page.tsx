import type { Metadata } from 'next'
import { MtdChecker } from '@/components/client'
import { AuthorBox, FaqList, FinalCta, JsonLd, PageHero } from '@/components/site'
import { countryOr404 } from '@/lib/route'
import { breadcrumbLd, buildMetadata, faqLd, p } from '@/lib/seo'

export const dynamicParams = false
export const generateStaticParams = () => [{ country: 'uk' }]
export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const c = await countryOr404(params)
  return buildMetadata({ title: 'MTD for Income Tax Checker: When Do Your Clients Start?', description: 'Check when Making Tax Digital for Income Tax applies: over £50,000 from April 2026, £30,000 from April 2027 and £20,000 from April 2028.', path: p('uk', 'mtd-income-tax-checker'), country: c })
}

const FAQS = [
  { q: 'When does MTD for Income Tax start?', a: 'From 6 April 2026 for sole traders and landlords with qualifying income over £50,000 in 2024 to 2025, from 6 April 2027 for over £30,000 in 2025 to 2026, and from 6 April 2028 for over £20,000 in 2026 to 2027.' },
  { q: 'What counts as qualifying income?', a: 'Gross income from self-employment and property, before expenses. Employment income and dividends are not included.' },
  { q: 'When are the quarterly updates due?', a: 'Quarterly updates are due by 7 August, 7 November, 7 February and 7 May, with the final declaration by 31 January after the tax year.' },
  { q: 'Can Stellarwiz handle MTD quarterly updates for my clients?', a: 'Yes. We keep digital records in your MTD-compatible software and prepare each quarterly update for your review.' },
]

export default async function Mtd({ params }: { params: Promise<{ country: string }> }) {
  const c = await countryOr404(params)
  const crumbs = [{ name: c.name, href: p('uk') }, { name: 'MTD for Income Tax checker', href: p('uk', 'mtd-income-tax-checker') }]
  return (
    <main>
      <PageHero country="uk" crumbs={crumbs} h1="MTD for Income Tax checker"
        answer="Find out when Making Tax Digital for Income Tax applies to you or your clients. It starts from April 2026 for qualifying income over £50,000, April 2027 over £30,000 and April 2028 over £20,000." />
      <section className="wrap row" style={{ paddingTop: 48, paddingBottom: 48, gap: 40, alignItems: 'flex-start' }}>
        <div style={{ flex: '2 1 520px', background: '#fff', border: '1px solid var(--line)', borderRadius: 24, padding: 32 }}><MtdChecker /></div>
        <div className="card" style={{ flex: '1 1 280px' }}>
          <p className="eyebrow">For practices</p>
          <p style={{ lineHeight: 1.6, color: 'var(--body)' }}>Thousands of new quarterly updates are coming to UK practices. Add MTD-trained offshore staff before each wave.</p>
          <a className="btn btn-navy" href={p('uk', 'hire', 'offshore-bookkeeper')}>Hire an MTD bookkeeper</a>
        </div>
      </section>
      <FaqList faqs={FAQS} title="MTD for Income Tax: quick answers" />
      <section className="wrap" style={{ paddingBottom: 48 }}><AuthorBox country={c} /><p style={{ fontSize: 14, color: 'var(--muted)' }}>Source: <a href="https://www.gov.uk/guidance/check-if-youre-eligible-for-making-tax-digital-for-income-tax" rel="noopener">GOV.UK</a>.</p></section>
      <FinalCta country={c} />
      <JsonLd data={[faqLd(FAQS), breadcrumbLd(crumbs.map((x) => ({ name: x.name, path: x.href })))]} />
    </main>
  )
}
