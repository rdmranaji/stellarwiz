import type { CountryCode } from './countries'

// Services grouped like MyCPE ONE's "Build your offshore team": four numbered categories,
// each with roles you can hire and the work that team handles. Local wording per country.

export type Category = { no: string; title: string; intro: string; roles: string[]; work: string[]; links: string[] }

const TAX_WORK: Record<CountryCode, string[]> = {
  uk: ['Self Assessment (SA100) returns', 'Corporation tax (CT600) workings', 'VAT returns under MTD', 'Partnership returns', 'R&D tax credit claims'],
  us: ['1040 individual returns', '1120, 1120-S and 1065 business returns', 'Multi-state sales and use tax', '1099 and W-2 preparation', 'R&D tax credit claims'],
  ca: ['T1 personal returns', 'T2 corporate returns', 'GST/HST returns', 'T4 and T5 slips', 'SR&ED claim support'],
  au: ['Individual and company tax returns', 'BAS and IAS', 'Trust and partnership returns', 'FBT returns', 'R&D tax incentive support'],
  nz: ['IR3 and IR4 returns', 'GST returns', 'Provisional tax workings', 'FBT returns'],
  eu: ['VAT returns', 'Corporate tax workings for your local adviser', 'Intrastat and EC sales lists', 'Payroll tax reports'],
  hk: ['Profits tax computations (BIR51 / BIR52)', 'Employer’s returns (IR56B)', 'Salaries and property tax workings', 'Tax-ready audited accounts schedules'],
  ae: ['VAT returns (FTA)', 'Corporate tax computations and returns', 'Tax-ready financial statements', 'Excise tax support'],
}
const REVIEWER: Record<CountryCode, string> = { uk: 'ACCA / CA reviewer', eu: 'ACCA / CA reviewer', hk: 'ACCA / CA reviewer', ae: 'ACCA / CA reviewer', us: 'CPA / CA reviewer', ca: 'CPA / CA reviewer', au: 'CA reviewer', nz: 'CA reviewer' }
const SPECIAL: Record<CountryCode, string[]> = {
  uk: [], us: [], ca: [], eu: [],
  au: ['SMSF financial statements and returns', 'Superannuation reconciliations'],
  nz: ['KiwiSaver and payroll reconciliations'],
  hk: ['MPF contribution reconciliations'],
  ae: ['WPS payroll files and gratuity calculations'],
}

