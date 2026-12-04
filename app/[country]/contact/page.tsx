import { EnquiryForm } from '@/components/client'
import { PageHero } from '@/components/site'
import { EMAIL, INDIA_PHONE, phoneFor, telHref, waHref } from '@/lib/countries'
import { countryParams, sharedMeta } from '@/lib/meta'
import { countryOr404 } from '@/lib/route'
import { p } from '@/lib/seo'

export const generateStaticParams = countryParams
export const generateMetadata = sharedMeta('contact',
  (n) => `Contact Stellarwiz | Start a Free Trial (${n})`,
  (n) => `Talk to Stellarwiz about outsourced accounting in ${n}. Start a 10-day free trial, book a consultation or message us on WhatsApp.`)

export default async function Contact({ params }: { params: Promise<{ country: string }> }) {
  const c = await countryOr404(params)
  const phone = phoneFor(c)
  return (
    <main>
      <PageHero crumbs={[{ name: c.name, href: p(c.code) }, { name: 'Contact', href: p(c.code, 'contact') }]} h1="Start your 10-day free trial"
        answer="Tell us what’s piling up and how you work. Our business development team replies within one working day, Monday to Friday, and can set up a consultation call at a time that suits you." />
      <section className="wrap row" style={{ paddingTop: 48, paddingBottom: 96, gap: 48 }}>
        <div style={{ flex: '2 1 560px', background: '#fff', border: '1px solid var(--line)', borderRadius: 24, padding: 32 }}>
          <EnquiryForm country={c.code} />
        </div>
        <aside style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="card">
            <p className="eyebrow">Talk to us</p>
            <p style={{ margin: '12px 0 0', lineHeight: 1.9 }}>
              <a href={telHref(phone)}>{phone}</a><br />
              <a href={telHref(INDIA_PHONE)}>{INDIA_PHONE}</a> (India)<br />
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a><br />
              Monday to Friday
            </p>
          </div>
          <a className="btn" href={waHref(c.whatsapp)} style={{ background: '#25D366', color: '#0b1a3a' }}>Message us on WhatsApp</a>
          <div className="card">
            <p className="eyebrow">Book a consultation</p>
            <p className="placeholder" style={{ margin: '12px 0 0' }}>[Embed appointment booking here, e.g. Calendly or HubSpot Meetings]</p>
          </div>
        </aside>
      </section>
    </main>
  )
}
