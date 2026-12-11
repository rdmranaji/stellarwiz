import Link from 'next/link'
import {
  COUNTRIES, EMAIL, FLAG, INDIA_PHONE, UK_PHONE, UK_WHATSAPP, phoneFor, telHref, waHref, type Country,
} from '@/lib/countries'
import { CLIENT_TYPES, INDUSTRIES, PAGES, startPrice, type Faq } from '@/lib/pages'
import { p } from '@/lib/seo'
import { ENGAGEMENT_MODELS, localise, SOFTWARE_GROUPS, TEAM } from '@/lib/company'
import { CookieSettingsLink } from '@/components/analytics'
import { CountryPicker, HeroMap, MobileMenu, LocalClock, RotatingWord, WorkList } from './client'
import { categories, WORK_DESC } from '@/lib/services'
import { CASE_STUDIES, GOOGLE_RATING, PRICING_DISCLAIMER, REVIEWS, STATS } from '@/lib/proof'
import { GROWTH, REGIONS, REGULATORY_NOTE } from '@/lib/regions'
import type { CountryCode } from '@/lib/countries'

const LI_PATH = 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.06c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.77 2.5 4.77 5.76V21h-4v-5.2c0-1.24-.02-2.84-1.83-2.84-1.83 0-2.11 1.36-2.11 2.75V21h-4z'
const WA_PATH = 'M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.78.97-.15.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.28z'
const STAR = 'M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z'

export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}

export function Stars() {
  const pts = [[6, 22], [14, 68], [38, 12], [47, 84], [92, 18], [96, 76], [58, 40]]
  return (
    <svg aria-hidden="true" className="stars" width="100%" height="100%" preserveAspectRatio="none">
      {pts.map(([x, y], i) => <circle key={i} className="swt" cx={`${x}%`} cy={`${y}%`} r={i % 2 ? 1.2 : 1.6} fill="#fff" style={{ animationDelay: `${(i * 0.7) % 2.5}s` }} />)}
    </svg>
  )
}

const FIRM_ADJ: Record<string, string> = { uk: 'UK', us: 'US', ca: 'Canadian', au: 'Australian', nz: 'New Zealand', eu: 'European', hk: 'Hong Kong', ae: 'UAE' }

function Logo({ href }: { href: string }) {
  return (
    <Link href={href} className="logo" aria-label="Stellarwiz home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/stellarwiz-logo-tagline-white.png" alt="Stellarwiz — Global connections, Excellent solutions!" width={180} height={65} style={{ height: 62, width: 'auto', display: 'block', objectFit: 'contain' }} />
    </Link>
  )
}

/** Top bar + navigation. Inside a country, every link stays in that country's folder. */
export function Header({ country }: { country?: Country }) {
  const cc = country?.code
  const links = cc
    ? [
        ['Services', p(cc, 'services')], ['Pricing', p(cc, 'pricing')], ['Industries', p(cc, 'industries')],
        ['About', p(cc, 'about')], ['Blog', p(cc, 'blog')], ['Contact', p(cc, 'contact')],
      ]
    : [['Markets', '#markets'], ['Security', '#security'], ['Industries', '#industries'], ['How it works', '#how-it-works'], ['FAQ', '#faq']]
  const phone = country ? phoneFor(country) : UK_PHONE
  const trial = cc ? p(cc, 'contact') + '?trial=1' : '#markets'
  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span className="tb-certs">ISO 9001 &amp; ISO 27001 certified · GDPR compliant · ACCA Approved Employer (Gold)</span>
          <span className="links">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href={waHref(country?.whatsapp ?? UK_WHATSAPP)} target="_blank" rel="noopener noreferrer" className="wa-link" aria-label="Chat with us on WhatsApp">
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d={WA_PATH} /></svg>WhatsApp
            </a>
          </span>
        </div>
      </div>
      <header className="navyband" style={{ overflow: 'visible' }}>
        <nav aria-label="Main" className="wrap nav">
          <Logo href={cc ? p(cc) : '/'} />
          <div className="menu">{links.map(([l, h]) => <a key={l} href={h}>{l}</a>)}</div>
          <div className="nav-cta">
            <CountryPicker current={cc} />
            <a className="btn btn-cyan nav-trial" href={trial} style={{ fontSize: 15, padding: '13px 22px' }}>Try 10 hours free</a>
            <MobileMenu links={links} trial={trial} />
          </div>
        </nav>
      </header>
    </>
  )
}

