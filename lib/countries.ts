// Country sections of the site. Every visitor is routed to one of these folders.
// Order = market priority (UK first).

export type CountryCode = 'uk' | 'us' | 'ca' | 'au' | 'nz' | 'eu' | 'hk' | 'ae'

export type Country = {
  code: CountryCode
  name: string
  shortName: string
  hreflang: string
  currency: string
  currencySymbol: string
  /** Phone shown in this section. null = not supplied yet, falls back to the UK number. */
  phone: string | null
  whatsapp: string
  /** ISO country codes (from the CDN IP header) that route to this folder */
  ipCountries: string[]
  /** Local services shown on cards and in the hero */
  focus: string
}

/** flag file in /public/flags (flag-icons, MIT) */
export const FLAG: Record<CountryCode, string> = { uk: 'gb', us: 'us', ca: 'ca', au: 'au', nz: 'nz', eu: 'eu', hk: 'hk', ae: 'ae' }

export const UK_PHONE = '+44 7822 030667'
export const UK_WHATSAPP = '+44 7822 030667'
export const INDIA_PHONE = '+91 91572 48585'
export const EMAIL = 'sales@stellarwiz.com'

const EU_COUNTRIES = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT',
  'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'NO', 'IS', 'LI', 'CH',
]

export const COUNTRIES: Country[] = [
  {
    code: 'uk', name: 'United Kingdom', shortName: 'UK', hreflang: 'en-GB', currency: 'GBP', currencySymbol: '£',
    phone: UK_PHONE, whatsapp: UK_WHATSAPP, ipCountries: ['GB', 'IM', 'JE', 'GG'],
    focus: 'Year-end accounts · VAT & MTD · Self Assessment · Payroll',
  },
  {
    code: 'us', name: 'United States', shortName: 'US', hreflang: 'en-US', currency: 'USD', currencySymbol: '$',
    phone: null, whatsapp: UK_WHATSAPP, ipCountries: ['US', 'PR'],
    focus: 'Bookkeeping · 1040 & 1120 prep · Payroll · Sales tax',
  },
  {
    code: 'ca', name: 'Canada', shortName: 'Canada', hreflang: 'en-CA', currency: 'CAD', currencySymbol: 'C$',
    phone: null, whatsapp: UK_WHATSAPP, ipCountries: ['CA'],
    focus: 'GST/HST · T1 & T2 support · Payroll · Year-end',
  },
  {
    code: 'au', name: 'Australia', shortName: 'Australia', hreflang: 'en-AU', currency: 'AUD', currencySymbol: 'A$',
    phone: null, whatsapp: UK_WHATSAPP, ipCountries: ['AU'],
    focus: 'BAS & IAS · SMSF support · Payroll · EOFY',
  },
  {
    code: 'nz', name: 'New Zealand', shortName: 'NZ', hreflang: 'en-NZ', currency: 'NZD', currencySymbol: 'NZ$',
    phone: null, whatsapp: UK_WHATSAPP, ipCountries: ['NZ'],
    focus: 'GST returns · Xero bookkeeping · Annual accounts',
  },
  {
    code: 'eu', name: 'Europe', shortName: 'Europe', hreflang: 'en', currency: 'EUR', currencySymbol: '€',
    phone: null, whatsapp: UK_WHATSAPP, ipCountries: EU_COUNTRIES,
    focus: 'VAT compliance · GDPR-first bookkeeping · Reporting',
  },
  {
    code: 'hk', name: 'Hong Kong', shortName: 'Hong Kong', hreflang: 'en-HK', currency: 'HKD', currencySymbol: 'HK$',
    phone: null, whatsapp: UK_WHATSAPP, ipCountries: ['HK', 'MO'],
    focus: 'Bookkeeping · Profits tax · Audit support · MPF payroll',
  },
  {
    code: 'ae', name: 'United Arab Emirates', shortName: 'UAE', hreflang: 'en-AE', currency: 'AED', currencySymbol: 'AED ',
    phone: null, whatsapp: UK_WHATSAPP, ipCountries: ['AE'],
    focus: 'VAT · Corporate tax · Bookkeeping · WPS payroll',
  },
]

export const COUNTRY_CODES = COUNTRIES.map((c) => c.code)

export function getCountry(code: string): Country | undefined {
  return COUNTRIES.find((c) => c.code === code)
}

export function countryFromIp(iso: string | null | undefined): CountryCode | null {
  if (!iso) return null
  const up = iso.toUpperCase()
  return COUNTRIES.find((c) => c.ipCountries.includes(up))?.code ?? null
}

/** VAT is the right word only in the UK and UAE; elsewhere we say tax returns */
export function hasVat(code?: CountryCode) {
  return code === 'uk' || code === 'ae'
}

export function phoneFor(c: Country) {
  return c.phone ?? UK_PHONE
}

export function telHref(n: string) {
  return 'tel:' + n.replace(/[^+\d]/g, '')
}

export function waHref(n: string) {
  return 'https://wa.me/' + n.replace(/\D/g, '')
}
