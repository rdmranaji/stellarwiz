import { COUNTRIES, getCountry, type CountryCode } from './countries'
import { RATES } from './pages'

// "Hire an offshore <role>" pages: one per role per country, each owning a local keyword.

export type RoleKey = 'bookkeeper' | 'accountant' | 'tax' | 'payroll' | 'audit' | 'va'

type RoleDef = {
  key: RoleKey
  slug: (c: CountryCode) => string
  title: (c: CountryCode) => string
  rateId?: string
  intro: string
  tasks: (c: CountryCode) => string[]
  skills: (c: CountryCode) => string[]
}

const TAX_TITLE = (c: CountryCode) => (c === 'us' || c === 'ca' ? 'tax preparer' : 'tax accountant')

const BOOK_SOFT: Record<CountryCode, string[]> = {
  uk: ['Xero', 'QuickBooks', 'Sage', 'FreeAgent', 'Dext'], us: ['QuickBooks Online', 'QuickBooks Desktop', 'Xero', 'Bill.com'],
  ca: ['QuickBooks Online', 'Xero', 'Sage 50'], au: ['Xero', 'MYOB', 'QuickBooks'], nz: ['Xero', 'MYOB'],
  eu: ['Xero', 'Exact', 'SAP Business One', 'Zoho Books'], hk: ['Xero', 'QuickBooks', 'Sage'], ae: ['Zoho Books', 'Xero', 'QuickBooks', 'Tally'],
}
const INDIRECT: Record<CountryCode, string> = {
  uk: 'VAT returns under Making Tax Digital', us: 'sales and use tax reconciliations', ca: 'GST/HST returns', au: 'BAS and IAS',
  nz: 'GST returns', eu: 'VAT returns', hk: 'audit-ready schedules for the annual statutory audit', ae: 'VAT returns for the FTA',
}
const TAX_TASKS: Record<CountryCode, string[]> = {
  uk: ['Self Assessment (SA100) returns', 'Corporation tax computations (CT600)', 'Partnership returns', 'MTD for Income Tax quarterly updates'],
  us: ['1040 individual returns', '1120, 1120-S and 1065 business returns', 'State returns', 'Workpapers for reviewer sign-off'],
  ca: ['T1 personal returns', 'T2 corporate returns', 'GST/HST returns', 'T4 and T5 slips'],
  au: ['Individual tax returns', 'Company and trust returns', 'BAS and IAS', 'SMSF annual returns'],
  nz: ['IR3 and IR4 returns', 'GST returns', 'Provisional tax workings'],
  eu: ['VAT returns', 'Corporate tax workings for your local adviser', 'Payroll tax reports'],
  hk: ['Profits tax computations (BIR51 / BIR52)', 'Employer’s returns (IR56B)', 'Salaries tax workings'],
  ae: ['VAT returns', 'Corporate tax computations', 'Tax-ready financial statements'],
}
const PAYROLL_TASKS: Record<CountryCode, string[]> = {
  uk: ['Weekly and monthly pay runs', 'RTI submissions (FPS and EPS)', 'Auto-enrolment pension figures', 'P60s and P11Ds'],
  us: ['Weekly, biweekly and monthly pay runs', 'Payroll tax reconciliations', 'W-2 and 1099 preparation', 'Payroll journals'],
  ca: ['Pay runs and source deductions', 'T4 slips', 'Records of employment (ROE)', 'Payroll journals'],
  au: ['Pay runs and Single Touch Payroll', 'Superannuation reconciliations', 'Leave accruals', 'Payroll journals'],
  nz: ['Pay runs and payday filing', 'KiwiSaver deductions', 'Holiday pay calculations', 'Payroll journals'],
  eu: ['Monthly pay runs', 'Payroll reports for local filing', 'Leave and benefits tracking', 'Payroll journals'],
  hk: ['Monthly pay runs', 'MPF contribution calculations', 'Employer’s returns (IR56B)', 'Payroll journals'],
  ae: ['Monthly pay runs', 'WPS salary files', 'Leave and end-of-service gratuity', 'Payroll journals'],
}

