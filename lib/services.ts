import type { CountryCode } from './countries'

// Services per country, from Malhar's "Service for Website.docx" (10 Dec 2026): five numbered teams,
// each with the work it handles and the roles you can hire. Edit SERVICES below to change what a country shows.

export type Category = { no: string; title: string; intro: string; roles: string[]; work: string[]; links: string[] }

const ROLES_ACC = ['Bookkeeper', 'Accountant', 'AP/AR Assistant', 'Senior Accountant', 'Financial Analyst', 'Accounting Manager']
const ROLES_TAX = ['Tax Preparer', 'Tax Accountant', 'Senior Tax Accountant', 'Professional Tax Reviewer']
const ROLES_AUDIT = ['Audit Associate', 'Audit Senior', 'Audit Manager']
const ROLES_PAY = ['Payroll Assistant', 'Payroll Specialist', 'Senior Payroll Accountant']
const GROWTH_WORK = ['Cost management accounting & advisory', 'Power BI consulting', 'Inventory management', 'Accounting system integration', 'Virtual assistance', 'Treasury, Cash Flow & Fund Administration Support']
const ROLES_GROWTH = ['Cost & Management Accountant', 'Power BI Analyst', 'Inventory Management Specialist', 'Accounting Systems Integration Specialist', 'Virtual Assistant', 'Treasury & Working Capital Analyst']