export function Hero({ country }: { country?: Country }) {
  const cc = country?.code
  const fromPrice = country ? <span><b>From {startPrice(country.code, country.currencySymbol)}</b> an hour</span> : <span><b>10 hours</b> free trial</span>
  return (
    <section className="navyband" aria-label="Introduction" style={{ marginTop: -1 }}>
      <Stars />
      <div className="wrap hero">
        <div className="swr" style={{ flex: '1 1 520px', minWidth: 0 }}>
          <p className="pill"><span className="dot" />{country ? `Outsourced accounting for ${FIRM_ADJ[country.code]} firms` : 'Finance & accounting outsourcing partner since 2023'}</p>
          <h1>More hands for <RotatingWord />.<br />Without another hire.</h1>
          <p className="hero-sub">Accounting firms, CPA and CA practices, and growing businesses use our qualified accountants to work in their software, follow their checklists and send back work that’s already been reviewed. You stay in charge. We just take the pile off your desk.</p>
          <div className="hero-ctas">
            <a className="btn btn-cyan" href={cc ? p(cc, 'contact') + '?trial=1' : '#markets'}>Start your 10-hour free trial</a>
            <a className="btn btn-ghost" href={cc ? p(cc, 'pricing') : '#markets'}>See what it costs</a>
          </div>
          <div className="hero-facts">
            {fromPrice}
            <span><b>Up to 50%</b> lower operating costs</span>
            <span><b>ISO 27001</b> data security</span>
            <span><b>GDPR</b> compliant</span>
            <span><b>QuickBooks, Xero, Sage, Zoho</b></span>
          </div>
        </div>
        <div style={{ flex: '1 1 480px', minWidth: 0, position: 'relative' }}>
          <HeroMap />
        </div>
      </div>
      <Wave />
    </section>
  )
}

export function Wave({ fill = '#fff' }: { fill?: string }) {
  return (
    <svg aria-hidden="true" className="wave" viewBox="0 0 1440 90" preserveAspectRatio="none">
      <path d="M0,90 L0,40 C320,95 620,0 960,30 C1180,50 1320,70 1440,40 L1440,90 Z" fill={fill} />
    </svg>
  )
}

const TRUST_ITEMS = ['ISO 9001 Quality', 'ISO 27001 Information Security', 'GDPR compliant', 'ACCA Approved Employer · Gold', 'Accountex London exhibitor', 'Led by CA & CMA directors', ...SOFTWARE_GROUPS.flatMap((g) => g.items).filter((x) => x !== 'Excel')]

export function TrustMarquee() {
  const row = TRUST_ITEMS.flatMap((t, i) => [<span key={t}>{t}</span>, <span key={i + 's'} aria-hidden="true">★</span>])
  return (
    <section aria-label="Certifications and software" className="marquee">
      <div className="marquee-track">{row}<span aria-hidden="true" style={{ display: 'contents' }}>{row}</span></div>
    </section>
  )
}

