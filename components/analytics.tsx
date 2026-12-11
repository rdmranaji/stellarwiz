'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { CLARITY_ID, CONSENT_KEY, siteCountry, track } from '@/lib/track'

const getConsent = () => { try { return localStorage.getItem(CONSENT_KEY) } catch { return null } }

/** Load Microsoft Clarity (heatmaps + recordings) once, only after consent */
function loadClarity() {
  if (!CLARITY_ID || window.clarity) return
  /* eslint-disable */
  ;(function (c: any, l: Document, a: string, r: string, i: string) {
    c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments) }
    const t = l.createElement(r) as HTMLScriptElement; t.async = true; t.src = 'https://www.clarity.ms/tag/' + i
    const y = l.getElementsByTagName(r)[0]; y.parentNode!.insertBefore(t, y)
  })(window, document, 'clarity', 'script', CLARITY_ID)
  /* eslint-enable */
  const w: Window = window
  w.clarity?.('consent')
  w.clarity?.('set', 'site_country', siteCountry())
}

function applyConsent(granted: boolean) {
  window.gtag?.('consent', 'update', { analytics_storage: granted ? 'granted' : 'denied' })
  if (granted) loadClarity()
}

/** Cookie banner: Accept / Reject. Analytics and Clarity only run after "Accept". */
export function ConsentBanner() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const c = getConsent()
    if (c === 'granted') loadClarity()
    if (!c) setOpen(true)
    const reopen = () => setOpen(true)
    window.addEventListener('sw:cookie-settings', reopen)
    return () => window.removeEventListener('sw:cookie-settings', reopen)
  }, [])
  const choose = (granted: boolean) => {
    try { localStorage.setItem(CONSENT_KEY, granted ? 'granted' : 'denied') } catch { /* private mode */ }
    applyConsent(granted)
    if (granted) track('cookie_consent', { choice: 'accept' })
    setOpen(false)
  }
  if (!open) return null
  return (
    <div className="consent" role="dialog" aria-label="Cookie choices" aria-live="polite">
      <p>
        We use cookies to see how visitors use this site (Google Analytics and Microsoft Clarity) so we can improve it. They only run if you accept.{' '}
        <a href="/cookies/">Cookie policy</a>
      </p>
      <div className="consent-btns">
        <button type="button" className="btn btn-ghost-dark" onClick={() => choose(false)}>Reject</button>
        <button type="button" className="btn btn-navy" onClick={() => choose(true)}>Accept</button>
      </div>
    </div>
  )
}

/** Footer link that reopens the banner */
export function CookieSettingsLink() {
  return <button type="button" className="linklike" onClick={() => window.dispatchEvent(new Event('sw:cookie-settings'))}>Cookie settings</button>
}

const SOCIAL = /linkedin\.com|x\.com|twitter\.com|facebook\.com|instagram\.com/

function sectionOf(el: Element) {
  if (el.closest('.topbar')) return 'top_bar'
  const s = el.closest('section, header, footer, nav, aside, [role=dialog], .floaters, .consent')
  if (!s) return 'page'
  if (s.matches('footer')) return 'footer'
  if (s.matches('header, nav') && !s.closest('main')) return 'header'
  if (s.matches('.floaters')) return 'floating_bar'
  const label = s.getAttribute('aria-label') || s.id || s.querySelector('h1, h2')?.textContent || s.className.toString().split(' ')[0]
  return (label || 'section').trim().slice(0, 60)
}

function textOf(el: Element) {
  return ((el as HTMLElement).innerText || el.getAttribute('aria-label') || el.getAttribute('title') || '').replace(/\s+/g, ' ').trim().slice(0, 80)
}

/**
 * Site-wide tracking: every link and button click (with its text and section), plus named key events,
 * scroll depth, form starts, quote steps, FAQ opens, carousel swipes and pop-ups.
 * Page views (including in-app page changes) come from GA4 enhanced measurement.
 */
