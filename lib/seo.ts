import type { Metadata } from 'next'
import { COUNTRIES, EMAIL, UK_PHONE, type Country, type CountryCode } from './countries'
import { PAGES, type Faq } from './pages'

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://stellarwiz.com').replace(/\/$/, '')
export const ORG_NAME = 'Stellarwiz Global Solutions Pvt. Ltd.'
export const BRAND = 'Stellarwiz'

/** Path with trailing slash, e.g. p('uk', 'pricing') -> /uk/pricing/ */
export function p(country: CountryCode, ...parts: string[]) {
  const rest = parts.filter(Boolean).join('/')
  return `/${country}/${rest ? rest + '/' : ''}`
}

export const abs = (path: string) => SITE_URL + path

/** Pages that exist in every country folder (same path suffix everywhere) */
export const SHARED_SECTIONS = ['', 'services', 'hire', 'offshoring-compliance', 'choose-an-outsourcing-partner', 'about', 'case-studies', 'contact', 'faq', 'industries', 'data-security', 'blog'] as const

/** hreflang map for a path suffix that exists in every country */
export function sharedAlternates(suffix: string) {
  const languages: Record<string, string> = {}
  for (const c of COUNTRIES) languages[c.hreflang] = abs(p(c.code, suffix))
  if (suffix === '') languages['x-default'] = abs('/')
  return languages
}

/** hreflang map for a country page, linking only to countries that have the same page key */
export function keyAlternates(key: string) {
  const languages: Record<string, string> = {}
  for (const c of COUNTRIES) {
    const match = PAGES[c.code].find((pg) => pg.key === key)
    if (match) languages[c.hreflang] = abs(p(c.code, match.slug))
  }
  return languages
}

export function buildMetadata(opts: {
  title: string
  description: string
  path: string
  languages?: Record<string, string>
  country?: Country
}): Metadata {
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: abs(opts.path), languages: opts.languages },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: abs(opts.path),
      siteName: BRAND,
      images: [{ url: abs('/brand/stellarwiz-logo.png'), width: 800, height: 288, alt: 'Stellarwiz' }],
      type: 'website',
      locale: (opts.country?.hreflang || 'en-GB').replace('-', '_'),
    },
  }
}

// ---------- JSON-LD ----------
export function organizationLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': abs('/#org'),
    name: ORG_NAME,
    alternateName: BRAND,
    url: abs('/'),
    logo: abs('/brand/stellarwiz-logo.png'),
    email: EMAIL,
    telephone: UK_PHONE,
    foundingDate: '2023',
    slogan: 'Global connections, Excellent solutions!',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '11, Ashirwad Complex, B/h. Sardar Patel Seva Samaj, Nr. Mithakhali Six Roads',
      addressLocality: 'Ahmedabad',
      postalCode: '380006',
      addressCountry: 'IN',
    },
    founder: [{ '@type': 'Person', name: 'Malhar Dalwadi', jobTitle: 'Founder & Director', sameAs: ['https://www.linkedin.com/in/malhar-dalwadi-cma-51b6a2127/'] }],
    employee: [{ '@type': 'Person', name: 'Shuchi Dalwadi', jobTitle: 'Director' }, { '@type': 'Person', name: 'Ashwin Dalwadi', jobTitle: 'Strategic Advisor' }],
    hasCredential: ['ISO 9001', 'ISO 27001', 'ACCA Approved Employer – Trainee Development (Gold)'],
    sameAs: [
      'https://www.linkedin.com/company/stellarwiz-global-solutions-ltd/',
      'https://x.com/stellarwiz',
      'https://www.facebook.com/profile.php?id=61558147169222',
      'https://www.instagram.com/stellarwiz/',
    ],
  }
}

export function serviceLd(opts: { name: string; description: string; path: string; country: Country; lowPrice?: number | null }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    url: abs(opts.path),
    provider: { '@id': abs('/#org') },
    areaServed: opts.country.code === 'eu' ? { '@type': 'Place', name: 'Europe' } : { '@type': 'Country', name: opts.country.name },
    serviceType: 'Finance and accounting outsourcing',
    ...(opts.lowPrice
      ? { offers: { '@type': 'Offer', priceCurrency: opts.country.currency, price: opts.lowPrice, unitText: 'HOUR' } }
      : {}),
  }
}

export function faqLd(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
  }
}
