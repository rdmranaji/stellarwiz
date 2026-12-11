'use client'

import { useEffect, useRef, useState } from 'react'
import { track } from '@/lib/track'
import { COUNTRIES, FLAG, getCountry, type CountryCode } from '@/lib/countries'
import { RATES } from '@/lib/pages'
import { quoteServices } from '@/lib/services'

const YEAR = 60 * 60 * 24 * 365

function setCountryCookie(code: CountryCode) {
  document.cookie = `sw_country=${code}; path=/; max-age=${YEAR}; samesite=lax`
}

function readCookie(name: string) {
  return document.cookie.split('; ').find((c) => c.startsWith(name + '='))?.split('=')[1]
}

/** Phone menu (☰). Closes when a link is tapped or the visitor taps outside. */
export function MobileMenu({ links, trial }: { links: string[][]; trial: string }) {
  const ref = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    const close = (e: MouseEvent) => { if (ref.current?.open && !ref.current.contains(e.target as Node)) ref.current.open = false }
    document.addEventListener('click', close)
    return () => document.removeEventListener('click', close)
  }, [])
  const shut = () => { if (ref.current) ref.current.open = false }
  return (
    <details className="mnav" ref={ref}>
      <summary aria-label="Open menu">
        <svg className="i-open" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        <svg className="i-close" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </summary>
      <div className="mnav-panel">
        {links.map(([l, h]) => <a key={l} href={h} onClick={shut}>{l}</a>)}
        <a className="btn btn-cyan" href={trial} onClick={shut}>Try 10 hours free</a>
      </div>
    </details>
  )
}

/** Country switcher. Picking a country is remembered so the visitor is never redirected back. */
export function CountryPicker({ current }: { current?: CountryCode }) {
  const c = current ? getCountry(current) : undefined
  return (
    <details className="picker">
      <summary aria-label="Choose your country">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {c && <img className="flag" src={`/flags/${FLAG[c.code]}.svg`} alt="" width={20} height={15} />}
        {c ? <><span className="pk-name">{c.shortName} · </span>{c.currency}</> : 'Country'} ▾
      </summary>
      <ul>
        {COUNTRIES.map((k) => (
          <li key={k.code}>
            <a href={`/${k.code}/`} aria-current={k.code === current} onClick={() => setCountryCookie(k.code)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="flag" src={`/flags/${FLAG[k.code]}.svg`} alt="" width={20} height={15} />
              {k.name} · {k.currency}
            </a>
          </li>
        ))}
      </ul>
    </details>
  )
}

/** Shown when someone opens a country page that doesn't match where they are (e.g. a UK visitor on /us). */
export function GeoBanner({ current }: { current: CountryCode }) {
  const [geo, setGeo] = useState<CountryCode | null>(null)
  useEffect(() => {
    const g = readCookie('sw_geo') as CountryCode | undefined
    const picked = readCookie('sw_country')
    const dismissed = sessionStorage.getItem('sw_geo_dismissed')
    if (g && g !== current && picked !== current && !dismissed && getCountry(g)) setGeo(g)
  }, [current])
  if (!geo) return null
  const target = getCountry(geo)!
  return (
    <div className="geo-banner" role="region" aria-label="Country suggestion">
      <div className="wrap">
        <span>Looks like you’re in {target.name}. See local services and {target.currency} pricing.</span>
        <a href={`/${geo}/`} onClick={() => setCountryCookie(geo)} style={{ fontWeight: 800 }}>Go to Stellarwiz {target.shortName} →</a>
        <button onClick={() => { setCountryCookie(current); try { sessionStorage.setItem('sw_geo_dismissed', '1') } catch {} ; setGeo(null) }}>Stay here</button>
      </div>
    </div>
  )
}

const WORDS = ['bookkeeping', 'tax season', 'payroll', 'year-end', 'month-end close']
const CITIES: { name: string; tz: string; x: number; y: number; lx?: number; ly?: number; anchor?: 'start' | 'middle' }[] = [
  { name: 'London', tz: 'Europe/London', x: 300, y: 48 },
  { name: 'New York', tz: 'America/New_York', x: 62, y: 235 },
  { name: 'Toronto', tz: 'America/Toronto', x: 110, y: 85 },
  { name: 'Frankfurt', tz: 'Europe/Berlin', x: 470, y: 110 },
  { name: 'Sydney', tz: 'Australia/Sydney', x: 488, y: 318 },
  { name: 'Auckland', tz: 'Pacific/Auckland', x: 372, y: 420 },
  { name: 'Dubai', tz: 'Asia/Dubai', x: 528, y: 215 },
  { name: 'Hong Kong', tz: 'Asia/Hong_Kong', x: 150, y: 392 },
]

/** Rotating word in the hero headline */
export function RotatingWord() {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((v) => (v + 1) % WORDS.length), 2600)
    return () => clearInterval(t)
  }, [])
  return <span className="word" aria-live="off">{WORDS[i]}</span>
}