export function Tracker() {
  const pathname = usePathname()
  useEffect(() => {
    const country = siteCountry()

    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element)?.closest('a, button, summary, [role=button], label.opt')
      if (!el) return
      const a = el.closest('a') as HTMLAnchorElement | null
      const href = a?.getAttribute('href') || ''
      const text = textOf(el)
      const section = sectionOf(el)
      const base = { element_text: text, section, link_url: href || undefined, site_country: country }
      track('click_element', { ...base, element_type: el.tagName.toLowerCase(), element_class: (el.getAttribute('class') || '').split(' ')[0] || undefined })

      if (href.includes('wa.me/')) track('whatsapp_click', base)
      else if (href.startsWith('mailto:')) track('email_click', { ...base, email: href.slice(7) })
      else if (href.startsWith('tel:')) track('phone_click', { ...base, phone: href.slice(4) })
      else if (href.includes('trial=1')) track('free_trial_click', base)
      else if (href.includes('#book')) track('consultation_click', base)
      else if (href.includes('job=1')) track('per_job_quote_click', base)
      else if (/\/contact\/?($|[?#])/.test(href)) track('contact_click', base)
      else if (/\/pricing\/?($|[?#])/.test(href)) track('pricing_click', base)
      else if (SOCIAL.test(href)) track('social_click', { ...base, network: href.match(SOCIAL)?.[0] })
      else if (href.includes('share.google') || href.includes('g.page')) track('google_reviews_click', base)

      if (el.closest('.picker') && a) track('country_switch', { ...base, to_country: siteCountry(new URL(a.href).pathname) })
      if (el.matches('.mnav summary')) track('menu_open', base)
      if (el.matches('.work-btn')) track('service_detail_open', { ...base, service: text.replace(/\s*\+$/, '') })
      if (el.matches('.calc .toggle')) track('price_builder_select', { ...base, option: text })
      if (el.matches('.scope summary, details > summary') && !el.closest('.faq') && !el.matches('.mnav summary') && !el.closest('.picker')) track('expand_section', base)
    }

    // FAQ opens
    const onToggle = (e: Event) => {
      const d = e.target as HTMLDetailsElement
      if (d.tagName === 'DETAILS' && d.open && d.closest('.faq')) track('faq_open', { question: textOf(d.querySelector('summary') || d), site_country: country })
    }

    // Form start (first field touched) and quote checklist steps
    const started = new WeakSet<Element>()
    const onFocus = (e: FocusEvent) => {
      const f = (e.target as Element)?.closest('form')
      if (f && !started.has(f)) { started.add(f); track('lead_form_start', { form: formName(f), site_country: country }) }
    }
    const stepsDone = new Set<string>()
    const onChange = (e: Event) => {
      const t = e.target as HTMLInputElement
      const fs = t.closest('fieldset')
      const f = t.closest('form')
      if (fs && f && formName(f) === 'quote') {
        const step = (fs.querySelector('legend')?.textContent || '').trim().slice(0, 60)
        if (step && !stepsDone.has(step)) { stepsDone.add(step); track('quote_step', { step, answer: t.type === 'checkbox' || t.type === 'radio' ? t.value : undefined, site_country: country }) }
      }
    }

    // Scroll depth 25/50/75/100
    const marks = new Set<number>()
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight
      if (h <= 0) return
      const pct = (scrollY / h) * 100
      for (const m of [25, 50, 75, 100]) if (pct >= m - 1 && !marks.has(m)) { marks.add(m); track('scroll_depth', { percent: m, site_country: country }) }
    }

    // Swipe rows on phones
    const swiped = new WeakSet<Element>()
    const onRowScroll = (e: Event) => {
      const el = e.target as Element
      if (el instanceof Element && el.matches('.markets, .svc-grid, .leader-grid, .cases') && !swiped.has(el)) {
        swiped.add(el); track('carousel_swipe', { section: sectionOf(el), site_country: country })
      }
    }

    // Copying the email address or phone number
    const onCopy = () => {
      const s = String(document.getSelection() || '')
      if (/@stellarwiz\.com|\+?\d[\d\s]{8,}/.test(s)) track('contact_copy', { text: s.slice(0, 60), site_country: country })
    }

    document.addEventListener('click', onClick, true)
    document.addEventListener('toggle', onToggle, true)
    document.addEventListener('focusin', onFocus)
    document.addEventListener('change', onChange)
    document.addEventListener('scroll', onRowScroll, true)
    document.addEventListener('copy', onCopy)
    addEventListener('scroll', onScroll, { passive: true })
    return () => {
      document.removeEventListener('click', onClick, true)
      document.removeEventListener('toggle', onToggle, true)
      document.removeEventListener('focusin', onFocus)
      document.removeEventListener('change', onChange)
      document.removeEventListener('scroll', onRowScroll, true)
      document.removeEventListener('copy', onCopy)
      removeEventListener('scroll', onScroll)
    }
  }, [pathname])
  return null
}

/** Which form this is, for event labels */
export function formName(f: Element) {
  return f.getAttribute('data-form') || (f.querySelector('[name=slot]') ? 'consultation' : f.querySelector('fieldset') ? 'quote' : 'enquiry')
}