type Plan = { acc: string[]; accRoles: string[]; tax: string[]; audit: string[] | null; pay: string[] }
const SERVICES: Record<CountryCode, Plan> = {
  uk: {
    acc: ['Bookkeeping & reconciliations', 'Accounts payable & receivable', 'Year-end accounts & financial reporting', 'Partnership & LLP accounting', 'Management accounts', 'Virtual CFO services'],
    accRoles: [...ROLES_ACC, 'Virtual CFO'],
    tax: ['VAT & Making Tax Digital (MTD)', 'Corporation Tax & CT600 support', 'Self Assessment & SA100 support', 'Partnership Tax & SA800 support', 'Companies House reporting support', 'Construction Industry Scheme (CIS)', 'R&D tax relief support'],
    audit: ['Audit support'],
    pay: ['Payroll, PAYE, NI & RTI', 'Workplace pension & auto-enrolment', 'P11D & benefits reporting'],
  },
  us: {
    acc: ['Bookkeeping, catch-up & clean-up', 'Bank & credit card reconciliations', 'Accounts payable & receivable', 'Year-end accounts & US GAAP reporting', 'Monthly closing & reconciliations', 'E-commerce accounting', 'Real estate & non-profit accounting', 'Client Accounting Services (CAS)', 'Client advisory & Virtual Controller', 'Virtual CFO services'],
    accRoles: [...ROLES_ACC, 'Virtual Financial Controller', 'Virtual CFO'],
    tax: ['Sales & Use Tax support', 'Individual Tax (Form 1040) support', 'Corporate Tax (Form 1120) support', 'S Corporation Tax (Form 1120-S) support', 'Partnership Tax (Form 1065) & Schedule K-1 support', 'Trust & Estate Tax (Form 1041) support'],
    audit: ['Audit support'],
    pay: ['Payroll & federal/state payroll tax support', 'W-2, W-3 & 1099 reporting support'],
  },
  ca: {
    acc: ['Bookkeeping, catch-up & clean-up', 'Bank & credit card reconciliations', 'Accounts payable & receivable', 'Year-end accounts & financial reporting', 'E-commerce accounting', 'Real estate & non-profit accounting', 'Management accounting & Virtual Controller', 'Virtual CFO services'],
    accRoles: [...ROLES_ACC, 'Virtual Financial Controller', 'Virtual CFO'],
    tax: ['GST/HST, PST, RST & QST support', 'Personal Income Tax (T1) support', 'Corporate Income Tax (T2) support', 'Trust & Estate Accounting (T3)', 'Partnership Accounting (T5013)', 'T5 investment income reporting support'],
    audit: ['Compilation engagement support (CSRS 4200)', 'Review engagement support', 'Audit support'],
    pay: ['Payroll & remittance support', 'CPP, EI, QPP & QPIP support', 'T4, T4A & ROE reporting support'],
  },
  au: {
    acc: ['Bookkeeping & reconciliations', 'Accounts payable & receivable', 'Year-end accounts', 'SMSF accounting support', 'Management accounting', 'Virtual CFO services'],
    accRoles: [...ROLES_ACC, 'Virtual CFO'],
    tax: ['GST, BAS & IAS support', 'Individual tax return support', 'Company, partnership & trust tax support'],
    audit: ['Audit support'],
    pay: ['Payroll, PAYG & STP support', 'Superannuation support'],
  },
  nz: {
    acc: ['Bookkeeping', 'Accounts payable & receivable', 'Year-end accounts', 'Management accounts', 'Virtual CFO services'],
    accRoles: [...ROLES_ACC, 'Virtual CFO'],
    tax: ['GST return support', 'Individual & company income tax support', 'Partnership & trust tax support'],
    audit: null, // "Subject to confirmation" in Malhar's file: hidden until confirmed
    pay: ['Payroll & payday filing support', 'PAYE calculations & reconciliation', 'KiwiSaver support', 'ACC levy accounting support'],
  },
  eu: {
    acc: ['Bookkeeping & reconciliations', 'Accounts payable & receivable', 'Year-end accounts & financial reporting', 'Multi-currency accounting', 'Intercompany accounting', 'Group consolidation support', 'E-commerce accounting', 'Management accounting', 'Virtual CFO services'],
    accRoles: [...ROLES_ACC, 'Virtual CFO'],
    tax: ['VAT compliance support', 'VAT OSS & IOSS support', 'Intrastat & EC Sales List reporting', 'Corporate & personal income tax support', 'E-invoicing support'],
    audit: ['Audit support'],
    pay: ['Payroll & social security support'],
  },
  hk: {
    acc: ['Bookkeeping', 'Accounts payable & receivable', 'Bank & credit card reconciliations', 'HKFRS financial reporting support', 'Management & multi-currency accounting', 'Virtual CFO services'],
    accRoles: [...ROLES_ACC, 'Virtual CFO'],
    tax: ['Profits Tax return support', 'Company secretarial support'],
    audit: ['Audit support'],
    pay: ["Employer's Returns (IR56) support", 'Payroll outsourcing', 'MPF support'],
  },
  ae: {
    acc: ['Bookkeeping', 'Accounts payable & receivable', 'Bank & credit card reconciliations', 'Free Zone accounting', 'IFRS financial reporting support', 'Fixed asset accounting', 'Management accounting', 'Multi-currency & intercompany accounting', 'Virtual CFO services'],
    accRoles: [...ROLES_ACC, 'Virtual CFO'],
    tax: ['UAE VAT support', 'UAE Corporate Tax support'],
    audit: ['Audit support'],
    pay: ['Payroll processing', 'Wages Protection System (WPS) support'],
  },
}

export function categories(c: CountryCode): Category[] {
  const s = SERVICES[c]
  const list: Omit<Category, 'no'>[] = [
    { title: 'Accounting & Advisory', intro: 'Your books, closed on time and reviewed before they reach you.', roles: s.accRoles, work: s.acc, links: ['accounting', 'bookkeeping', 'year-end'] },
    { title: 'Tax & Regulatory Compliance', intro: 'Returns and filings prepared in your software, to your local rules, and checked twice.', roles: ROLES_TAX, work: s.tax, links: ['personal-tax', 'indirect-tax', 'corporate-tax', 'sales-tax', 'smsf'] },
    ...(s.audit ? [{ title: 'Audit & Assurance Support', intro: 'Audit-ready workpapers and support from a team led by a chartered accountant.', roles: ROLES_AUDIT, work: s.audit, links: ['audit'] }] : []),
    { title: 'Payroll & Employment Compliance', intro: 'Accurate payroll every run, with the local filings that go with it.', roles: ROLES_PAY, work: s.pay, links: ['payroll'] },
    { title: 'Business Growth & Specialised Services', intro: 'Extra skills your firm can offer clients without hiring a specialist.', roles: ROLES_GROWTH, work: GROWTH_WORK, links: [] },
  ]
  return list.map((k, i) => ({ ...k, no: String(i + 1).padStart(2, '0') }))
}

