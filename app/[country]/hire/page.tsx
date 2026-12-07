import { FinalCta, JsonLd, PageHero } from '@/components/site'
import { type CountryCode } from '@/lib/countries'
import { countryPhrase, ROLES, roleRate } from '@/lib/hire'
import { countryParams, sharedMeta } from '@/lib/meta'
import { countryOr404 } from '@/lib/route'
import { breadcrumbLd, p } from '@/lib/seo'
import { getCountry } from '@/lib/countries'

export const generateStaticParams = countryParams
export const generateMetadata = sharedMeta('hire',
  (n) => `Hire Offshore Accounting Staff (${n}) | Stellarwiz`,
  (n) => `Hire offshore bookkeepers, accountants, tax staff, payroll and audit associates for your firm in ${n}. Reviewed work, 10 hours free.`)

export default async function Hire({ params }: { params: Promise<{ country: string }> }) {
  const c = await countryOr404(params)
  const cc = c.code as CountryCode
  const sym = getCountry(cc)!.currencySymbol
  const crumbs = [{ name: c.name, href: p(cc) }, { name: 'Hire offshore staff', href: p(cc, 'hire') }]
  return (
    <main>
      <PageHero country={cc} crumbs={crumbs} h1={`Hire offshore accounting staff for your ${countryPhrase(cc)} firm`}
        answer="Pick the role you need. Every hire comes with a senior reviewer and an engagement manager, works in your software, and starts with 10 free hours of real work." />
      <section className="wrap" style={{ paddingTop: 48, paddingBottom: 80 }}>
        <div className="markets">
          {ROLES.map((r) => {
            const rate = roleRate(cc, r)
            return (
              <a key={r.key} href={p(cc, 'hire', r.slug(cc))} className="market lift">
                <span style={{ fontSize: 22, fontWeight: 800, fontFamily: 'var(--font-head)' }}>Hire an offshore {r.title(cc)}</span>
                <span className="focus" style={{ lineHeight: 1.6 }}>{r.intro}</span>
                <span className="tag" style={{ alignSelf: 'flex-start' }}>{rate ? `From ${sym}${rate}/hr` : 'Tailored quote'}</span>
                <span className="more">See the role →</span>
              </a>
            )
          })}
        </div>
      </section>
      <FinalCta country={c} />
      <JsonLd data={breadcrumbLd(crumbs.map((x) => ({ name: x.name, path: x.href })))} />
    </main>
  )
}
