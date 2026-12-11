import { FaqList, FinalCta, JsonLd, PageHero } from '@/components/site'
import { type CountryCode } from '@/lib/countries'
import { countryParams, sharedMeta } from '@/lib/meta'
import { mainFaqs, PAGES } from '@/lib/pages'
import { countryOr404 } from '@/lib/route'
import { faqLd, p } from '@/lib/seo'

export const generateStaticParams = countryParams
export const generateMetadata = sharedMeta('faq',
  (n) => `Accounting Outsourcing FAQ (${n}) | Stellarwiz`,
  (n) => `Answers for firms in ${n}: services, data security, qualifications, quality control, pricing and onboarding.`)

export default async function Faq({ params }: { params: Promise<{ country: string }> }) {
  const c = await countryOr404(params)
  const cc = c.code as CountryCode
  const extra = PAGES[cc].filter((pg) => pg.kind !== 'guide').map((pg) => ({ q: pg.query.charAt(0).toUpperCase() + pg.query.slice(1) + '?', a: pg.answer }))
  const all = [...mainFaqs(cc), ...extra]
  return (
    <main>
      <PageHero country={c.code} crumbs={[{ name: c.name, href: p(cc) }, { name: 'FAQ', href: p(cc, 'faq') }]} h1={`Questions firms in ${c.name} ask us`}
        answer="The questions we hear most before firms start working with us, answered plainly. Can’t find yours? Ask us directly and a real person will reply." />
      <FaqList faqs={mainFaqs(cc)} title="Before you start" contactHref={p(cc, 'contact')} />
      <FaqList faqs={extra} title={`Services in ${c.name}`} />
      <FinalCta country={c} />
      <JsonLd data={faqLd(all)} />
    </main>
  )
}