/** Animated constellation: our markets connected to one delivery desk, with live local times */
export function HeroMap() {
  const [now, setNow] = useState<number | null>(null)
  useEffect(() => {
    setNow(Date.now())
    const t = setInterval(() => setNow(Date.now()), 30000)
    return () => clearInterval(t)
  }, [])
  const tm = (tz: string) => (now ? new Date(now).toLocaleTimeString('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit' }) : '')
  return (
    <svg role="img" aria-label="Stellarwiz connects accounting firms in eight markets to one reviewed delivery team" viewBox="0 0 560 530" style={{ width: '100%', height: 'auto', display: 'block' }}>
      <circle cx="275" cy="245" r="150" fill="none" stroke="rgba(255,255,255,.08)" strokeDasharray="3 7" />
      <circle cx="275" cy="245" r="215" fill="none" stroke="rgba(255,255,255,.05)" />
      {CITIES.map((c, i) => (
        <g key={c.name}>
          <line x1="275" y1="245" x2={c.x} y2={c.y} stroke="rgba(127,216,229,.28)" strokeWidth="1.4" />
          <line className="swp" x1={c.x} y1={c.y} x2="275" y2="245" stroke="#7FD8E5" strokeWidth="3" strokeLinecap="round" style={{ animationDelay: `${i * 0.6}s` }} />
        </g>
      ))}
      <circle cx="275" cy="245" r="54" fill="#1C4281" stroke="#5BD0E0" strokeWidth="2" />
      <image href="/brand/stellarwiz-star-white.png" x="241" y="211" width="68" height="68" />

      {CITIES.map((c, i) => (
        <g key={c.name + 't'}>
          <circle className="swt" cx={c.x} cy={c.y} r="7" fill="#fff" style={{ animationDelay: `${i * 0.5}s` }} />
          <text x={c.x} y={c.y - 25} textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">{c.name}</text>
          <text x={c.x} y={c.y + 27} textAnchor="middle" fill="#7FD8E5" fontSize="12">{tm(c.tz)}</text>
        </g>
      ))}
      <g>
        <rect x="160" y="478" width="230" height="46" rx="23" fill="rgba(255,255,255,.06)" stroke="rgba(127,216,229,.3)" />
        <text x="275" y="497" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">Stellarwiz delivery desk</text>
        <text x="275" y="514" textAnchor="middle" fill="#AFC0DE" fontSize="12">Preparer · Reviewer · Manager</text>
      </g>
    </svg>
  )
}

const MODELS = [
  { id: 'hourly', label: 'Hourly', unit: '/hr', note: 'Pay only for the hours you use.' },
  { id: 'partTime', label: 'Part-time', unit: '/mo', note: 'About 80 hours a month, same person every month.' },
  { id: 'fullTime', label: 'Full-time', unit: '/mo', note: 'About 160 hours a month, working only for your firm.' },
  { id: 'perJob', label: 'Per job', unit: '', note: 'A fixed price for a defined job. Send us the job description and scope of work, and we quote before any work starts.' },
] as const

