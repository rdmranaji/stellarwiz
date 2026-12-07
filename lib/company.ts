// Company facts from stellarwiz.com (live site, Dec 2026) and Malhar Dalwadi's website brief.

import { hasVat, type CountryCode } from './countries'

export type Person = {
  name: string
  role: string
  /** Photo on the current WordPress site. Copy these into /public/team before stellarwiz.com moves to the new site. */
  photo: string
  credentials: string[]
  summary: string
  focus: string
}

export const TEAM: Person[] = [
  {
    name: 'CMA Malhar Dalwadi',
    role: 'Founder & Director',
    photo: 'https://stellarwiz.com/wp-content/uploads/2023/11/Malhar-Dalwadi.jpg',
    credentials: ['ACMA, CGMA (CIMA, UK)', 'Affiliate, CIPFA (UK)', 'FCMA (ICMAI)', 'MBA Finance', 'SAP FI-CO'],
    summary: 'Third-generation cost and management accountant with 10+ years in practice. Youngest-ever Chairman of the ICMAI Ahmedabad Chapter (2021–23).',
    focus: 'Cost accounting, MIS, budgeting, audit, GST advisory',
  },
  {
    name: 'CA Shuchi Dalwadi',
    role: 'Director',
    photo: 'https://stellarwiz.com/wp-content/uploads/2023/11/Suchi-Dalwadi.jpg',
    credentials: ['Chartered Accountant', 'Company Secretary (Executive)'],
    summary: 'Thirteen years in practice, specialising in outsourced audit and assurance for UK firms.',
    focus: 'Audit and assurance, financial reporting, risk, compliance, internal controls',
  },
  {
    name: 'CMA Ashwin Dalwadi',
    role: 'Strategic Advisor',
    photo: 'https://stellarwiz.com/wp-content/uploads/2023/11/Ashwinbhai-1.jpg',
    credentials: ['FCMA (ICMAI)', 'B.Sc.', 'President, ICMAI 2023–24'],
    summary: '30+ years in cost accountancy and general management. ICMAI President 2023–24 and first chair of its Cost Accounting Standards Board.',
    focus: 'Management consultancy, cost and management systems, process outsourcing',
  },
]

export const SERVICE_GROUPS: { title: string; items: string[] }[] = [
  {
    title: 'Finance and accounting services',
    items: [
      'Bookkeeping', 'VAT_OR_TAX', 'Payroll', 'Year-end accounts & corporate tax', 'Accounts payable & receivable',
      'Management accounts', 'Self Assessment returns', 'Audit support', 'Company secretarial', 'R&D tax credit claims',
    ],
  },
  {
    title: 'Business growth services',
    items: [
      'Cost management accounting & advisory', 'Power BI consulting', 'Inventory management',
      'Accounting system integration', 'Virtual assistance', 'Fund management',
    ],
  },
]

/** Grouped for the "Our technical expertise" section */
export const SOFTWARE_GROUPS: { title: string; items: string[] }[] = [
  { title: 'Accounting', items: ['Xero', 'QuickBooks Online', 'QuickBooks Desktop', 'Sage', 'Zoho Books', 'FreeAgent', 'KashFlow'] },
  { title: 'Tax & practice', items: ['IRIS', 'TaxCalc', 'CCH', 'CaseWare', 'VT'] },
  { title: 'Payroll', items: ['BrightPay', 'Moneysoft', 'Capium'] },
  { title: 'Reporting', items: ['Power BI', 'Excel'] },
]

export const SOFTWARE = [
  'Xero', 'QuickBooks Online', 'QuickBooks Desktop', 'Sage', 'Zoho Books', 'FreeAgent', 'IRIS', 'CCH', 'CaseWare',
  'TaxCalc', 'BrightPay', 'Moneysoft', 'Capium', 'KashFlow', 'VT', 'Power BI',
]

export const SECURITY_CONTROLS = [
  'ISO 27001 certified information security management (BSI)',
  'Firewalls at the network boundary and VPN access',
  'Encrypted data and data-loss prevention',
  'Round-the-clock antivirus protection',
  'Dedicated, secured domain servers',
  'Staff need authorisation before they can access client data',
  'External email and personal cloud storage blocked',
  'USB drives, removable media and printers disabled on workstations',
  'All staff online activity logged',
  '24/7 CCTV across the office',
  'File transfers only through GDPR-compliant services',
  'NDA signed before any work starts',
]

export const ENGAGEMENT_MODELS = [
  ['Dedicated resource', 'A full-time accountant working only for your firm, about 160 hours a month.'],
  ['Fixed hours', 'An agreed block of hours each month (part-time is about 80), with regular timesheets.'],
  ['Per hour', 'Pay only for the hours you use, ideal for overflow and busy season.'],
  ['Job-based', 'Send a single job, such as a set of year-end accounts or a catch-up, and get a fixed quote after we review the scope.'],
  ['Direct for businesses', 'Owner-managed businesses, SMEs and start-ups can hand us their bookkeeping, payroll and VAT_OR_TAX_LC directly, on a fixed monthly package.'],
] as const

/** Swap the VAT placeholder for local wording: "VAT returns" in the UK and UAE, "Tax returns" elsewhere */
export function localise(text: string, code?: CountryCode) {
  return text.replace('VAT_OR_TAX_LC', hasVat(code) ? 'VAT returns' : 'tax returns').replace('VAT_OR_TAX', hasVat(code) ? 'VAT returns' : 'Tax returns')
}