/** Quote checklist, question 6: this country's own services (tax and payroll items from SERVICES) */
export function quoteServices(c: CountryCode): string[] {
  const s = SERVICES[c]
  return ['Bookkeeping & reconciliations', 'Accounts payable & receivable', 'Year-end accounts', 'Management accounts', ...s.tax, ...s.pay, ...(s.audit ? ['Audit support'] : []), 'Business growth & specialised services', 'Other']
}

/** Which "Hire an offshore …" page a role chip links to (null = no page yet) */
export function roleKey(role: string): 'bookkeeper' | 'accountant' | 'tax' | 'payroll' | 'audit' | 'va' | null {
  const r = role.toLowerCase()
  if (r.startsWith('bookkeeper')) return 'bookkeeper'
  if (r.includes('tax')) return 'tax'
  if (r.includes('payroll')) return 'payroll'
  if (r.includes('audit')) return 'audit'
  if (r === 'virtual assistant') return 'va'
  if (r === 'accountant' || r === 'senior accountant' || r === 'accounting manager') return 'accountant'
  return null
}

/** Typical work per sector (general accounting practice, used on industry pages) */
export const SECTOR_WORK: Record<string, string[]> = {
  manufacturing: ['Inventory valuation and stock reconciliations', 'Job and product costing', 'Cost of goods sold analysis', 'Fixed asset registers and depreciation'],
  engineering: ['Project and job costing', 'Work-in-progress tracking', 'Time and materials billing', 'R&D claim support'],
  retail: ['Daily sales and POS reconciliations', 'Stock counts and shrinkage reporting', 'Card processor and bank matching', 'Store-level management accounts'],
  wholesale: ['Purchase and sales ledger management', 'Inventory and landed cost tracking', 'Customer credit control', 'Margin analysis by product line'],
  'e-commerce': ['Marketplace payout reconciliations (Amazon, Shopify, eBay)', 'Multi-currency and payment gateway matching', 'Sales tax / VAT by destination', 'Inventory and fulfilment cost tracking'],
  'real-estate': ['Rental income and expense ledgers', 'Service charge and tenant deposit accounting', 'Property-level profit and loss', 'Capital expenditure tracking'],
  construction: ['Job costing and retentions', 'Subcontractor payments and compliance', 'Work-in-progress and stage billing', 'Plant and equipment registers'],
  healthcare: ['Practice income reconciliations', 'Payroll for clinical and support staff', 'Exempt and partially exempt VAT/GST handling', 'Locum and contractor payments'],
  pharmaceuticals: ['Batch and product costing', 'Inventory with expiry tracking', 'Regulatory and grant cost reporting', 'Intercompany reconciliations'],
  hospitality: ['Daily takings and tips reconciliations', 'Food and beverage cost tracking', 'Payroll with variable shifts', 'Site-level management accounts'],
  'it-and-saas': ['Subscription revenue recognition', 'Deferred revenue schedules', 'SaaS metrics: MRR, churn, CAC', 'R&D cost tracking'],
  logistics: ['Fleet and fuel cost tracking', 'Customs and duty reconciliations', 'Customer billing by route or load', 'Driver payroll and expenses'],
  'professional-services': ['Time recording and WIP', 'Client billing and debtor follow-up', 'Partner profit allocations', 'Client account reconciliations'],
}