export function Problems() {
  const items = [
    ['“It’s February and I’m still interviewing for a senior.”', 'Good accountants are hard to find and slow to hire. Ours are ready in days, not months.'],
    ['“My best people spend Fridays doing bank recs.”', 'Hand the routine work to us and give your team their time back for clients and advisory.'],
    ['“We turned away two new clients last month.”', 'Say yes to growth. Add capacity when you need it and scale back when you don’t.'],
  ]
  return (
    <section className="wrap" style={{ paddingTop: 56, paddingBottom: 80 }}>
      <p className="eyebrow">Sound familiar?</p>
      <h2 className="h2" style={{ maxWidth: 760, marginBottom: 36 }}>Busy season isn’t the problem. Being short-staffed during it is.</h2>
      <div className="row">
        {items.map(([q, a]) => (
          <div key={q} className="card lift grow">
            <p style={{ margin: 0, fontFamily: 'var(--font-head)', fontSize: 21, fontWeight: 700, lineHeight: 1.4 }}>{q}</p>
            <p style={{ margin: '14px 0 0', color: 'var(--muted)', lineHeight: 1.6 }}>{a}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Pod() {
  const steps = [
    ['1', 'Preparer', 'Does the work in your software, to your checklist', 'var(--navy)'],
    ['2', 'Senior reviewer', 'Checks it, fixes it, signs it off', 'var(--teal)'],
    ['3', 'Engagement manager', 'One person to talk to. Weekly updates.', 'var(--night)'],
  ]
  return (
    <section className="tint">
      <div className="wrap section row" style={{ gap: 56, alignItems: 'center' }}>
        <div style={{ flex: '1 1 440px', minWidth: 0 }}>
          <p className="eyebrow">The Stellarwiz pod</p>
          <h2 className="h2">Every file gets checked twice before it reaches you.</h2>
          <p className="lead">You don’t just get one person. You get a small team around your work: someone who prepares it, a senior who reviews it, and a manager you can call when something’s unclear. Depending on the engagement, every file goes through a two-tier or three-tier review. That’s how we keep quality steady when volumes spike, and why we hold ISO 9001 certification.</p>
        </div>
        <ol className="pod" style={{ flex: '1 1 440px', minWidth: 0 }}>
          {steps.map(([n, t, d, bg], i) => (
            <li key={n} style={{ display: 'contents' }}>
              {i > 0 && <span aria-hidden="true" className="link" style={{ display: 'block', height: 28, marginLeft: 47, borderLeft: '2px dashed #9fd9e3' }} />}
              <div className="step lift" style={{ background: '#fff', borderRadius: 18, padding: '22px 24px', display: 'flex', gap: 18, alignItems: 'center', boxShadow: '0 8px 24px rgba(28,66,129,.07)' }}>
                <span className="num" style={{ background: bg }}>{n}</span>
                <div><b style={{ fontSize: 18 }}>{t}</b><div style={{ color: 'var(--muted)', fontSize: 15, marginTop: 2 }}>{d}</div></div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Security({ country }: { country?: Country }) {
  return (
    <section id="security" className="dark" aria-label="Certifications and data security">
      <div className="wrap section row" style={{ gap: 48, alignItems: 'center' }}>
        <div style={{ flex: '1 1 420px', minWidth: 0 }}>
          <p className="eyebrow">Why firms trust us with their ledgers</p>
          <h2 className="h2">Your clients’ data stays locked down. Audited, not just promised.</h2>
          <p className="lead">We run on certified processes for quality and information security, and Stellarwiz is a GDPR-compliant company: a data processing agreement with every client, access only on a need-to-know basis, GDPR-compliant file transfers and agreed retention and deletion. That’s also why you won’t find client logos on this site: we don’t name the firms we work for.</p>
          {country && <a href={p(country.code, 'data-security')} style={{ display: 'inline-block', marginTop: 24, fontWeight: 700, color: 'var(--cyan-soft)', textDecoration: 'none' }}>Read our data security &amp; GDPR approach →</a>}
        </div>
        <div className="trust-grid" style={{ flex: '1 1 520px', minWidth: 0 }}>
          <div className="trust"><b>ISO 27001</b><span>Certified information security management</span></div>
          <div className="trust"><b>ISO 9001</b><span>Certified quality management, so every file follows the same process</span></div>
          <div className="trust"><b>GDPR</b><span>GDPR compliant: data processing agreements and need-to-know access</span></div>
          <div className="trust"><b>NDA</b><span>Signed before any work starts, for every team member on your files</span></div>
          <div className="trust"><b>ACCA Gold</b><span>Approved Employer, Trainee Development</span></div>
          <div className="trust"><b>Accountex</b><span>Regular exhibitor at Accountex London, ExCeL. Meet us at the next show.</span></div>
        </div>
      </div>
    </section>
  )
}

/** Country cards, UK first. On the global home these route to each country hub. */
export function Markets({ current }: { current?: Country }) {
  return (
    <section id="markets" className="wrap" style={{ paddingTop: 96, paddingBottom: 48 }}>
      <div className="row" style={{ gap: 16, alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 32 }}>
        <div><p className="eyebrow">Where we work</p><h2 className="h2" style={{ marginBottom: 0 }}>Eight markets. Local rules. One team.</h2></div>
        <p style={{ margin: 0, color: 'var(--body)', maxWidth: 420, lineHeight: 1.6 }}>We open the page for your country automatically, with local services, deadlines and pricing in your currency.</p>
      </div>
      <div className="markets">
        {COUNTRIES.map((c, i) => {
          const main = PAGES[c.code][0]
          return (
            <a key={c.code} href={p(c.code)} className={`market lift${(current ? c.code === current.code : i === 0) ? ' featured' : ''}`}>
              <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="code">{c.code.toUpperCase()}</span>
                <span className="tag">{`From ${startPrice(c.code, c.currencySymbol)}/hr`}</span>
              </span>
              <span style={{ fontSize: 20, fontWeight: 700 }}>{c.name}</span>
              <span className="focus">{c.focus}</span>
              <span className="sr-only">{main.h1}</span>
              <img className="mflag" src={`/flags/${FLAG[c.code]}.svg`} alt="" aria-hidden="true" width={64} height={48} loading="lazy" />
            </a>
          )
        })}
      </div>
    </section>
  )
}

export function WhoWeServe({ country }: { country?: Country }) {
  return (
    <section id="industries" className="tint" aria-label="Who we serve and industries">
      <div className="wrap section row" style={{ gap: 56 }}>
        <div style={{ flex: '1 1 340px', minWidth: 0 }}>
          <p className="eyebrow">Who we work with</p>
          <h2 className="h2" style={{ fontSize: 38 }}>Built for firms. Ready for businesses too.</h2>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
            {CLIENT_TYPES.map((t) => <li key={t} style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 16, fontWeight: 600 }}><span aria-hidden="true" style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--teal)', flex: 'none' }} />{t}</li>)}
          </ul>
        </div>
        <div style={{ flex: '2 1 560px', minWidth: 0 }}>
          <p className="eyebrow">Industries we know</p>
          <h2 className="h2" style={{ fontSize: 38 }}>Your clients’ sector, already familiar to us.</h2>
          <div className="chips">
            {INDUSTRIES.map((ind) => country
              ? <a key={ind.slug} className="chip" href={p(country.code, 'industries', ind.slug)}>{ind.name}</a>
              : <span key={ind.slug} className="chip">{ind.name}</span>)}
          </div>
        </div>
      </div>
    </section>
  )
}

export function HowItWorks() {
  const steps = [
    ['Quick call', 'Tell us what’s piling up, what software you use and how you review work.'],
    ['10 hours, free', 'Send us real files. Judge the work before you spend anything.'],
    ['Secure handover', 'NDA signed, access set up your way. We collect records from your outgoing bookkeeper and migrate your files.'],
    ['Grow at your pace', 'Add people before busy season. Scale back after.'],
  ]
  return (
    <section id="how-it-works" className="tint">
      <div className="wrap section">
        <p className="eyebrow center">How it works</p>
        <h2 className="h2 center" style={{ maxWidth: 720, margin: '10px auto 48px' }}>From first call to a working team in about two weeks.</h2>
        <ol className="steps">
          {steps.map(([t, d], i) => <li key={t}><span className={`circle${i === 1 ? ' on' : ''}`}>{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}
        </ol>
      </div>
    </section>
  )
}

/** Google reviews (public, 5.0). GDPR: no client firm names, so reviewers are shown by first name or initials. */
export function Proof() {
  const [lead, ...rest] = REVIEWS
  return (
    <section className="wrap" style={{ paddingTop: 96, paddingBottom: 48 }}>
      <div className="row" style={{ gap: 16, alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 28 }}>
        <div><p className="eyebrow">What clients say</p><h2 className="h2" style={{ marginBottom: 0 }}>Rated {GOOGLE_RATING.score} on Google</h2></div>
        <a href={GOOGLE_RATING.url} rel="noopener" target="_blank" style={{ fontWeight: 700 }}>Read all our Google reviews →</a>
      </div>
      <div className="row" style={{ gap: 24 }}>
        <figure className="lift" style={{ flex: '2 1 560px', margin: 0, background: 'var(--teal-tint)', borderRadius: 24, padding: 44 }}>
          <p aria-label="5 out of 5 stars" style={{ margin: '0 0 14px', color: '#f5a623', fontSize: 22, letterSpacing: 2 }}>★★★★★</p>
          <blockquote style={{ margin: 0, fontFamily: 'var(--font-head)', fontSize: 24, lineHeight: 1.45, fontWeight: 600 }}>“{lead.quote}”</blockquote>
          <figcaption style={{ marginTop: 22, color: 'var(--body)' }}><b>{lead.who}</b> · <span style={{ color: 'var(--teal-text)', fontWeight: 700 }}>Google review</span></figcaption>
        </figure>
        <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: 20 }}>
          {rest.map((r) => (
            <figure key={r.who} className="card lift" style={{ margin: 0 }}>
              <p aria-label="5 out of 5 stars" style={{ margin: '0 0 8px', color: '#f5a623', letterSpacing: 2 }}>★★★★★</p>
              <blockquote style={{ margin: 0, fontWeight: 600, lineHeight: 1.5 }}>“{r.quote}”</blockquote>
              <figcaption style={{ marginTop: 10, color: 'var(--muted)', fontSize: 14 }}>{r.who} · Google review</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <p style={{ marginTop: 18, color: 'var(--muted)', fontSize: 14 }}>We respect the confidentiality of our clients and our contractual and professional obligations. Client names, logos and engagement details are not disclosed without appropriate authorisation. Client testimonials are based on publicly available Google reviews.</p>
    </section>
  )
}

/** Real numbers supplied by Stellarwiz */
export function Stats() {
  return (
    <section className="wrap" aria-label="Stellarwiz in numbers" style={{ paddingTop: 24, paddingBottom: 24 }}>
      <ul className="stats">
        {STATS.map((x) => <li key={x.label}><b>{x.value}</b><span>{x.label}</span></li>)}
      </ul>
    </section>
  )
}

/** Anonymous case studies (no client names, GDPR) */
export function CaseStudies({ country, limit = 4, heading = 'Results firms have seen' }: { country?: Country; limit?: number; heading?: string }) {
  const href = p(country?.code ?? 'uk', 'case-studies')
  return (
    <section id="case-studies" className="tint">
      <div className="wrap section">
        <div className="row" style={{ gap: 16, alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 28 }}>
          <div><p className="eyebrow">Case studies</p><h2 className="h2" style={{ marginBottom: 0 }}>{heading}</h2></div>
          <p style={{ margin: 0, color: 'var(--body)', maxWidth: 440, lineHeight: 1.6 }}>Real engagements, shared without client names. Figures are as reported by Stellarwiz.</p>
        </div>
        <div className="cases">
          {CASE_STUDIES.slice(0, limit).map((cs) => (
            <a key={cs.slug} href={`${href}#${cs.slug}`} className="case lift">
              {cs.region && <span className="tag" style={{ alignSelf: 'flex-start' }}>{cs.region}</span>}
              <h3>{cs.title}</h3>
              <ul className="case-nums">{cs.highlights.map((h) => <li key={h.label}><b>{h.value}</b><span>{h.label}</span></li>)}</ul>
              <span className="more">Read the case study →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Malhar's detailed country service scope and local software. Collapsed by default (the five teams above are the
 *  main list) but kept on the page, so visitors can open it and search engines read the full keyword-rich scope. */
export function RegionalServices({ country }: { country: Country }) {
  const r = REGIONS[country.code]
  return (
    <section id="local-services" className="wrap" style={{ paddingTop: 32, paddingBottom: 48 }}>
      <details className="scope">
        <summary>
          <span><span className="eyebrow" style={{ display: 'block', marginBottom: 6 }}>Services in {country.name}</span>
          <span className="scope-title">{r.heading}</span></span>
          <span className="scope-hint">Full service scope</span>
        </summary>
        <div style={{ maxWidth: 860, display: 'grid', gap: 12, margin: '20px 0 28px' }}>
          {r.intro.map((t) => <p key={t} style={{ margin: 0, color: 'var(--body)', lineHeight: 1.7, fontSize: 17 }}>{t}</p>)}
          {r.coverage && <p style={{ margin: 0, color: 'var(--body)', lineHeight: 1.7 }}><b>Regional coverage:</b> {r.coverage}</p>}
        </div>
        <div className="table-wrap">
          <table className="stack">
            <caption className="sr-only">Services offered in {country.name}</caption>
            <thead><tr><th scope="col">Service</th><th scope="col">What we do</th></tr></thead>
            <tbody>
              {r.services.map(([t, d]) => <tr key={t}><th scope="row" style={{ background: '#fff', fontSize: 15, color: 'var(--ink)' }}>{t}</th><td style={{ fontWeight: 500 }}>{d}</td></tr>)}
              {r.software.map(([t, d]) => <tr key={t}><th scope="row" style={{ background: 'var(--tint)', fontSize: 15, color: 'var(--ink)' }}>{t}</th><td style={{ fontWeight: 500, background: 'var(--tint)' }}>{d}</td></tr>)}
            </tbody>
          </table>
        </div>
        <RegulatoryNote />
      </details>
    </section>
  )
}

export function RegulatoryNote() {
  return <p className="reg-note">{REGULATORY_NOTE}</p>
}

export function GrowthServices() {
  return (
    <section id="business-growth" className="tint">
      <div className="wrap section">
        <p className="eyebrow">Beyond compliance</p>
        <h2 className="h2">{GROWTH.heading}</h2>
        <div style={{ maxWidth: 860, display: 'grid', gap: 12, marginBottom: 28 }}>{GROWTH.intro.map((t) => <p key={t} style={{ margin: 0, color: 'var(--body)', lineHeight: 1.7, fontSize: 17 }}>{t}</p>)}</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 18 }}>
          {GROWTH.services.map(([t, d]) => <div key={t} className="card lift" style={{ background: '#fff' }}><h3 style={{ margin: '0 0 8px', fontSize: 20 }}>{t}</h3><p style={{ margin: 0, color: 'var(--body)', lineHeight: 1.6 }}>{d}</p></div>)}
        </div>
      </div>
    </section>
  )
}

export function PricingNote() {
  return <p className="reg-note" style={{ marginTop: 14 }}>{PRICING_DISCLAIMER}</p>
}

export function FaqList({ faqs, title = 'What firms ask us first', contactHref }: { faqs: Faq[]; title?: string; contactHref?: string }) {
  return (
    <section id="faq" className="wrap row" style={{ paddingTop: 48, paddingBottom: 96, gap: 48 }}>
      <div style={{ flex: '1 1 340px' }}>
        <p className="eyebrow">Good questions</p>
        <h2 className="h2">{title}</h2>
        {contactHref && <p style={{ margin: 0, color: 'var(--body)', lineHeight: 1.6 }}>Can’t see yours? <a href={contactHref}>Ask us directly</a>. A real person replies.</p>}
      </div>
      <div className="faq" style={{ flex: '2 1 560px' }}>
        {faqs.map((f, i) => <details key={f.q} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>)}
      </div>
    </section>
  )
}

export function FinalCta({ country }: { country?: Country }) {
  const cc = country?.code
  return (
    <section className="navyband">
      <Stars />
      <div className="wrap center" style={{ maxWidth: 960, paddingTop: 96, paddingBottom: 104, position: 'relative' }}>
        <h2 style={{ margin: 0, fontSize: 'clamp(32px,4.4vw,48px)', letterSpacing: '-1.5px', lineHeight: 1.1 }}>Send us next week’s pile.<br /><span style={{ color: 'var(--cyan)' }}>We’ll show you what we can do.</span></h2>
        <p style={{ margin: '20px auto 0', color: 'var(--mist)', fontSize: 18, maxWidth: 560, lineHeight: 1.6 }}>Ten hours of real work, no cost. If it’s not a fit, you’ve lost nothing.</p>
        <div className="hero-ctas" style={{ justifyContent: 'center' }}>
          <a className="btn btn-cyan" href={cc ? p(cc, 'contact') + '?trial=1' : '#markets'}>Start my free trial</a>
          <a className="btn btn-ghost" href={cc ? p(cc, 'contact') + '#book' : '#markets'}>Book a consultation</a>
          <a className="btn btn-ghost" href={waHref(country?.whatsapp ?? UK_WHATSAPP)} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
        </div>
      </div>
    </section>
  )
}

export function Floaters({ country }: { country?: Country }) {
  return (
    <div className="floaters">
      <a className="fl-wa" href={waHref(country?.whatsapp ?? UK_WHATSAPP)} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" style={{ background: '#25D366' }}>
        <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="#fff"><path d={WA_PATH} /></svg><span className="fl-text">WhatsApp</span>
      </a>
      <a className="fl-chat" target="_blank" rel="noopener noreferrer" href={waHref(country?.whatsapp ?? UK_WHATSAPP) + '?text=' + encodeURIComponent(`Hi Stellarwiz, I'd like to chat about outsourcing${country ? ` (${country.name})` : ''}.`)} aria-label="Chat with us (opens WhatsApp)" style={{ background: 'var(--navy)' }}>
        <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5h16v11H9l-5 4z" /></svg>
      </a>
      <a className="fl-trial" href={country ? p(country.code, 'contact') + '?trial=1' : '#markets'}>Try 10 hours free</a>
    </div>
  )
}

const SOCIAL: [string, string, string][] = [
  ['LinkedIn', 'https://www.linkedin.com/company/stellarwiz-global-solutions-ltd/', 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.06c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.77 2.5 4.77 5.76V21h-4v-5.2c0-1.24-.02-2.84-1.83-2.84-1.83 0-2.11 1.36-2.11 2.75V21h-4z'],
  ['X', 'https://x.com/stellarwiz', 'M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78zm-1.08 16.17h1.7L7.4 4.74H5.58z'],
  ['Facebook', 'https://www.facebook.com/profile.php?id=61558147169222', 'M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46h1.6V4.46A21 21 0 0 0 14.27 4.3c-2.3 0-3.87 1.4-3.87 3.98v2.22H7.8v3h2.6V21z'],
  ['Instagram', 'https://www.instagram.com/stellarwiz/', 'M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4zm0 7.75a3.05 3.05 0 1 1 0-6.1 3.05 3.05 0 0 1 0 6.1zm4.9-8.95a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2zM12 3.6c2.73 0 3.05 0 4.13.06 2.77.13 4.07 1.44 4.2 4.2.05 1.08.06 1.4.06 4.14s0 3.06-.06 4.14c-.13 2.75-1.42 4.07-4.2 4.2-1.08.05-1.4.06-4.13.06s-3.06 0-4.14-.06c-2.78-.13-4.07-1.45-4.2-4.2C3.61 15.06 3.6 14.73 3.6 12s0-3.06.06-4.14c.13-2.76 1.43-4.07 4.2-4.2C8.94 3.61 9.27 3.6 12 3.6zM12 2c-2.72 0-3.06 0-4.13.06-3.64.17-5.66 2.18-5.83 5.83C2 8.94 2 9.28 2 12s0 3.06.06 4.13c.17 3.64 2.18 5.66 5.83 5.83C8.94 22 9.28 22 12 22s3.06 0 4.13-.06c3.63-.17 5.66-2.18 5.82-5.83.06-1.07.07-1.41.07-4.13s0-3.06-.07-4.13c-.16-3.63-2.18-5.66-5.82-5.83C15.06 2 14.72 2 12 2z'],
]

export function Footer({ country }: { country?: Country }) {
  const cc = country?.code ?? 'uk'
  const phone = country ? phoneFor(country) : UK_PHONE
  return (
    <footer className="footer">
      <div className="wrap footer-cols">
        <div className="brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/stellarwiz-logo-tagline-white.png" alt="Stellarwiz — Global connections, Excellent solutions!" width={170} height={61} style={{ height: 58, width: 'auto', alignSelf: 'flex-start', objectFit: 'contain' }} loading="lazy" />
          <p style={{ margin: 0, lineHeight: 1.6, maxWidth: 340 }}>Stellarwiz Global Solutions Pvt. Ltd. helps businesses worldwide with expert finance and accounting support, so they can focus on growth.</p>
          <address>UK-registered accounting outsourcing firm<br />Delivery centre: 11, Ashirwad Complex, B/h. Sardar Patel Seva Samaj, Nr. Mithakhali Six Roads, Ahmedabad 380006, India</address>
          <p style={{ margin: 0, lineHeight: 1.7 }}>
            <a href={telHref(phone)}>{phone}</a> · <a href={telHref(INDIA_PHONE)}>IN {INDIA_PHONE}</a><br />
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a> · Monday to Friday
          </p>
          <p className="social" style={{ margin: 0 }}>
            {SOCIAL.map(([label, href, path]) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Stellarwiz on ${label}`}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d={path} /></svg>
              </a>
            ))}
          </p>
        </div>
        <div>
          <h2>Markets</h2>
          {COUNTRIES.map((c) => <a key={c.code} href={p(c.code)}>{c.name}</a>)}
        </div>
        <div>
          <h2>Services{country ? ` (${country.shortName})` : ''}</h2>
          {PAGES[cc].filter((pg) => pg.kind !== 'guide').map((pg) => <a key={pg.slug} href={p(cc, pg.slug)}>{pg.kind === 'pricing' ? 'Pricing' : pg.h1.replace(/ for .*$/, '')}</a>)}
        </div>
        <div>
          <h2>Company</h2>
          <a href={p(cc, 'about')}>About</a>
          <a href={p(cc, 'case-studies')}>Case studies</a>
          <a href={p(cc, 'industries')}>Industries</a>
          <a href={p(cc, 'data-security')}>Data security &amp; GDPR</a>
          <a href={p(cc, 'faq')}>FAQ</a>
          <a href={p(cc, 'blog')}>Blog</a>
          <a href={p(cc, 'contact')}>Contact</a>
        </div>
        <div>
          <h2>Resources</h2>
          <a href={p(cc, 'hire')}>Hire offshore staff</a>
          <a href={p(cc, 'offshoring-compliance')}>Offshoring compliance guide</a>
          <a href={p(cc, 'choose-an-outsourcing-partner')}>12 checks for choosing a partner</a>
          {(cc === 'uk' || cc === 'us') && <a href={p(cc, 'tax-deadlines')}>{cc === 'uk' ? 'UK' : 'US'} tax deadlines</a>}
          {cc === 'uk' && <a href={p(cc, 'mtd-income-tax-checker')}>MTD for Income Tax checker</a>}
        </div>
      </div>
      <div className="footer-base">
        <div className="wrap">
          <span>© {new Date().getFullYear()} Stellarwiz Global Solutions Pvt. Ltd. · ISO 9001 · ISO 27001 certified · GDPR compliant · Udyam UDYAM-GJ-01-0322381 · <a href="/privacy/">Privacy</a> · <a href="/cookies/">Cookies</a> · <CookieSettingsLink /></span>
          <span className="credit">Website designed &amp; powered by <a href="https://globalwebguru.com" target="_blank" rel="noopener">Global Web Guru</a></span>
        </div>
      </div>
    </footer>
  )
}

/** Dark header band for inner pages: breadcrumb, H1 and the 40–60 word direct answer */
export function PageHero({ crumbs, h1, answer, children, country }: { crumbs: { name: string; href: string }[]; h1: string; answer?: string; children?: React.ReactNode; country?: CountryCode }) {
  return (
    <section className="navyband" style={{ marginTop: -1 }}>
      <Stars />
      <div className="wrap page-hero">
        <nav aria-label="Breadcrumb">
          <ol className="crumbs">{crumbs.map((c, i) => <li key={c.href}>{i === crumbs.length - 1 ? <span aria-current="page">{c.name}</span> : <a href={c.href}>{c.name}</a>}</li>)}</ol>
        </nav>
        {country && <LocalClock country={country} />}
        <h1>{h1}</h1>
        {answer && <p className="answer">{answer}</p>}
        {children}
      </div>
      <Wave />
    </section>
  )
}

/** Directors and key stakeholders */
export function Team({ country }: { country?: Country }) {
  const facts = [
    ['70+', 'years of combined practice'],
    ['4', 'professional bodies: ICAI, ICMAI, CIMA, CIPFA'],
    ['2023–24', 'Past ICMAI President on our board'],
  ]
  return (
    <section id="team" className="dark leaders" aria-labelledby="team-title">
      <Stars />
      <div className="wrap section" style={{ position: 'relative' }}>
        <div className="row" style={{ gap: 32, alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div style={{ flex: '1 1 520px', minWidth: 0 }}>
            <p className="eyebrow">Leadership</p>
            <h2 id="team-title" className="h2" style={{ marginBottom: 0 }}>The people who sign off <span style={{ color: 'var(--cyan)' }}>on your work.</span></h2>
          </div>
          <dl className="leader-facts">
            {facts.map(([n, l]) => <div key={n}><dt>{n}</dt><dd>{l}</dd></div>)}
          </dl>
        </div>
        <ul className="leader-grid">
          {TEAM.map((m) => (
            <li key={m.name} className="leader" tabIndex={0}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.photo} alt="" loading="lazy" />
              <div className="leader-body">
                <p className="leader-role">{m.role}</p>
                <h3>{m.name}</h3>
                <ul className="leader-creds">{m.credentials.slice(0, 3).map((c) => <li key={c}>{c}</li>)}</ul>
                <div className="leader-more">
                  <p>{m.summary}</p>
                  <p className="leader-focus">{m.focus}</p>
                </div>
                <div className="leader-links">
                  <a href={`${country ? p(country.code, 'about') : '/uk/about/'}${m.slug}/`} className="leader-read">Read full profile →</a>
                  {m.linkedin && <a href={m.linkedin} className="leader-li" rel="noopener" target="_blank" aria-label={`${m.name} on LinkedIn`}>
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d={LI_PATH} /></svg>
                  </a>}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** The five service teams for a country (Malhar's list, 10 Dec 2026); each item opens a pop-up description */
export function ServiceCatalogue({ country }: { country?: Country }) {
  const cc = (country?.code ?? 'uk') as CountryCode
  const cats = categories(cc)
  const words = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six']
  return (
    <section className="tint">
      <div className="wrap section">
        <p className="eyebrow">Everything we do</p>
        <h2 className="h2">{words[cats.length]} teams. Every service your firm needs.</h2>
        <div className="svc-grid">
          {cats.map((k) => (
            <div key={k.no} className="svc-card">
              <p className="svc-no">{k.no}</p>
              <h3>{k.title}</h3>
              <WorkList items={k.work} descriptions={WORK_DESC} team={k.title} />
            </div>
          ))}
        </div>
        <p style={{ marginTop: 20 }}><a href={p(cc, 'services')} style={{ fontWeight: 700 }}>See the roles you can hire for each team →</a></p>
      </div>
    </section>
  )
}

export function EngagementModels({ country }: { country?: Country }) {
  return (
    <section className="wrap" style={{ paddingTop: 80, paddingBottom: 48 }}>
      <p className="eyebrow">Ways to work with us</p>
      <h2 className="h2">Five ways to work with us. Switch any time.</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 18, marginTop: 24 }}>
        {ENGAGEMENT_MODELS.map(([t, d]) => (
          <div key={t} className="card lift"><h3 style={{ margin: '0 0 8px', fontSize: 20 }}>{t}</h3><p style={{ margin: 0, color: 'var(--body)', lineHeight: 1.6 }}>{localise(d, country?.code)}</p></div>
        ))}
      </div>
      {country && <p style={{ marginTop: 18 }}><a href={p(country.code, 'pricing')} style={{ fontWeight: 700 }}>See {country.currency} pricing →</a></p>}
    </section>
  )
}

/** "Our technical expertise": the software our team works in every day */
export function TechExpertise() {
  return (
    <section id="software" className="wrap" style={{ paddingTop: 80, paddingBottom: 48 }}>
      <div className="row" style={{ gap: 16, alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 28 }}>
        <div><p className="eyebrow">Our technical expertise</p><h2 className="h2" style={{ marginBottom: 0 }}>We work in your software, not ours.</h2></div>
        <p style={{ margin: 0, color: 'var(--body)', maxWidth: 420, lineHeight: 1.6 }}>No migrations, no new logins for your clients. Our team is trained on the tools practices in all eight of our markets use every day.</p>
      </div>
      {/* Three columns: Accounting | Tax & practice | ERP, Payroll and Reporting stacked in one column */}
      <div className="sw-groups">
        {[['Accounting'], ['Tax & practice'], ['ERP', 'Payroll', 'Reporting']].map((col) => (
          <div key={col[0]} className="sw-group">
            {SOFTWARE_GROUPS.filter((g) => col.includes(g.title)).map((g) => (
              <div key={g.title} className="sw-sub">
                <p className="sw-title">{g.title}</p>
                <ul>{g.items.map((i) => <li key={i} className="sw-tile">{i}</li>)}</ul>
              </div>
            ))}
          </div>
        ))}
      </div>
      <p className="sw-more">…and many more. Working in a different system? Our team learns your software and your process.</p>
    </section>
  )
}

/** Who stands behind our content (E-E-A-T): leadership credentials, linked to About */
export function AuthorBox({ country }: { country: Country }) {
  return (
    <aside className="author-box" aria-label="About the authors">
      <div className="author-faces" aria-hidden="true">
        {TEAM.slice(0, 3).map((m) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={m.name} src={m.photo} alt="" loading="lazy" />
        ))}
      </div>
      <div>
        <p style={{ margin: 0, fontWeight: 800 }}>Written by the Stellarwiz team</p>
        <p style={{ margin: '4px 0 0', color: 'var(--body)', fontSize: 15, lineHeight: 1.6 }}>
          Our work is led by {TEAM.map((m) => `${m.name} (${m.role})`).join(', ')}. ISO 9001 and ISO 27001 certified, GDPR compliant. <a href={p(country.code, 'about')}>About our leadership →</a>
        </p>
        <p style={{ margin: '6px 0 0', fontSize: 13, color: 'var(--muted)' }}>General guidance only, not legal or tax advice for your specific situation.</p>
      </div>
    </aside>
  )
}