/** "See your price in ten seconds" builder. Shows "Ask for a quote" where local rates aren't set yet. */
export function PriceBuilder({ country, quoteHref }: { country: CountryCode; quoteHref: string }) {
  const roles = RATES[country]
  const c = getCountry(country)!
  const [role, setRole] = useState(roles[0].id)
  const [model, setModel] = useState<(typeof MODELS)[number]['id']>('fullTime')
  const r = roles.find((x) => x.id === role)!
  const m = MODELS.find((x) => x.id === model)!
  const value = model === 'perJob' ? null : r[model]
  const perJob = model === 'perJob'
  return (
    <div className="calc">
      <div style={{ flex: '1 1 440px', minWidth: 0, position: 'relative' }}>
        <p className="eyebrow" style={{ color: 'var(--cyan-soft)' }}>Build your team</p>
        <h2 className="h2" style={{ fontSize: 38 }}>See your price in ten seconds.</h2>
        <p style={{ margin: '0 0 26px', color: 'var(--mist)', lineHeight: 1.6 }}>Pick a role and how you’d like to work.</p>
        <p className="label">ROLE</p>
        <div className="row" style={{ gap: 10, marginBottom: 22 }}>
          {roles.map((x) => (
            <button key={x.id} className="toggle" aria-pressed={x.id === role} onClick={() => setRole(x.id)}>{x.name}</button>
          ))}
        </div>
        <p className="label">HOW YOU WORK</p>
        <div className="row" style={{ gap: 10 }}>
          {MODELS.map((x) => (
            <button key={x.id} className="toggle" aria-pressed={x.id === model} onClick={() => setModel(x.id)}>{x.label}</button>
          ))}
        </div>
      </div>
      <div className="quote" aria-live="polite">
        <p style={{ margin: 0, fontSize: 14, color: 'var(--muted)', fontWeight: 600 }}>{r.name} · {m.label}</p>
        {value ? (
          <p className="price">{c.currencySymbol}{value.toLocaleString('en-US')}<small>{m.unit}</small></p>
        ) : (
          <p className="price" style={{ fontSize: 34 }}>{perJob ? 'Quoted per job' : 'Ask for a quote'}</p>
        )}
        <p style={{ margin: '0 0 14px', color: 'var(--body)' }}>{m.note}</p>
        <ul style={{ margin: '0 0 18px', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8, fontSize: 15, color: 'var(--body)' }}>
          <li>✓ Senior review on every file</li>
          <li>✓ ISO 27001 secured access</li>
          <li>✓ First 10 hours free</li>
        </ul>
        <a className="btn btn-navy" href={perJob ? `/${country}/contact/?job=1` : value ? quoteHref : `/${country}/pricing/#quote`}>{perJob ? 'Send your scope of work' : value ? 'Start with this team' : 'Get my quote'}</a>
        <p style={{ margin: '6px 0 0', fontSize: 12, color: 'var(--muted)' }}>
          {perJob ? `Quoted in ${c.currency} once we have seen the job description and scope of work.` : <>{value ? `Starting rates in ${c.currency}. Your final rate depends on experience and scope.` : `${c.currency} rates are on request.`} Prefer a fixed price? Choose Per job.</>}
        </p>
      </div>
    </div>
  )
}

