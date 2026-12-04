import { FinalCta, PageHero } from '@/components/site'
import { type CountryCode } from '@/lib/countries'
import { countryParams, sharedMeta } from '@/lib/meta'
import { PAGES } from '@/lib/pages'
import { countryOr404 } from '@/lib/route'
import { p } from '@/lib/seo'

export const generateStaticParams = countryParams
export const generateMetadata = sharedMeta('blog',
  (n) => `Accounting Outsourcing Insights (${n}) | Stellarwiz Blog`,
  (n) => `Guides and articles for accounting firms in ${n} on outsourcing, staffing, data security and busy season.`)

// Articles, knowledge pieces and videos will be published here per country.
// Each "learning" question from the keyword map becomes a post that links to the page that owns the keyword.
export default async function Blog({ params }: { params: Promise<{ country: string }> }) {
  const c = await countryOr404(params)
  const cc = c.code as CountryCode
  const guides = PAGES[cc].filter((pg) => pg.kind === 'guide')
  return (
    <main>
      <PageHero crumbs={[{ name: c.name, href: p(cc) }, { name: 'Blog', href: p(cc, 'blog') }]} h1={`Insights for firms in ${c.name}`}
        answer="Practical guides on outsourcing, staffing and running a busier, calmer practice. New articles and videos are on the way." />
      <section className="wrap" style={{ paddingTop: 48, paddingBottom: 96 }}>
        {guides.length > 0 ? (
          <div className="markets">
            {guides.map((g) => (
              <a key={g.slug} href={p(cc, g.slug)} className="market lift">
                <span className="eyebrow">Guide</span>
                <span style={{ fontSize: 21, fontWeight: 800, fontFamily: 'var(--font-head)' }}>{g.h1}</span>
                <span className="focus">{g.description}</span>
              </a>
            ))}
          </div>
        ) : (
          <p className="lead">The first articles for {c.name} are being written. <a href={p(cc, 'faq')}>Browse our FAQ</a> in the meantime.</p>
        )}
      </section>
      <FinalCta country={c} />
    </main>
  )
}
