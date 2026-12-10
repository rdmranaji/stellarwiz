import { EngagementModels, FinalCta, JsonLd, PageHero, RegionalServices, GrowthServices } from '@/components/site'
import { type CountryCode } from '@/lib/countries'
import { countryParams, sharedMeta } from '@/lib/meta'
import { PAGES } from '@/lib/pages'
import { countryOr404 } from '@/lib/route'
import { categories, WORK_DESC } from '@/lib/services'
import { WorkList } from '@/components/client'
import { ROLES } from '@/lib/hire'
import { breadcrumbLd, p } from '@/lib/seo'

export const generateStaticParams = countryParams
export const generateMetadata = sharedMeta('services',
  (n) => `Build Your Offshore Accounting Team (${n}) | Stellarwiz Services`,
  (n) => `Hire offshore bookkeepers, accountants, tax preparers and audit staff for your firm in ${n}. Accounting, tax, audit and specialised services.`)

export default async function Services({ params }: { params: Promise<{ country: string }> }) {
  const c = await countryOr404(params)
  const cc = c.code as CountryCode
  const cats = categories(cc)
  const pageFor = (key: string) => PAGES[cc].find((pg) => pg.key === key)
  const crumbs = [{ name: c.name, href: p(cc) }, { name: 'Services', href: p(cc, 'services') }]
  return (
    <main>
      <PageHero country={cc} crumbs={crumbs} h1="Build your offshore team"
        answer={`Hire qualified bookkeepers, accountants, tax preparers and audit staff for your firm in ${c.name}. Pick from four teams below, or mix roles across them. Every file is prepared, then checked by a senior reviewer.`}>
        <nav aria-label="Service categories" className="cat-jump">
          {cats.map((k) => <a key={k.no} href={`#cat-${k.no}`}><span>{k.no}</span>{k.title}</a>)}
        </nav>
      </PageHero>
      <section className="wrap" style={{ paddingTop: 48, paddingBottom: 48, display: 'flex', flexDirection: 'column', gap: 24 }}>
        {cats.map((k) => {
          const links = k.links.map(pageFor).filter(Boolean)
          return (
            <article key={k.no} id={`cat-${k.no}`} className="cat">
              <div className="cat-head">
                <span className="cat-no">{k.no}</span>
                <div><h2>{k.title}</h2><p>{k.intro}</p></div>
              </div>
              <div className="cat-body">
                <div>
                  <h3>Roles you can hire</h3>
                  <ul className="chips" style={{ listStyle: 'none', padding: 0, margin: 0 }}>{k.roles.map((r) => {
                    const m = ROLES.find((x) => r.toLowerCase().startsWith(x.title(cc).split(' ')[0]) || (x.key === 'tax' && /tax/i.test(r)) || (x.key === 'audit' && /audit/i.test(r)) || (x.key === 'va' && /virtual/i.test(r)))
                    return <li key={r}>{m ? <a className="chip" href={p(cc, 'hire', m.slug(cc))}>{r}</a> : <span className="chip">{r}</span>}</li>
                  })}</ul>
                </div>
                <div>
                  <h3>Work this team handles <small style={{ fontWeight: 500, color: 'var(--muted)', fontSize: 13 }}>(click for details)</small></h3>
                  <WorkList items={k.work} descriptions={WORK_DESC} team={k.title} />
                </div>
              </div>
              <div className="cat-foot">
                {links.map((l) => <a key={l!.slug} href={p(cc, l!.slug)}>{l!.h1} →</a>)}
                <a className="btn btn-navy" href={p(cc, 'contact') + '?trial=1'} style={{ marginLeft: 'auto' }}>Hire this team</a>
              </div>
            </article>
          )
        })}
      </section>
      <RegionalServices country={c} />
      <GrowthServices />
      <EngagementModels country={c} />
      <FinalCta country={c} />
      <JsonLd data={breadcrumbLd(crumbs.map((x) => ({ name: x.name, path: x.href })))} />
    </main>
  )
}