/** Enquiry / consultation form. Posts to /api/enquiry, which forwards to the CRM. */
export function EnquiryForm({ country }: { country: CountryCode }) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [model, setModel] = useState('')
  useEffect(() => { if (new URLSearchParams(location.search).get('job')) setModel('Per job (fixed price)') }, [])
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('sending')
    const data = Object.fromEntries(new FormData(e.currentTarget).entries())
    const kind = String(data.type || (new URLSearchParams(location.search).get('trial') ? 'trial' : 'enquiry'))
    const ev = { form: 'enquiry', lead_type: kind, service: String(data.service || ''), work_model: String(data.model || ''), consultation: data.consultation ? 'yes' : 'no', site_country: country }
    track('lead_form_submit', ev)
    try {
      const res = await fetch('/api/enquiry/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, country, page: location.pathname }) })
      setState(res.ok ? 'sent' : 'error')
      track(res.ok ? 'generate_lead' : 'lead_form_error', { ...ev, status: res.status })
    } catch {
      setState('error')
      track('lead_form_error', { ...ev, status: 0 })
    }
  }
  if (state === 'sent') {
    return <p role="status" style={{ fontSize: 18, fontWeight: 700 }}>Thanks for your enquiry. We will revert you shortly.</p>
  }
  return (
    <form className="form" onSubmit={onSubmit}>
      <label className="field">Your name<input name="name" required autoComplete="name" /></label>
      <label className="field">Work email<input name="email" type="email" required autoComplete="email" /></label>
      <label className="field">Firm or company<input name="company" autoComplete="organization" /></label>
      <label className="field">Phone or WhatsApp<input name="phone" type="tel" autoComplete="tel" /></label>
      <label className="field">What do you need help with?
        <select name="service" defaultValue="">
          <option value="" disabled>Choose one</option>
          <option>Bookkeeping</option><option>Tax preparation</option><option>Year-end accounts</option>
          <option>Payroll</option><option>VAT / sales tax / GST</option><option>Dedicated team</option><option>Something else</option>
        </select>
      </label>
      <label className="field">How would you like to work?
        <select name="model" value={model} onChange={(e) => setModel(e.target.value)}>
          <option value="" disabled>Choose one</option>
          <option>Full-time (about 160 hrs/month)</option><option>Part-time (about 80 hrs/month)</option><option>Hourly</option><option>Per job (fixed price)</option><option>Not sure yet</option>
        </select>
      </label>
      <label className="field full">{model.startsWith('Per job') ? 'Job description and scope of work' : 'Tell us a little about the work'}
        <textarea name="message" required={model.startsWith('Per job')} placeholder={model.startsWith('Per job') ? 'What the job is, how many clients or entities, period covered, software used and your deadline' : undefined} /></label>
      <label className="field full" style={{ flexDirection: 'row', alignItems: 'center', gap: 10, fontWeight: 400 }}>
        <input type="checkbox" name="consultation" value="yes" style={{ width: 20, height: 20 }} /> I’d like to book a consultation call
      </label>
      <div className="full" style={{ gridColumn: '1 / -1' }}>
        <button className="btn btn-navy" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send enquiry'}</button>
      </div>
      {state === 'error' && <p className="form-note" role="alert" style={{ color: '#b42318' }}>Sorry, that didn’t send. Please email sales@stellarwiz.com or message us on WhatsApp.</p>}
      <p className="form-note">We use your details only to reply to this enquiry. See our <a href="/privacy/">privacy policy</a>.</p>
    </form>
  )
}

type Task = [string, string]
const TASKS_COMMON: Task[] = [
  ['Bank reconciliation', 'Reviewed and back in your inbox'],
  ['Payroll run', 'Checked by a senior reviewer'],
  ['Management accounts', 'Ready for your client meeting'],
  ['Year-end accounts', 'Prepared to your checklist'],
  ['Accounts payable', 'Ledger up to date by 9am'],
]
const TASKS_LOCAL: Record<CountryCode, Task[]> = {
  uk: [['VAT return (MTD)', 'Ready for your review'], ['Self Assessment', 'Prepared well before 31 January'], ['CT600 workings', 'Reviewed and signed off']],
  us: [['1040 return', 'Prepared in your tax software'], ['Sales tax filing', 'Reconciled across states'], ['1120-S return', 'Workpapers attached']],
  ca: [['GST/HST return', 'Ready for your review'], ['T2 return', 'Prepared and reviewed']],
  au: [['BAS', 'Ready to lodge'], ['SMSF statements', 'Audit-ready file']],
  nz: [['GST return', 'Ready for your review'], ['Xero file', 'Reconciled and closed']],
  eu: [['VAT return', 'Prepared for your adviser'], ['Month-end close', 'Done in your ERP']],
  hk: [['Profits tax', 'Computation ready'], ['MPF', 'Reconciled']],
  ae: [['VAT return', 'Ready for FTA filing'], ['WPS file', 'Checked and ready']],
}

