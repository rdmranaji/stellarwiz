// Company facts from stellarwiz.com (live site, Dec 2026) and Malhar Dalwadi's website brief.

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
    summary: 'More than ten years in practice and the third generation of his family in cost and management accounting. He was the youngest Chairman of the ICMAI Ahmedabad Chapter (2021–23) and has served on ICMAI’s Western India Regional Council professional development committee.',
    focus: 'Cost accounting, MIS, budgeting, audit, GST advisory',
  },
  {
    name: 'CA Suraj Jain',
    role: 'Co-Founder',
    photo: 'https://stellarwiz.com/wp-content/uploads/2023/11/Suraj-Jain.jpg',
    credentials: ['FCA (ICAI)', 'DISA (ICAI)', 'Forensic Accounting & Fraud Detection (ICAI)', 'Qualified Independent Director'],
    summary: 'More than eight years in tax, audit and advisory for individuals, partnerships, companies and public bodies, with clients in the UK, US and India.',
    focus: 'Tax, audit, advisory',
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
    summary: 'More than three decades in cost accountancy and general management. President of the Institute of Cost Accountants of India for 2023–24, a former member of its Central Council, and chair of its first Cost Accounting Standards Board.',
    focus: 'Management consultancy, cost and management systems, process outsourcing',
  },
]

export const SERVICE_GROUPS: { title: string; items: string[] }[] = [
  {
    title: 'Accounting services',
    items: [
      'Bookkeeping', 'VAT returns', 'Payroll', 'Year-end accounts & corporate tax', 'Accounts payable & receivable',
      'Management accounts', 'Self Assessment returns', 'Audit support', 'Company secretarial',
    ],
  },
  {
    title: 'Business growth services',
    items: [
      'Cost management accounting & advisory', 'R&D tax credit claims', 'Power BI consulting', 'Inventory management',
      'Accounting system integration', 'Virtual assistance', 'Fund management',
    ],
  },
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
  ['Per job', 'Send the job, get a quick estimate and a fixed quote after we review the scope.'],
] as const
