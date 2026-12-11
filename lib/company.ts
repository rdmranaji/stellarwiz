// Company facts from stellarwiz.com (live site, Dec 2026) and Malhar Dalwadi's website brief.

import { hasVat, type CountryCode } from './countries'

export type Person = {
  slug: string
  linkedin: string
  /** Full story for the profile page, in short paragraphs */
  story: string[]
  expertise: string[]
  milestones: string[]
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
    slug: 'malhar-dalwadi',
    // Old-site URL did not open (10 Dec). Add Malhar's correct LinkedIn URL here; the button shows again automatically.
    linkedin: 'https://www.linkedin.com/in/malhar-dalwadi-cma-51b6a2127/',
    story: [
      'Malhar founded Stellarwiz to give accounting firms the kind of reliable, reviewed support he would want for his own clients. He is the third generation of his family in cost and management accounting, and has more than 15 years of professional experience.',
      'He is an associate member of CIMA (UK) with the CGMA designation, an affiliate of CIPFA (UK) and a Fellow of the Institute of Cost Accountants of India. He also holds an MBA in Finance and certifications in SAP FI-CO, GST, information systems security audit (DISSA) and forensic audit (DFA).',
      'His work spans cost accounting, books of accounts, MIS, audit, budgeting, cost accounting system implementation and GST advisory, including liaison with India’s National Pharmaceutical Pricing Authority. He is comfortable across modern accounting software and cloud platforms.',
      'Within ICMAI he has served since 2012, became the youngest Chairman of its Ahmedabad Chapter (2021–23), chaired two of the chapter’s committees, and is a Co-Opted Member of the Western India Regional Council (WIRC) committee for 2023–27.',
    ],
    expertise: ['Cost and management accounting', 'MIS and budgeting', 'Audit', 'Cost accounting system implementation', 'GST advisory', 'Accounting software and cloud platforms'],
    milestones: ['Member of ICMAI since 2012', 'Youngest Chairman, ICMAI Ahmedabad Chapter (2021–23)', 'Co-Opted Member of WIRC Committee (2023–27)', 'Founder, Stellarwiz (2023)'],
    name: 'CMA Malhar Dalwadi',
    role: 'Founder & Director',
    photo: '/team/malhar-dalwadi.jpg',
    credentials: ['ACMA, CGMA (CIMA, UK)', 'Affiliate, CIPFA (UK)', 'FCMA (ICMAI)', 'MBA Finance', 'SAP FI-CO'],
    summary: 'Third-generation cost and management accountant with 15+ years of professional experience. Youngest-ever Chairman of the ICMAI Ahmedabad Chapter (2021–23).',
    focus: 'Cost accounting, MIS, budgeting, audit, GST advisory',
  },
  {
    slug: 'shuchi-dalwadi',
    linkedin: 'https://www.linkedin.com/in/shuchi-dalwadi-ca-36aa43298/',
    story: [
      'Shuchi leads audit and assurance at Stellarwiz. She is a Chartered Accountant and an Executive of the Company Secretary programme, with 13 years of professional experience.',
      'Her speciality is outsourced audit and assurance, particularly for UK firms. She has delivered audit work for clients around the world across many industries.',
      'She focuses on financial audit, financial reporting, risk management and compliance, with a sharp eye for internal control weaknesses and a firm commitment to ethical standards. That discipline shapes how every Stellarwiz file is reviewed.',
    ],
    expertise: ['Financial audit', 'Financial reporting', 'Risk management', 'Compliance', 'Internal control assessment'],
    milestones: ['Chartered Accountant (ICAI)', 'Company Secretary (Executive)', '13 years in practice', 'Outsourced audit for UK firms'],
    name: 'CA Shuchi Dalwadi',
    role: 'Director',
    photo: '/team/shuchi-dalwadi.jpg',
    credentials: ['Chartered Accountant', 'Company Secretary (Executive)'],
    summary: 'Thirteen years in practice, specialising in outsourced audit and assurance for UK firms.',
    focus: 'Audit and assurance, financial reporting, risk, compliance, internal controls',
  },
  {
    slug: 'ashwin-dalwadi',
    linkedin: 'https://www.linkedin.com/in/ashwin-dalwadi-9574b712',
    story: [
      'Ashwin brings more than 45 years of global experience in cost accountancy and general management to Stellarwiz as its Strategic Advisor.',
      'A science graduate and Fellow of the Institute of Cost Accountants of India, he has been associated with ICMAI since 1990. He served as the Institute’s President for 2023–24 and chaired its first Cost Accounting Standards Board. He is currently a member of the ICMAI Central Council for 2023–27, having also served on the Council in 2007–11 and 2019–23.',
      'His work has focused on outsourced consulting, accounting and process outsourcing, MIS and management consultancy. He has led global task forces and guided the implementation of cost and management systems for many organisations.',
      'He also works with industry bodies including IDMA Gujarat, GSIF and the CII Gujarat chapter.',
    ],
    expertise: ['Accounting and process outsourcing', 'Management consultancy', 'Cost and management systems', 'MIS', 'Global task force leadership'],
    milestones: ['Associated with ICMAI since 1990', 'ICMAI Central Council (2007–11, 2019–23, 2023–27)', 'First Chair, ICMAI Cost Accounting Standards Board', 'Past President, ICMAI (2023–24)'],
    name: 'CMA Ashwin Dalwadi',
    role: 'Strategic Advisor',
    photo: '/team/ashwin-dalwadi.jpg',
    credentials: ['FCMA (ICMAI)', 'B.Sc.', 'Past President, ICMAI (2023–24)'],
    summary: '45+ years in cost accountancy and general management. Past ICMAI President (2023–24), Central Council member (2023–27) and first chair of its Cost Accounting Standards Board.',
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
      'Accounting system integration', 'Virtual assistance', 'Treasury, Cash Flow & Fund Administration Support',
    ],
  },
]

/** Grouped for the "Our technical expertise" section */
export const SOFTWARE_GROUPS: { title: string; items: string[] }[] = [
  { title: 'Accounting', items: ['Xero', 'QuickBooks Online', 'QuickBooks Desktop', 'Sage', 'Sage 50', 'Sage Intacct', 'Zoho Books', 'FreeAgent', 'KashFlow', 'MYOB', 'ABSS', 'TallyPrime'] },
  { title: 'ERP', items: ['NetSuite', 'SAP', 'Microsoft Dynamics 365', 'Odoo'] },
  { title: 'Tax & practice', items: ['IRIS', 'TaxCalc', 'CCH', 'Caseware', 'VT', 'Drake Tax', 'UltraTax CS', 'Lacerte', 'ProSeries', 'TaxCycle', 'Taxprep', 'ProFile'] },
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
