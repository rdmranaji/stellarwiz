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