/** Two floating cards on the hero map that cycle through real work, local to the country */
export function HeroTasks({ country }: { country?: CountryCode }) {
  const list = country ? [...TASKS_LOCAL[country], ...TASKS_COMMON] : TASKS_COMMON
  const [i, setI] = useState(0)
  const [show, setShow] = useState(true)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => {
      setShow(false)
      setTimeout(() => { setI((v) => (v + 2) % list.length); setShow(true) }, 350)
    }, 3600)
    return () => clearInterval(t)
  }, [list.length])
  const a = list[i % list.length]
  const b = list[(i + 1) % list.length]
  const fade = { opacity: show ? 1 : 0, transition: 'opacity .35s' }
  return (
    <>
      <div className="float-card" style={{ left: 0, bottom: 6, display: 'flex', gap: 10, alignItems: 'center', ...fade }} aria-hidden="true">
        <span style={{ width: 30, height: 30, borderRadius: 8, background: '#DCFCE7', color: '#15803D', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>✓</span>
        <span><b style={{ display: 'block', color: 'var(--ink)' }}>{a[0]}</b>{a[1]}</span>
      </div>
      <div className="float-card" style={{ right: 0, top: 4, animationDelay: '2s', ...fade }} aria-hidden="true">
        <b style={{ display: 'block' }}>{b[0]}</b><span>{b[1]}</span>
      </div>
    </>
  )
}

const ZONES: Record<CountryCode, [string, string]> = {
  uk: ['London', 'Europe/London'], us: ['New York', 'America/New_York'], ca: ['Toronto', 'America/Toronto'],
  au: ['Sydney', 'Australia/Sydney'], nz: ['Auckland', 'Pacific/Auckland'], eu: ['Frankfurt', 'Europe/Berlin'],
  hk: ['Hong Kong', 'Asia/Hong_Kong'], ae: ['Dubai', 'Asia/Dubai'],
}

/** Live local time + our desk time, shown on every country sub-page */
export function LocalClock({ country }: { country: CountryCode }) {
  const [now, setNow] = useState<number | null>(null)
  useEffect(() => { setNow(Date.now()); const t = setInterval(() => setNow(Date.now()), 15000); return () => clearInterval(t) }, [])
  const [city, tz] = ZONES[country]
  const fmt = (z: string) => (now ? new Date(now).toLocaleTimeString('en-GB', { timeZone: z, hour: '2-digit', minute: '2-digit' }) : '--:--')
  return (
    <div className="clock" aria-label={`Local time in ${city} and at our delivery desk`}>
      <span className="clock-item"><span className="dot" aria-hidden="true" />{city} <b>{fmt(tz)}</b></span>
      <span className="clock-sep" aria-hidden="true">·</span>
      <span className="clock-item">Stellarwiz desk <b>{fmt('Asia/Kolkata')}</b></span>
      <span className="clock-note">Work lands back on your desk overnight.</span>
    </div>
  )
}

/** Book a consultation: visitor picks a day and a time window in their own time zone. */
export function ConsultationForm({ country }: { country: CountryCode }) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [tz, setTz] = useState('')
  const [min, setMin] = useState('')
  useEffect(() => {
    setTz(Intl.DateTimeFormat().resolvedOptions().timeZone)
    const d = new Date(); d.setDate(d.getDate() + 1); setMin(d.toISOString().slice(0, 10))
  }, [])
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState('sending')
    const data = Object.fromEntries(new FormData(e.currentTarget).entries())
    const ev = { form: 'consultation', lead_type: 'consultation', slot: String(data.slot || ''), site_country: country }
    track('lead_form_submit', ev)
    try {
      const res = await fetch('/api/enquiry/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, type: 'consultation', consultation: 'yes', timezone: tz, country, page: location.pathname }) })
      setState(res.ok ? 'sent' : 'error')
      track(res.ok ? 'generate_lead' : 'lead_form_error', { ...ev, status: res.status })
    } catch { setState('error'); track('lead_form_error', { ...ev, status: 0 }) }
  }
  if (state === 'sent') return <p role="status" style={{ fontSize: 18, fontWeight: 700 }}>Request received. We’ll confirm your consultation time by email within one working day.</p>
  return (
    <form className="form" onSubmit={onSubmit}>
      <label className="field">Your name<input name="name" required autoComplete="name" /></label>
      <label className="field">Work email<input name="email" type="email" required autoComplete="email" /></label>
      <label className="field">Firm or company<input name="company" autoComplete="organization" /></label>
      <label className="field">Phone or WhatsApp<input name="phone" type="tel" autoComplete="tel" /></label>
      <label className="field">Preferred day<input name="date" type="date" required min={min} /></label>
      <label className="field">Preferred time
        <select name="slot" required defaultValue="">
          <option value="" disabled>Choose a time</option>
          <option>Morning (9:00–12:00)</option><option>Midday (12:00–14:00)</option><option>Afternoon (14:00–17:00)</option>
        </select>
      </label>
      <label className="field full">What would you like to discuss?<textarea name="message" placeholder="e.g. we need help with year-end accounts for 40 clients" /></label>
      <p className="form-note">Times are in your time zone{tz ? ` (${tz})` : ''}. Calls run 30 minutes on Teams, Zoom or phone.</p>
      <div style={{ gridColumn: '1 / -1' }}>
        <button className="btn btn-navy" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Request this time'}</button>
      </div>
      {state === 'error' && <p className="form-note" role="alert" style={{ color: '#b42318' }}>Sorry, that didn’t send. Please email sales@stellarwiz.com or message us on WhatsApp.</p>}
    </form>
  )
}