export function categories(c: CountryCode): Category[] {
  return [
    {
      no: '01', title: 'Accounting & Advisory',
      intro: 'Your books, closed on time and reviewed before they reach you.',
      roles: ['Bookkeeper', 'Accountant', 'AP / AR assistant', 'Senior accountant', 'Financial analyst', 'Accounting manager'],
      work: ['Bookkeeping and reconciliations', 'Accounts payable and receivable', 'Month-end and year-end close', 'Management accounts', 'Year-end accounts', 'Payroll', 'Inventory management', 'Company secretarial'],
      links: ['accounting', 'bookkeeping', 'year-end', 'payroll'],
    },
    {
      no: '02', title: 'Tax',
      intro: 'Returns prepared in your tax software, to your local rules, and checked twice.',
      roles: ['Tax preparer', 'Senior tax accountant', REVIEWER[c]],
      work: TAX_WORK[c],
      links: ['personal-tax', 'indirect-tax', 'corporate-tax', 'sales-tax', 'smsf'],
    },
    {
      no: '03', title: 'Audit & Assurance support',
      intro: 'Audit-ready workpapers and support from a team led by a chartered accountant.',
      roles: ['Audit associate', 'Audit senior', 'Audit manager'],
      work: ['Audit support and documentation', 'Audit-ready workpapers', 'Internal audit and controls testing', 'Compilation and review support'],
      links: ['audit'],
    },
    {
      no: '04', title: 'Business growth & specialised',
      intro: 'Extra skills your firm can offer clients without hiring a specialist.',
      roles: ['Virtual assistant', 'Power BI analyst', 'Cost accountant', 'Systems integration specialist'],
      work: ['Cost management accounting and advisory', 'Power BI dashboards and reporting', 'Accounting system integration', 'Fund management support', 'Virtual assistance', ...SPECIAL[c]],
      links: [],
    },
  ]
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

/** Short description shown in a pop-up when a "Work this team handles" item is clicked on the Services page.
 *  Wording follows Stellarwiz's own service descriptions (Malhar, 8 Dec 2026) where one exists. */
export const WORK_DESC: Record<string, string> = {
  'Bookkeeping and reconciliations': 'Daily transaction processing, general ledger maintenance and cloud bookkeeping, plus bank, credit card, loan and control account reconciliations, so the books are always ready for review.',
  'Accounts payable and receivable': 'Supplier invoice processing, payment schedules and creditor reconciliation; customer invoicing, debtor reconciliation, ageing analysis and credit control support.',
  'Month-end and year-end close': 'Month-end closing with accruals, prepayments and control account reconciliations, then year-end adjustments and a clean trial balance for your sign-off.',
  'Management accounts': 'Monthly management accounts, budgets, forecasts, cash flow and financial analysis, presented the way your clients read them.',
  'Year-end accounts': 'Annual financial statements and supporting schedules prepared under the accounting standards that apply in your country, ready for your review and approval.',
  'Payroll': 'Weekly, fortnightly and monthly payroll processing, statutory deductions, payslips, pension and employer reporting support, reconciled every run.',
  'Inventory management': 'Inventory valuation, stock reconciliation, ageing and ABC analysis, stock turnover, reorder levels and slow-moving stock reports.',
  'Company secretarial': 'Administrative and documentation support for statutory filings, registers and confirmation statements, subject to local licensing rules.',
  'Audit support and documentation': 'Audit working papers, lead schedules, reconciliations and supporting documentation prepared to your firm’s audit methodology.',
  'Audit-ready workpapers': 'Organised, cross-referenced workpapers and schedules so your audit team can start testing straight away.',
  'Internal audit and controls testing': 'Walkthroughs, sample testing and documentation of financial controls, with exceptions reported back to your team.',
  'Compilation and review support': 'Working papers, supporting schedules and reconciliations for compilation and review engagements, signed off by your firm.',
  'Cost management accounting and advisory': 'Product and service costing, activity-based costing, budgeting, variance analysis, margin improvement and profitability analysis.',
  'Power BI dashboards and reporting': 'Interactive Power BI dashboards, KPI monitoring, automated MIS reporting and financial and operational analytics.',
  'Accounting system integration': 'Software implementation support, ERP integration, data migration, chart of accounts set-up, workflow automation and reconciliation with other business apps.',
  'Fund management support': 'Cash flow planning, fund flow analysis, working capital and liquidity monitoring, treasury reporting and receivables and payables management.',
  'Virtual assistance': 'Dedicated remote administrative support: document management, data entry, invoice administration, email management and back-office coordination.',
  // Tax: UK
  'Self Assessment (SA100) returns': 'Personal tax return and SA100 preparation support, with income, gains and reliefs organised for your review before filing.',
  'Corporation tax (CT600) workings': 'Corporation Tax computations and CT600 preparation support, tied back to the year-end accounts.',
  'VAT returns under MTD': 'VAT calculations, reconciliations and return preparation in MTD-compatible software, ready for you to submit.',
  'Partnership returns': 'Partnership accounts and SA800 preparation support, with partner profit allocations.',
  'R&D tax credit claims': 'Qualifying expenditure analysis and supporting documentation for research and development tax relief claims.',
  // Tax: US
  '1040 individual returns': 'Form 1040 supporting schedules and tax preparation assistance in your tax software, checked before it reaches your preparer.',
  '1120, 1120-S and 1065 business returns': 'Corporate, S corporation and partnership return preparation assistance, including Schedule K-1s and supporting workpapers.',
  'Multi-state sales and use tax': 'State-specific sales and use tax calculations, nexus tracking support and return working papers.',
  '1099 and W-2 preparation': 'Contractor payment reconciliation, 1099 information returns and W-2/W-3 wage reporting data preparation.',
  // Tax: Canada
  'T1 personal returns': 'T1 tax data organisation and supporting schedules prepared in your tax software for review and filing.',
  'T2 corporate returns': 'T2 tax computation working papers and supporting documentation, tied to the year-end financial statements.',
  'GST/HST returns': 'GST/HST calculations and return working papers, plus PST, RST and QST support where it applies.',
  'T4 and T5 slips': 'Employee, contractor and investment income information slips (T4, T4A, T5) prepared and reconciled.',
  'SR&ED claim support': 'Qualifying expenditure analysis and documentation to support Scientific Research and Experimental Development claims.',
  // Tax: Australia
  'Individual and company tax returns': 'Individual, company, partnership and trust tax return preparation support for your registered tax agent to review and lodge.',
  'BAS and IAS': 'GST reconciliation and BAS and IAS preparation support, ready for review and lodgement.',
  'Trust and partnership returns': 'Trust and partnership return working papers, distribution schedules and supporting calculations.',
  'FBT returns': 'Fringe benefits tax calculations and return working papers.',
  'R&D tax incentive support': 'Qualifying expenditure analysis and supporting documentation for R&D tax incentive claims.',
  // Tax: New Zealand
  'IR3 and IR4 returns': 'Individual and company income tax return preparation support, with supporting schedules.',
  'GST returns': 'GST return working papers and reconciliations, ready for you to file.',
  'Provisional tax workings': 'Provisional tax calculations and payment schedules based on current-year results.',
  // Tax: Europe
  'VAT returns': 'VAT calculations, reconciliations and return working papers prepared to the rules of the country concerned.',
  'Corporate tax workings for your local adviser': 'Tax computations and country-specific return working papers prepared for your local adviser to finalise.',
  'Intrastat and EC sales lists': 'Intra-EU trade data compilation, Intrastat reporting and EC Sales List reconciliation, where applicable.',
  'Payroll tax reports': 'Country-specific payroll tax and social security contribution calculations and reconciliations.',
  // Tax: Hong Kong
  'Profits tax computations (BIR51 / BIR52)': 'Profits Tax computations and Profits Tax Return preparation support for corporations and partnerships.',
  'Employer’s returns (IR56B)': 'IR56 series employer’s returns and supporting working papers.',
  'Salaries and property tax workings': 'Salaries tax and property tax calculations and supporting schedules.',
  'Tax-ready audited accounts schedules': 'Schedules and reconciliations that let the auditor and tax team work from the same numbers.',
  // Tax: UAE
  'VAT returns (FTA)': 'UAE VAT reconciliation, return working papers and registration documentation support.',
  'Corporate tax computations and returns': 'UAE Corporate Tax computations and Corporate Tax Return preparation support, including free zone entities.',
  'Tax-ready financial statements': 'IFRS-aligned financial statements prepared so the tax computation can be built straight from them.',
  'Excise tax support': 'Excise tax calculations and supporting records, where your business deals in excise goods.',
  // Specialised by country
  'SMSF financial statements and returns': 'SMSF accounting, financial statements and working papers, subject to specialist availability.',
  'Superannuation reconciliations': 'Superannuation contribution calculations and reconciliation support.',
  'KiwiSaver and payroll reconciliations': 'KiwiSaver contribution calculations, PAYE and payday filing reconciliations.',
  'MPF contribution reconciliations': 'Mandatory Provident Fund contribution calculations and reconciliation.',
  'WPS payroll files and gratuity calculations': 'Wages Protection System data preparation and end-of-service gratuity calculations.',
}