export const ROLES: RoleDef[] = [
  {
    key: 'bookkeeper', rateId: 'bk', slug: () => 'offshore-bookkeeper', title: () => 'bookkeeper',
    intro: 'A dedicated bookkeeper who keeps your clients’ books current every month, in your software, with a senior reviewer checking the work.',
    tasks: (c) => ['Transaction coding and bank reconciliations', 'Accounts payable and receivable', `${INDIRECT[c].charAt(0).toUpperCase()}${INDIRECT[c].slice(1)}`, 'Month-end close and management packs', 'Catch-up and clean-up bookkeeping'],
    skills: (c) => BOOK_SOFT[c],
  },
  {
    key: 'accountant', rateId: 'sa', slug: () => 'offshore-accountant', title: () => 'accountant',
    intro: 'A qualified accountant for year-end accounts, management reporting and the work your seniors don’t have time for.',
    tasks: (c) => ['Year-end financial statements', 'Management accounts and variance analysis', 'Working papers to your template', 'Fixed asset and accrual schedules', c === 'hk' ? 'Draft accounts for the statutory audit' : 'Review-ready files for partner sign-off'],
    skills: (c) => [...BOOK_SOFT[c].slice(0, 3), 'Excel', 'Power BI'],
  },
  {
    key: 'tax', rateId: 'tp', slug: (c) => `offshore-${TAX_TITLE(c).replace(' ', '-')}`, title: TAX_TITLE,
    intro: 'A trained tax professional who prepares returns in your tax software, to your local rules, ready for your review and filing.',
    tasks: (c) => TAX_TASKS[c],
    skills: (c) => (c === 'uk' ? ['TaxCalc', 'IRIS', 'CCH'] : c === 'us' ? ['UltraTax, Lacerte, Drake or ProConnect (your choice)'] : ['Your tax software', 'Excel']),
  },
  {
    key: 'payroll', slug: () => 'offshore-payroll-specialist', title: () => 'payroll specialist',
    intro: 'A payroll specialist who runs every pay cycle in your payroll software, with a second person checking each run.',
    tasks: (c) => PAYROLL_TASKS[c],
    skills: (c) => (c === 'uk' ? ['BrightPay', 'Moneysoft', 'Sage Payroll', 'Xero Payroll'] : c === 'au' || c === 'nz' ? ['Xero Payroll', 'MYOB', 'KeyPay'] : ['Your payroll platform', 'Excel']),
  },
  {
    key: 'audit', slug: () => 'offshore-audit-associate', title: () => 'audit associate',
    intro: 'Audit staff who prepare lead schedules, workpapers and documentation to your methodology, led by a chartered accountant.',
    tasks: () => ['Lead schedules and audit workpapers', 'Bank and confirmation reconciliations', 'Draft financial statements', 'Internal controls testing documentation', 'File assembly for reviewer sign-off'],
    skills: () => ['CaseWare', 'CCH', 'Excel', 'Your audit methodology'],
  },
  {
    key: 'va', slug: () => 'virtual-assistant-for-accountants', title: () => 'virtual assistant for accountants',
    intro: 'An admin and practice-support assistant so your qualified staff stop doing data chasing, scheduling and client admin.',
    tasks: () => ['Client document chasing and onboarding', 'Practice management updates', 'Scheduling, inbox and calendar support', 'Data entry and receipt processing', 'Report formatting'],
    skills: () => ['Karbon, TaxDome or your practice software', 'Microsoft 365 / Google Workspace', 'Dext'],
  },
]

export function getRoleBySlug(c: CountryCode, slug: string) {
  return ROLES.find((r) => r.slug(c) === slug)
}

export function roleRate(c: CountryCode, r: RoleDef) {
  return r.rateId ? RATES[c].find((x) => x.id === r.rateId)?.hourly ?? null : null
}

export function hireParams() {
  return COUNTRIES.flatMap((c) => ROLES.map((r) => ({ country: c.code, role: r.slug(c.code) })))
}

export function roleAlternates(key: RoleKey, abs: (p: string) => string) {
  const languages: Record<string, string> = {}
  for (const c of COUNTRIES) languages[c.hreflang] = abs(`/${c.code}/hire/${ROLES.find((r) => r.key === key)!.slug(c.code)}/`)
  return languages
}

export function countryPhrase(c: CountryCode) {
  const k = getCountry(c)!
  return c === 'eu' ? 'European' : c === 'us' ? 'US' : c === 'uk' ? 'UK' : c === 'ae' ? 'UAE' : k.name
}
