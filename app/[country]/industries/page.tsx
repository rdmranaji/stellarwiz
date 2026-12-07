import { FinalCta, PageHero, WhoWeServe } from '@/components/site'
import { countryParams, sharedMeta } from '@/lib/meta'
import { INDUSTRIES } from '@/lib/pages'
import { countryOr404 } from '@/lib/route'
import { p } from '@/lib/seo'

export const generateStaticParams = countryParams
export const generateMetadata = sharedMeta('industries',
  (n) => `Industries We Serve (${n}) | Stellarwiz`,
  (n) => `Accounting support for clients in ${INDUSTRIES.length} industries across ${n}, from manufacturing and construction to IT & SaaS and healthcare.`)

export default async function Industries({ params }: { params: Promise<{ country: string }> }) {
  const c = await countryOr404(params)
  return (
    <main>
      <PageHero country={c.code} crumbs={[{ name: c.name, href: p(c.code) }, { name: 'Industries', href: p(c.code, 'industries') }]} h1="Industries we know"
        answer={`We support accounting firms and businesses in ${c.name} whose clients work across ${INDUSTRIES.length} industries, so the books, tax and reporting we prepare reflect how each sector really runs.`} />
      <WhoWeServe country={c} />
      <FinalCta country={c} />
    </main>
  )
}