function quoteCode(cc: CountryCode) {
  const d = new Date()
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const rnd = Array.from({ length: 4 }, () => abc[Math.floor(Math.random() * abc.length)]).join('')
  return `SW-${cc.toUpperCase()}-${ymd}-${rnd}`
}

/** B2B quote checklist: a few questions about volume, turnover and age → a quote code, sent to the team. */
export function QuoteBuilder({ country }: { country: CountryCode }) {
  const c = getCountry(country)!
  const s = c.currencySymbol
  const [code, setCode] = useState<string | null>(null)
  const [state, setState] = useState<'idle' | 'sending' | 'error'>('idle')
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState('sending')
    const fd = new FormData(e.currentTarget)
    const services = fd.getAll('services').join(', ')
    const answers = Object.fromEntries([...fd.entries()].filter(([k]) => k !== 'services'))
    const qc = quoteCode(country)
    const ev = { form: 'quote', lead_type: 'quote', quote_code: qc, services, work_model: String(answers.model || answers.work || ''), volume: String(answers.volume || ''), site_country: country }
    track('lead_form_submit', ev)
    try {
      const res = await fetch('/api/enquiry/', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...answers, service: services, type: 'quote', quoteCode: qc, country, page: location.pathname }) })
      if (!res.ok) throw new Error(String(res.status))
      setCode(qc); setState('idle')
      track('generate_lead', ev); track('quote_code_generated', ev)
    } catch (err) { setState('error'); track('lead_form_error', { ...ev, status: Number((err as Error).message) || 0 }) }
  }
  if (code) {
    return (
      <div className="quote-done" role="status">
        <p className="eyebrow">Your quote code</p>
        <p className="quote-code">{code}</p>
        <p className="lead">We’ve received your details. Our team will email your tailored quote within one working day. Quote this code on WhatsApp or a call and we’ll pull up your answers straight away.</p>
      </div>
    )
  }
  const Radio = ({ name, opts }: { name: string; opts: string[] }) => (
    <div className="opts">{opts.map((o, i) => <label key={o} className="opt"><input type="radio" name={name} value={o} required={i === 0} /><span>{o}</span></label>)}</div>
  )
  return (
    <form className="quote-form" onSubmit={onSubmit}>
      <fieldset><legend>1. Who is the work for?</legend><Radio name="clientType" opts={['Accounting / CPA firm', 'Bookkeeping firm', 'Our own business']} /></fieldset>
      <fieldset><legend>2. Monthly volume</legend>
        <p className="hint">Roughly how many transactions do you need processed each month?</p>
        <Radio name="volume" opts={['Under 500', '500 – 2,000', '2,000 – 10,000', '10,000+']} />
      </fieldset>
      <fieldset><legend>3. Clients or entities</legend><Radio name="entities" opts={['1 – 10', '11 – 50', '51 – 200', '200+']} /></fieldset>
      <fieldset><legend>4. Annual turnover of your firm or business</legend><Radio name="turnover" opts={[`Under ${s}1M`, `${s}1M – ${s}5M`, `${s}5M – ${s}20M`, `Over ${s}20M`]} /></fieldset>
      <fieldset><legend>5. Years in business</legend><Radio name="age" opts={['Under 2 years', '2 – 5 years', '5 – 10 years', '10+ years']} /></fieldset>
      <fieldset><legend>6. Services you need</legend>
        <div className="opts">{quoteServices(country).map((o) => <label key={o} className="opt"><input type="checkbox" name="services" value={o} /><span>{o}</span></label>)}</div>
      </fieldset>
      <fieldset><legend>7. How would you like to work?</legend><Radio name="model" opts={['Dedicated resource', 'Fixed hours', 'Per hour', 'Job-based', 'Not sure yet']} /></fieldset>
      <fieldset><legend>8. Where should we send your quote?</legend>
        <div className="form">
          <label className="field">Your name<input name="name" required autoComplete="name" /></label>
          <label className="field">Work email<input name="email" type="email" required autoComplete="email" /></label>
          <label className="field">Firm or company<input name="company" autoComplete="organization" /></label>
          <label className="field">Phone or WhatsApp<input name="phone" type="tel" autoComplete="tel" /></label>
        </div>
      </fieldset>
      <button className="btn btn-navy" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Get my quote code'}</button>
      {state === 'error' && <p className="form-note" role="alert" style={{ color: '#b42318' }}>Sorry, that didn’t send. Please email sales@stellarwiz.com or message us on WhatsApp.</p>}
    </form>
  )
}