/** Pop-up description for every item on the Services pages (Stellarwiz prepares; the client's firm reviews, signs and files). */
export const WORK_DESC: Record<string, string> = {
  // Accounting & Advisory
  'Bookkeeping': 'Day-to-day transaction processing and general ledger maintenance in your cloud software, kept current so the numbers are always ready for review.',
  'Bookkeeping & reconciliations': 'Day-to-day transaction processing and general ledger maintenance, plus bank, credit card, loan and control account reconciliations, so the books are always ready for review.',
  'Bookkeeping, catch-up & clean-up': 'Ongoing bookkeeping, plus catch-up work for months or years that fell behind and clean-up of miscoded, duplicated or unreconciled transactions.',
  'Bank & credit card reconciliations': 'Every bank, credit card and payment account matched to the ledger each month, with unexplained items listed for you to query with the client.',
  'Accounts payable & receivable': 'Supplier invoice processing, payment runs and creditor reconciliations; customer invoicing, debtor reconciliations, ageing reports and credit control support.',
  'Monthly closing & reconciliations': 'A month-end close checklist run every month: accruals, prepayments, depreciation and balance sheet reconciliations, finished to an agreed deadline.',
  'Year-end accounts': 'Year-end adjustments, a clean trial balance and draft annual accounts with supporting schedules, ready for your review and sign-off.',
  'Year-end accounts & financial reporting': 'Year-end adjustments and draft annual financial statements under the reporting framework that applies to the client, with full working papers.',
  'Year-end accounts & US GAAP reporting': 'Year-end adjustments and financial statements prepared on a US GAAP (or tax) basis, with supporting schedules for your review.',
  'HKFRS financial reporting support': 'Financial statements and schedules prepared under HKFRS (or HKFRS for Private Entities), ready for the auditor and your sign-off.',
  'IFRS financial reporting support': 'IFRS-aligned financial statements and disclosure schedules, prepared so the audit and the Corporate Tax computation can be built straight from them.',
  'Partnership & LLP accounting': 'Partnership and LLP accounts, partner current and capital accounts, and profit allocations that tie into the partnership tax return.',
  'Management accounts': 'Monthly or quarterly management accounts, budget-versus-actual and cash flow reporting, presented the way your clients read them.',
  'Management accounting': 'Monthly management reporting, budgets, forecasts, cash flow and KPI packs that help owners make decisions, not just meet deadlines.',
  'Management accounting & Virtual Controller': 'Monthly management reporting and controller-level oversight of the close, controls and reconciliations, without a full-time hire.',
  'Management & multi-currency accounting': 'Management reporting for businesses trading in several currencies, with revaluations and FX gains and losses handled correctly.',
  'Multi-currency accounting': 'Foreign currency transactions, bank accounts and revaluations recorded correctly, with realised and unrealised FX gains and losses reported.',
  'Multi-currency & intercompany accounting': 'Multi-currency books and intercompany balances across group entities, recharged, matched and eliminated cleanly.',
  'Intercompany accounting': 'Intercompany recharges, loans and balances recorded and reconciled across entities, so they agree before consolidation.',
  'Group consolidation support': 'Consolidation working papers, intercompany eliminations and group reporting packs for multi-entity clients.',
  'E-commerce accounting': 'Marketplace and payment gateway reconciliations (Amazon, Shopify, Stripe, PayPal and others), fees, refunds and inventory, matched to the bank.',
  'Real estate & non-profit accounting': 'Property-level ledgers, rental income and expenses for real estate clients; fund and grant tracking and restricted income for non-profits.',
  'Client Accounting Services (CAS)': 'The day-to-day work behind your CAS offering, from bookkeeping to monthly reporting, delivered under your firm’s name and standards.',
  'Client advisory & Virtual Controller': 'Controller-level oversight, KPI reporting and analysis your firm can turn into advisory conversations with clients.',
  'Free Zone accounting': 'Bookkeeping and reporting for UAE Free Zone entities, including the records needed for qualifying-income and Corporate Tax positions.',
  'SMSF accounting support': 'SMSF accounting, financial statements and audit-ready working papers, subject to specialist availability.',
  'Fixed asset accounting': 'Fixed asset registers, additions and disposals, depreciation schedules and reconciliation to the ledger.',
  'Virtual CFO services': 'Senior finance support without a full-time CFO: budgets, forecasts, cash flow planning, KPI reporting and board-ready packs.',
  // Tax & Regulatory Compliance: United Kingdom
  'VAT & Making Tax Digital (MTD)': 'VAT reconciliations and return preparation in MTD-compatible software, including partial exemption and flat rate cases, ready for you to submit.',
  'Corporation Tax & CT600 support': 'Corporation Tax computations, capital allowances and CT600 preparation support, tied back to the year-end accounts.',
  'Self Assessment & SA100 support': 'Personal tax return (SA100) preparation support, with income, gains and reliefs organised for your review before filing.',
  'Partnership Tax & SA800 support': 'Partnership return (SA800) preparation support, with partner profit allocations agreed to the accounts.',
  'Companies House reporting support': 'Preparation of accounts and confirmation statement information for Companies House, ready for your approval and filing.',
  'Construction Industry Scheme (CIS)': 'CIS deductions, subcontractor verification records, monthly returns and reconciliations for contractors and subcontractors.',
  'R&D tax relief support': 'Qualifying expenditure analysis and supporting schedules for R&D tax relief claims, for your firm to review and submit.',
  // United States
  'Sales & Use Tax support': 'Sales and use tax calculations, nexus tracking support and return working papers for the states where your clients sell.',
  'Individual Tax (Form 1040) support': 'Form 1040 preparation support in your tax software, with schedules and source documents organised for your preparer to review.',
  'Corporate Tax (Form 1120) support': 'C corporation return preparation support, book-to-tax adjustments and supporting workpapers.',
  'S Corporation Tax (Form 1120-S) support': 'S corporation return preparation support, including shareholder K-1s and basis workpapers.',
  'Partnership Tax (Form 1065) & Schedule K-1 support': 'Partnership return preparation support with partner allocations and Schedule K-1s.',
  'Trust & Estate Tax (Form 1041) support': 'Fiduciary return preparation support for trusts and estates, including distributions and K-1s.',
  // Canada
  'GST/HST, PST, RST & QST support': 'Sales tax reconciliations and return working papers for GST/HST and, where they apply, PST, RST and QST.',
  'Personal Income Tax (T1) support': 'T1 preparation support in your tax software, with slips and supporting documents organised for review.',
  'Corporate Income Tax (T2) support': 'T2 working papers, schedules and GIFI mapping tied to the year-end financial statements.',
  'Trust & Estate Accounting (T3)': 'Trust and estate accounting and T3 working papers, including allocations to beneficiaries.',
  'Partnership Accounting (T5013)': 'Partnership accounting and T5013 information return working papers with partner allocations.',
  'T5 investment income reporting support': 'T5 slips and summaries for dividends and investment income, reconciled to the accounts.',
  // Australia and New Zealand
  'GST, BAS & IAS support': 'GST reconciliations and BAS and IAS preparation support, ready for your registered agent to review and lodge.',
  'Individual tax return support': 'Individual return preparation support with income, deductions and supporting schedules organised for your review.',
  'Company, partnership & trust tax support': 'Company, partnership and trust return working papers, including distribution and Division 7A schedules where needed.',
  'GST return support': 'GST return working papers and reconciliations, ready for you to file with Inland Revenue.',
  'Individual & company income tax support': 'Individual and company income tax return working papers, prepared for your review and filing.',
  'Partnership & trust tax support': 'Partnership and trust return working papers, with allocations to partners and beneficiaries.',
  // Europe
  'VAT compliance support': 'VAT reconciliations and return working papers prepared to the rules of the member state concerned.',
  'VAT OSS & IOSS support': 'One-Stop Shop and Import One-Stop Shop data, reconciliations and return working papers for cross-border sellers.',
  'Intrastat & EC Sales List reporting': 'Intra-EU trade data compiled and reconciled for Intrastat declarations and EC Sales Lists.',
  'Corporate & personal income tax support': 'Corporate and personal income tax working papers prepared for your local adviser to finalise and file.',
  'E-invoicing support': 'Data preparation and reconciliation support for e-invoicing and real-time reporting requirements as countries adopt them.',
  // Hong Kong and UAE
  'Profits Tax return support': 'Profits Tax computations and Profits Tax Return preparation support, tied to the audited accounts.',
  'Company secretarial support': 'Administrative and documentation support for statutory registers and annual filings, subject to local licensing rules.',
  'UAE VAT support': 'UAE VAT reconciliations and return working papers, with records kept the way the FTA expects.',
  'UAE Corporate Tax support': 'Corporate Tax computations and return preparation support, including Free Zone and qualifying-income positions.',
  // Audit & Assurance
  'Audit support': 'Audit working papers, lead schedules, sample testing and supporting documentation prepared to your firm’s audit methodology.',
  'Compilation engagement support (CSRS 4200)': 'Working papers and draft financial information for compilation engagements under CSRS 4200, for your firm to review.',
  'Review engagement support': 'Analytical procedures, enquiry documentation and working papers for review engagements, prepared to your firm’s standards.',
  // Payroll & Employment Compliance
  'Payroll, PAYE, NI & RTI': 'Weekly, monthly or multi-frequency payroll with PAYE, National Insurance and RTI submissions prepared and reconciled every run.',
  'Workplace pension & auto-enrolment': 'Auto-enrolment assessments, pension contribution calculations and provider uploads, reconciled each pay period.',
  'P11D & benefits reporting': 'Benefits-in-kind calculations and P11D and P11D(b) preparation support at year end.',
  'Payroll & federal/state payroll tax support': 'Payroll processing with federal and state withholding calculations and payroll tax return working papers.',
  'W-2, W-3 & 1099 reporting support': 'Year-end W-2 and W-3 wage reporting and 1099 contractor information returns, reconciled to payroll and the ledger.',
  'Payroll & remittance support': 'Payroll processing and source deduction remittance calculations, reconciled every pay period.',
  'CPP, EI, QPP & QPIP support': 'CPP, EI, QPP and QPIP calculations checked against current rates and maximums.',
  'T4, T4A & ROE reporting support': 'T4 and T4A slips and Records of Employment prepared from payroll data and reconciled.',
  'Payroll, PAYG & STP support': 'Payroll with PAYG withholding and Single Touch Payroll reporting prepared and reconciled every run.',
  'Superannuation support': 'Superannuation guarantee calculations, clearing house uploads and reconciliations.',
  'Payroll & payday filing support': 'Payroll processing with employment information prepared for payday filing every pay run.',
  'PAYE calculations & reconciliation': 'PAYE, student loan and other deduction calculations reconciled to payroll and the ledger.',
  'KiwiSaver support': 'KiwiSaver employee and employer contribution calculations and reconciliations.',
  'ACC levy accounting support': 'ACC levy accruals and reconciliations recorded correctly in the accounts.',
  'Payroll & social security support': 'Payroll calculations and social security contribution reconciliations under the rules of each country.',
  "Employer's Returns (IR56) support": 'IR56 series employer’s returns prepared from payroll records, with supporting schedules.',
  'Payroll outsourcing': 'End-to-end payroll processing, payslips and payroll reports, reconciled every month.',
  'MPF support': 'Mandatory Provident Fund contribution calculations and reconciliations.',
  'Payroll processing': 'Monthly payroll processing, payslips, end-of-service gratuity calculations and payroll reports.',
  'Wages Protection System (WPS) support': 'WPS salary information files prepared each month and reconciled to payroll.',
  // Business Growth & Specialised Services
  'Cost management accounting & advisory': 'Product and service costing, activity-based costing, budgeting, variance analysis, margin improvement and profitability analysis.',
  'Power BI consulting': 'Interactive Power BI dashboards, KPI monitoring, automated MIS reporting and financial and operational analytics.',
  'Inventory management': 'Inventory valuation, stock reconciliation, ageing and ABC analysis, stock turnover, reorder levels and slow-moving stock reports.',
  'Accounting system integration': 'Software implementation support, ERP integration, data migration, chart of accounts set-up, workflow automation and reconciliation with other business apps.',
  'Virtual assistance': 'Dedicated remote administrative support: document management, data entry, invoice administration, email management and back-office coordination.',
  'Treasury, Cash Flow & Fund Administration Support': 'Cash flow planning, fund flow analysis, working capital and liquidity monitoring, treasury reporting and receivables and payables management.',
}