type PostCard = { slug: string; title: string; excerpt: string; image: string | null; date: string; topic: string; minutes: number; href: string }

/** Blog index with topic filters */
export function BlogList({ posts, topics }: { posts: PostCard[]; topics: readonly string[] }) {
  const [topic, setTopic] = useState<string>('All')
  const shown = topic === 'All' ? posts : posts.filter((x) => x.topic === topic)
  const count = (t: string) => posts.filter((x) => x.topic === t).length
  return (
    <>
      <div className="blog-filters" role="group" aria-label="Filter articles by topic">
        {['All', ...topics].map((t) => (
          <button key={t} className="toggle-light" aria-pressed={t === topic} onClick={() => setTopic(t)}>
            {t} <span>{t === 'All' ? posts.length : count(t)}</span>
          </button>
        ))}
      </div>
      <div className="posts">
        {shown.map((post, i) => (
          <a key={post.slug} href={post.href} className={`post-card lift${i === 0 && topic === 'All' ? ' first' : ''}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {post.image && <img src={post.image} alt="" loading={i < 3 ? 'eager' : 'lazy'} />}
            <span className="post-meta"><span className="post-topic">{post.topic}</span>{post.date} · {post.minutes} min read</span>
            <span className="post-title">{post.title}</span>
            <span className="post-ex">{post.excerpt}</span>
          </a>
        ))}
      </div>
    </>
  )
}

/** UK: when does MTD for Income Tax apply? Based on GOV.UK thresholds (£50k → Apr 2026, £30k → Apr 2027, £20k → Apr 2028). */
export function MtdChecker() {
  const [v, setV] = useState({ y2425: '', y2526: '', y2627: '' })
  const n = (s: string) => Number(s.replace(/[^\d.]/g, '')) || 0
  const steps: [keyof typeof v, string, number, string][] = [
    ['y2425', '2024 to 2025', 50000, '6 April 2026'],
    ['y2526', '2025 to 2026', 30000, '6 April 2027'],
    ['y2627', '2026 to 2027', 20000, '6 April 2028'],
  ]
  const filled = Object.values(v).some(Boolean)
  const hit = steps.find(([k, , t]) => n(v[k]) > t)
  return (
    <div className="mtd">
      <p style={{ margin: 0, color: 'var(--body)' }}>Enter gross qualifying income (self-employment turnover plus property income, before expenses) for each tax year you know.</p>
      {steps.map(([k, label, t]) => (
        <label key={k} className="field">{label} tax year <span style={{ fontWeight: 400, color: 'var(--muted)' }}>(threshold £{t.toLocaleString('en-GB')})</span>
          <span className="money">£<input inputMode="numeric" value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} placeholder="e.g. 42,000" /></span>
        </label>
      ))}
      <div className="mtd-result" aria-live="polite">
        {!filled ? 'Enter at least one year to see the result.'
          : hit ? <>MTD for Income Tax applies from <b>{hit[3]}</b> (income over £{hit[2].toLocaleString('en-GB')} in {hit[1]}). Digital records and quarterly updates start then.</>
          : <>Based on these figures, MTD for Income Tax does not apply yet. Check again each year.</>}
        <p style={{ margin: '10px 0 0', fontSize: 13, color: 'var(--mist)' }}>A guide only. Some people are exempt, and HMRC writes to confirm start dates. Use HMRC’s official checker for a final answer.</p>
      </div>
    </div>
  )
}

/** Card grids: the last card you pointed at (or tabbed to) stays highlighted after the mouse leaves */
export function HoverMemory() {
  // Card groups where the last card pointed at stays highlighted after the mouse leaves.
  const GROUPS: [string, string][] = [['.markets', '.market'], ['.steps', 'li'], ['.memory', '.card']]
  useEffect(() => {
    const mark = (e: Event) => {
      const el = e.target as HTMLElement | null
      for (const [g, item] of GROUPS) {
        const card = el?.closest?.(`${g} ${item}`) as HTMLElement | null
        if (!card) continue
        const grid = card.closest(g)!
        grid.querySelectorAll('.is-active').forEach((x) => x !== card && x.classList.remove('is-active'))
        card.classList.add('is-active')
        grid.classList.add('has-active')
        return
      }
    }
    document.addEventListener('mouseover', mark)
    document.addEventListener('focusin', mark)
    return () => { document.removeEventListener('mouseover', mark); document.removeEventListener('focusin', mark) }
  }, [])
  return null
}

/** "Work this team handles": each item opens a pop-up with its description. */
export function WorkList({ items, descriptions, team }: { items: string[]; descriptions: Record<string, string>; team: string }) {
  const [open, setOpen] = useState<string | null>(null)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])
  return (
    <>
      <ul className="ticks work-list">
        {items.map((w) => (
          <li key={w}>
            {descriptions[w]
              ? <button type="button" className="work-btn" aria-haspopup="dialog" onClick={() => setOpen(w)}>{w}<span aria-hidden="true">+</span></button>
              : w}
          </li>
        ))}
      </ul>
      {open && (
        <div className="work-pop" role="presentation" onClick={() => setOpen(null)}>
          <div role="dialog" aria-modal="true" aria-labelledby="work-pop-title" className="work-card" onClick={(e) => e.stopPropagation()}>
            <p className="eyebrow" style={{ margin: 0 }}>{team}</p>
            <h3 id="work-pop-title">{open}</h3>
            <p>{descriptions[open]}</p>
            <p style={{ fontSize: 14, color: 'var(--muted)' }}>Every file is prepared by our team and checked by a senior reviewer before it reaches you.</p>
            <button type="button" className="btn btn-navy" autoFocus onClick={() => setOpen(null)}>Close</button>
          </div>
        </div>
      )}
    </>
  )
}
