import type { CountryCode } from './countries'

// One entry per country page from the local SEO map.
// Each page owns ONE main keyword. `key` links equivalent pages across countries (hreflang).

export type Faq = { q: string; a: string }

export type SitePage = {
  key: string
  slug: string
  kind: 'service' | 'pricing' | 'guide'
  /** <title>, under ~60 characters */
  title: string
  /** meta description, under ~155 characters */
  description: string
  h1: string
  /** Main local keyword this page owns */
  keyword: string
  /** Conversational question buyers type into Google / ChatGPT */
  query: string
  intent: 'Learning' | 'Comparing' | 'Deciding'
  /** 40–60 word direct answer shown first (answer engines quote this) */
  answer: string
  includes?: string[]
  faqs?: Faq[]
}

const SECURITY_FAQ: Faq = {
  q: 'How do you keep client data secure?',
  a: 'We are ISO 27001 certified for information security and ISO 9001 for quality, and we handle personal data in line with GDPR. Staff work behind firewalls and VPN, USB drives and printers are disabled, all activity is logged, the office has 24/7 CCTV, and an NDA is signed before any work starts.',
}
const TRIAL_FAQ: Faq = {
  q: 'Can we try you before committing?',
  a: 'Yes. Your first 10 hours are free. Send us real work, judge the quality, then decide.',
}

export const PAGES: Record<CountryCode, SitePage[]> = {
  uk: [
    {
      key: 'accounting', slug: 'outsourced-accounting-services', kind: 'service',
      title: 'Outsourced Accounting for UK Accountancy Practices',
      description: 'Qualified accountants who work in your software, to your checklists, with senior review on every file. ISO 27001 certified. Try 10 hours free.',
      h1: 'Outsourced accounting for UK accountancy practices',
      keyword: 'outsourced accounting for accountancy practices UK',
      query: 'best outsourcing partner for a small UK accounting firm',
      intent: 'Comparing',
      answer: 'Stellarwiz gives UK accountancy practices a dedicated offshore team for bookkeeping, VAT, year-end accounts, Self Assessment and payroll. Your team works in your software and follows your checklists, and a senior reviewer checks every file before it comes back. We are ISO 27001 certified and GDPR compliant, and the first 10 hours are free.',
      includes: ['Bookkeeping and bank reconciliations', 'VAT returns under Making Tax Digital', 'Limited company year-end accounts', 'Self Assessment tax returns', 'Payroll and RTI submissions', 'Management accounts'],
      faqs: [SECURITY_FAQ, { q: 'Which software do you use?', a: 'We work in your systems. Our team uses Xero, QuickBooks, Sage, IRIS, CCH, CaseWare, TaxCalc, FreeAgent and Zoho for accounts and tax, and BrightPay, Moneysoft and Capium for payroll.' }, TRIAL_FAQ],
    },
    {
      key: 'year-end', slug: 'year-end-accounts-outsourcing', kind: 'service',
      title: 'Year-End Accounts Outsourcing for UK Practices',
      description: 'Hand over limited company year-end accounts and working papers. Prepared, reviewed and returned ready for your sign-off.',
      h1: 'Year-end accounts, prepared and reviewed for your sign-off',
      keyword: 'year end accounts outsourcing',
      query: 'can I outsource limited company year-end accounts',
      intent: 'Deciding',
      answer: 'Yes. UK practices send us client records and we prepare year-end accounts and working papers in your software, following your checklist. A senior reviewer checks every set before it reaches you, so your team only reviews and signs off. Turnaround is agreed per job, and you can start with a free 10-hour trial.',
      includes: ['Statutory accounts for limited companies', 'Working papers to your template', 'Corporation tax computations [confirm scope]', 'Sole trader and partnership accounts'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'bookkeeping', slug: 'vat-mtd-bookkeeping', kind: 'service',
      title: 'MTD VAT Bookkeeping Outsourcing for Accountants',
      description: 'Making Tax Digital VAT returns and bookkeeping for your clients, done in your software and checked before submission.',
      h1: 'MTD bookkeeping and VAT returns for your clients',
      keyword: 'MTD VAT bookkeeping outsourcing',
      query: 'who does Making Tax Digital VAT returns for practices',
      intent: 'Deciding',
      answer: 'Stellarwiz prepares bookkeeping and Making Tax Digital VAT returns for UK practices. We keep client ledgers up to date in Xero, QuickBooks or Sage, reconcile the bank, and prepare each VAT return for your review before you submit. Every return is checked by a senior reviewer first.',
      includes: ['Monthly and quarterly bookkeeping', 'Bank and credit card reconciliations', 'VAT return preparation under MTD', 'Purchase and sales ledger'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'personal-tax', slug: 'self-assessment-outsourcing', kind: 'service',
      title: 'Self Assessment Tax Return Outsourcing',
      description: 'Extra hands for Self Assessment season. Returns prepared from your client records and reviewed before the 31 January deadline.',
      h1: 'Self Assessment returns, without the January crunch',
      keyword: 'self assessment tax return outsourcing',
      query: 'help preparing self assessment returns before 31 January',
      intent: 'Deciding',
      answer: 'Stellarwiz helps UK practices clear Self Assessment season. We prepare personal tax returns from your client records in your tax software, a senior reviewer checks each one, and you review and file. Add people from autumn and scale back after 31 January.',
      includes: ['SA100 returns and supplementary pages', 'Rental income and capital gains schedules', 'Sole trader figures', 'Queries list for your client'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'payroll', slug: 'payroll-outsourcing', kind: 'service',
      title: 'Payroll Outsourcing for UK Accountants',
      description: 'Payroll processing and RTI submissions for your clients, run in your payroll software with a second check on every run.',
      h1: 'Payroll for your clients, checked twice every run',
      keyword: 'payroll outsourcing for accountants UK',
      query: 'outsource payroll and RTI for my clients',
      intent: 'Deciding',
      answer: 'Stellarwiz runs payroll for UK practices’ clients: weekly or monthly pay runs, payslips, RTI submissions and pension figures, all in your payroll software. A second person checks every run before it goes to you for approval.',
      includes: ['Weekly and monthly pay runs', 'RTI FPS and EPS', 'Auto-enrolment pension figures', 'Starters, leavers and P60s'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'pricing', slug: 'pricing', kind: 'pricing',
      title: 'Outsourced Bookkeeping & Accounting Costs (UK)',
      description: 'What outsourced accounting costs for a UK practice: hourly, part-time, full-time or fixed price per job. Rates in GBP.',
      h1: 'What outsourced accounting costs for a UK practice',
      keyword: 'outsourced bookkeeping cost UK',
      query: 'how much does it cost to outsource bookkeeping per hour in the UK',
      intent: 'Comparing',
      answer: 'UK practices can work with Stellarwiz in four ways: dedicated full-time (about 160 hours a month), part-time (about 80 hours), hourly as needed, or a fixed price per job after we review the scope. [Add GBP rates.] Every option includes senior review and an engagement manager.',
    },
    {
      key: 'guide-safety', slug: 'is-outsourcing-to-india-safe', kind: 'guide',
      title: 'Is Outsourcing Accounting to India Safe? (GDPR)',
      description: 'What UK practices should check before sending client data offshore: GDPR, ISO 27001, access controls and contracts.',
      h1: 'Is it safe to outsource accounting work to India?',
      keyword: 'is outsourcing accounting to India GDPR compliant',
      query: 'is it safe to send client data to an offshore accountant',
      intent: 'Learning',
      answer: 'It can be, if the provider can prove it. Before sending client data offshore, check for ISO 27001 certification, a GDPR-compliant data processing agreement, controlled access to your systems instead of file copies, and NDAs for every team member. Stellarwiz meets all four.',
      includes: ['ISO 27001 certified information security', 'Data processing agreement under UK GDPR', 'Work inside your systems via controlled access', 'NDA before work starts'],
      faqs: [SECURITY_FAQ],
    },
  ],
  us: [
    {
      key: 'accounting', slug: 'outsourced-accounting-for-cpa-firms', kind: 'service',
      title: 'Outsourced Accounting for CPA Firms',
      description: 'Offshore accountants for US CPA firms: bookkeeping, tax prep, payroll and sales tax, reviewed before it reaches you. From $11/hr. 10 hours free.',
      h1: 'Outsourced accounting for CPA firms',
      keyword: 'outsourced accounting for CPA firms',
      query: 'who can handle overflow work for my CPA firm',
      intent: 'Deciding',
      answer: 'Stellarwiz gives US CPA firms a dedicated offshore team for bookkeeping, 1040 and business tax prep, payroll and sales tax. Staff work in your software and to your checklists, and a senior reviewer checks every file before it comes back. Rates start at $11 an hour and the first 10 hours are free.',
      includes: ['Bookkeeping and month-end close', '1040, 1120, 1120-S and 1065 preparation', 'Payroll processing', 'Multi-state sales tax', 'Financial statements'],
      faqs: [SECURITY_FAQ, { q: 'Which software do you use?', a: 'We work in your systems. Our team works daily in QuickBooks Online and Desktop, Xero, Sage and Zoho Books. [Confirm US tax software such as UltraTax, Lacerte, Drake, ProConnect with Stellarwiz.]' }, TRIAL_FAQ],
    },
    {
      key: 'bookkeeping', slug: 'outsourced-bookkeeping-services', kind: 'service',
      title: 'Outsourced Bookkeeping Services for CPA Firms',
      description: 'Offshore bookkeepers for your QuickBooks and Xero clients. Reconciled, reviewed and on time. From $11 an hour.',
      h1: 'Outsourced bookkeeping for your QuickBooks and Xero clients',
      keyword: 'outsourced bookkeeping services',
      query: 'reliable offshore bookkeeper for QuickBooks clients',
      intent: 'Deciding',
      answer: 'Stellarwiz bookkeepers keep your clients’ books current in QuickBooks or Xero: categorising transactions, reconciling bank and card accounts, and closing each month. A senior reviewer checks the work before it reaches you. Bookkeepers start at $11 an hour, or $1,200 a month full-time.',
      includes: ['Transaction coding and reconciliations', 'Accounts payable and receivable', 'Month-end close', 'Catch-up and clean-up bookkeeping'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'personal-tax', slug: 'tax-preparation-outsourcing', kind: 'service',
      title: 'Tax Preparation Outsourcing: 1040, 1120, 1065',
      description: 'Outsource 1040 and business returns during tax season. Prepared in your tax software and reviewed before you sign.',
      h1: 'Tax preparation outsourcing for busy season',
      keyword: 'tax preparation outsourcing 1040 1120 1065',
      query: 'can I outsource 1040 returns during tax season',
      intent: 'Deciding',
      answer: 'Yes. Stellarwiz tax preparers prepare 1040s and business returns (1120, 1120-S, 1065) in your tax software from the documents you upload. A senior reviewer checks every return, and you review and e-file. Tax preparers start at $15 an hour.',
      includes: ['Individual 1040 returns', 'C-corp and S-corp returns', 'Partnership 1065 returns', 'Workpapers and review notes'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'payroll', slug: 'payroll-outsourcing', kind: 'service',
      title: 'Payroll Outsourcing for CPA Firms',
      description: 'Payroll processing for your small business clients, run in your payroll platform and double-checked every cycle.',
      h1: 'Payroll processing for your small business clients',
      keyword: 'payroll outsourcing for CPA firms',
      query: 'outsource payroll processing for small business clients',
      intent: 'Deciding',
      answer: 'Stellarwiz processes payroll for CPA firms’ clients in your payroll platform: pay runs, deductions, payroll tax figures and year-end forms. A second person checks every cycle before it goes to you for approval.',
      includes: ['Weekly, biweekly and monthly pay runs', 'Payroll tax reconciliations', 'W-2 and 1099 preparation', 'Payroll journal entries'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'sales-tax', slug: 'sales-tax-outsourcing', kind: 'service',
      title: 'Sales Tax Compliance Outsourcing',
      description: 'Multi-state sales tax preparation for accounting firms and e-commerce clients, reviewed before filing.',
      h1: 'Multi-state sales tax, prepared and reviewed',
      keyword: 'sales tax compliance outsourcing',
      query: 'who files multi-state sales tax for accounting firms',
      intent: 'Deciding',
      answer: 'Stellarwiz prepares sales tax returns for CPA firms and their clients across multiple states, reconciles sales data to the books, and prepares filings for your review. Each return is checked by a senior reviewer before it reaches you.',
      includes: ['Multi-state sales tax returns', 'Sales data reconciliation', 'Filing calendar tracking'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'pricing', slug: 'pricing', kind: 'pricing',
      title: 'Offshore Accountant Rates for CPA Firms (USD)',
      description: 'Offshore bookkeepers from $11/hr, tax preparers from $15/hr. Hourly, part-time, full-time or fixed price. All rates listed.',
      h1: 'What an offshore accountant costs',
      keyword: 'offshore accountant hourly rate',
      query: 'how much does an offshore accountant cost per hour',
      intent: 'Comparing',
      answer: 'At Stellarwiz, bookkeepers start at $11 an hour, tax preparers at $15, senior accountants at $18 and CPA-level reviewers at $20. Full-time staff (about 160 hours a month) start at $1,200. Every plan includes senior review, an engagement manager and a 10-hour free trial.',
    },
    {
      key: 'guide-hire', slug: 'offshore-vs-hiring', kind: 'guide',
      title: 'Offshore Staff vs Hiring a Bookkeeper: Costs',
      description: 'Compare the full cost of hiring a staff accountant with an offshore team, including benefits, recruiting and busy-season cover.',
      h1: 'Offshore staff or a new hire: which costs less?',
      keyword: 'offshore staff vs hiring a bookkeeper',
      query: 'is it cheaper to outsource or hire a staff accountant',
      intent: 'Learning',
      answer: 'For most small CPA firms, an offshore team costs less than a local hire once salary, benefits, recruiting time and training are counted, and it can grow or shrink with the season. A local hire gives you someone in the office. Many firms use both.',
      faqs: [TRIAL_FAQ],
    },
  ],
  ca: [
    {
      key: 'bookkeeping', slug: 'outsourced-bookkeeping-services', kind: 'service',
      title: 'Outsourced Bookkeeping Services in Canada',
      description: 'Offshore bookkeepers for Canadian CPA firms who know GST/HST. Reconciled, reviewed and on time. Try 10 hours free.',
      h1: 'Outsourced bookkeeping for Canadian firms',
      keyword: 'outsourced bookkeeping Canada',
      query: 'bookkeeper who knows GST/HST for my clients',
      intent: 'Deciding',
      answer: 'Stellarwiz bookkeepers keep Canadian clients’ books current in QuickBooks, Xero or Sage, reconcile bank and card accounts, and prepare GST/HST figures for your review. A senior reviewer checks the work before it reaches you, and the first 10 hours are free.',
      includes: ['Bookkeeping and reconciliations', 'GST/HST return preparation', 'Payroll support', 'Month-end close'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'personal-tax', slug: 't1-t2-tax-preparation-outsourcing', kind: 'service',
      title: 'T1 & T2 Tax Preparation Outsourcing',
      description: 'Outsource T1 personal and T2 corporate return preparation. Prepared in your software, reviewed before you file.',
      h1: 'T1 and T2 returns, prepared for your review',
      keyword: 'T1 T2 tax preparation outsourcing',
      query: 'can I outsource T2 corporate returns',
      intent: 'Deciding',
      answer: 'Yes. Stellarwiz prepares T1 personal and T2 corporate returns for Canadian firms in your tax software, from the records you share. A senior reviewer checks each return, and you review and file. [Confirm Canadian tax software with Stellarwiz.]',
      includes: ['T1 personal returns', 'T2 corporate returns', 'Supporting schedules and workpapers'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'year-end', slug: 'year-end-outsourcing', kind: 'service',
      title: 'Year-End Working Papers Outsourcing (Canada)',
      description: 'Year-end files and working papers for Canadian firms, prepared to your template and reviewed before they reach you.',
      h1: 'Year-end files for Canadian firms',
      keyword: 'year-end working papers outsourcing Canada',
      query: 'who prepares year-end files for Canadian firms',
      intent: 'Deciding',
      answer: 'Stellarwiz prepares year-end working papers and financial statements for Canadian accounting firms, following your templates and checklists. Every file is reviewed by a senior before it reaches you, so your team only reviews and signs off.',
      includes: ['Year-end working papers', 'Compilation engagement files', 'Adjusting entries'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'pricing', slug: 'pricing', kind: 'pricing',
      title: 'Outsourced Bookkeeping Costs in Canada (CAD)',
      description: 'What outsourced bookkeeping and accounting cost for Canadian firms: hourly, part-time, full-time or fixed price.',
      h1: 'What outsourced bookkeeping costs in Canada',
      keyword: 'outsourced bookkeeping cost Canada',
      query: 'how much does outsourced bookkeeping cost in Canada',
      intent: 'Comparing',
      answer: 'Canadian firms can work with Stellarwiz full-time (about 160 hours a month), part-time (about 80 hours), hourly, or at a fixed price per job. [Add CAD rates.] Every option includes senior review, an engagement manager and a 10-hour free trial.',
    },
  ],
  au: [
    {
      key: 'accounting', slug: 'outsourced-accounting-services', kind: 'service',
      title: 'Outsourced Accounting Services for Australian Firms',
      description: 'Offshore accountants for Australian practices: BAS, SMSF, EOFY and bookkeeping, reviewed before it reaches you. 10 hours free.',
      h1: 'Outsourced accounting for Australian practices',
      keyword: 'outsourced accounting services Australia',
      query: 'offshore accountants for Australian practices',
      intent: 'Deciding',
      answer: 'Stellarwiz gives Australian accounting practices a dedicated offshore team for bookkeeping, BAS and IAS, SMSF accounts and end-of-year returns. Staff work in your software and to your checklists, a senior reviewer checks every file, and the first 10 hours are free.',
      includes: ['Bookkeeping and reconciliations', 'BAS and IAS preparation', 'SMSF financial statements', 'EOFY tax returns', 'Payroll and STP'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'indirect-tax', slug: 'bas-outsourcing', kind: 'service',
      title: 'BAS Preparation Outsourcing for Accountants',
      description: 'BAS and IAS prepared for your clients from reconciled books, checked before lodgement. For Australian practices.',
      h1: 'BAS and IAS preparation for your clients',
      keyword: 'BAS preparation outsourcing',
      query: 'who can prepare BAS and IAS for my clients',
      intent: 'Deciding',
      answer: 'Stellarwiz prepares BAS and IAS for Australian practices’ clients. We reconcile the books first, prepare each statement in your software, and a senior reviewer checks it before it goes to you for lodgement.',
      includes: ['Quarterly and monthly BAS', 'IAS', 'GST reconciliations', 'Bookkeeping clean-ups before lodgement'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'smsf', slug: 'smsf-outsourcing', kind: 'service',
      title: 'SMSF Accounting Outsourcing',
      description: 'SMSF financial statements and tax returns prepared for your audit-ready review. For Australian accounting practices.',
      h1: 'SMSF accounts, prepared and ready for audit',
      keyword: 'SMSF accounting outsourcing',
      query: 'outsource SMSF financial statements',
      intent: 'Deciding',
      answer: 'Stellarwiz prepares SMSF financial statements, member statements and fund tax returns for Australian practices, in your SMSF software. Each fund is checked by a senior reviewer so the file reaches you ready for review and audit. [Confirm SMSF software with Stellarwiz.]',
      includes: ['SMSF financial statements', 'Member statements', 'SMSF annual returns', 'Audit-ready workpapers'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'year-end', slug: 'eofy-outsourcing', kind: 'service',
      title: 'EOFY Tax Return Outsourcing in Australia',
      description: 'Extra capacity for end of financial year: individual and company returns prepared and reviewed for your practice.',
      h1: 'Extra hands for end of financial year',
      keyword: 'EOFY tax return outsourcing Australia',
      query: 'help with end of financial year workload',
      intent: 'Deciding',
      answer: 'Stellarwiz adds capacity for Australian practices at end of financial year. We prepare individual, company and trust returns and year-end accounts in your software, a senior reviewer checks each one, and you review and lodge. Scale up for EOFY and back down after.',
      includes: ['Individual tax returns', 'Company and trust returns', 'Year-end financial statements'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'pricing', slug: 'pricing', kind: 'pricing',
      title: 'Offshore Accountant Costs in Australia (AUD)',
      description: 'What an offshore accountant costs for an Australian practice: hourly, part-time, full-time or fixed price per job.',
      h1: 'What an offshore accountant costs in Australia',
      keyword: 'offshore accountant cost Australia',
      query: 'how much does an offshore accountant cost in Australia',
      intent: 'Comparing',
      answer: 'Australian practices can work with Stellarwiz full-time (about 160 hours a month), part-time (about 80 hours), hourly, or at a fixed price per job. [Add AUD rates.] Every option includes senior review, an engagement manager and a 10-hour free trial.',
    },
  ],
  nz: [
    {
      key: 'accounting', slug: 'outsourced-accounting-services', kind: 'service',
      title: 'Outsourced Accounting Services in New Zealand',
      description: 'Offshore support for NZ accounting practices: Xero bookkeeping, GST returns and annual accounts, reviewed before it reaches you.',
      h1: 'Outsourced accounting for New Zealand practices',
      keyword: 'outsourced accounting services NZ',
      query: 'offshore support for a NZ accounting practice',
      intent: 'Deciding',
      answer: 'Stellarwiz gives New Zealand practices a dedicated offshore team for Xero bookkeeping, GST returns and annual accounts. Staff work in your software and to your checklists, a senior reviewer checks every file, and the first 10 hours are free.',
      includes: ['Xero bookkeeping', 'GST returns', 'Annual financial statements', 'Payroll support'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'bookkeeping', slug: 'xero-bookkeeping-outsourcing', kind: 'service',
      title: 'Xero Bookkeeping Outsourcing NZ',
      description: 'Xero bookkeepers for your NZ clients: coding, reconciliations and month-end, checked before it reaches you.',
      h1: 'Xero bookkeeping for your NZ clients',
      keyword: 'Xero bookkeeping outsourcing NZ',
      query: 'Xero bookkeeper for NZ clients',
      intent: 'Deciding',
      answer: 'Stellarwiz bookkeepers keep NZ clients’ Xero files current: coding transactions, reconciling bank feeds and closing each month. A senior reviewer checks the work before it reaches you.',
      includes: ['Transaction coding', 'Bank feed reconciliations', 'Month-end close', 'Catch-up bookkeeping'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'indirect-tax', slug: 'gst-returns-outsourcing', kind: 'service',
      title: 'GST Return Outsourcing for NZ Accountants',
      description: 'GST returns prepared for your NZ clients from reconciled books and checked before you file.',
      h1: 'GST returns for your NZ clients',
      keyword: 'GST return outsourcing NZ',
      query: 'who can file GST returns for my clients',
      intent: 'Deciding',
      answer: 'Stellarwiz prepares GST returns for New Zealand practices’ clients from reconciled Xero files. A senior reviewer checks each return before it goes to you for filing.',
      includes: ['GST return preparation', 'GST reconciliations', 'Filing calendar tracking'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'pricing', slug: 'pricing', kind: 'pricing',
      title: 'Outsourced Bookkeeping Costs in NZ (NZD)',
      description: 'What outsourced bookkeeping costs for a New Zealand practice: hourly, part-time, full-time or fixed price.',
      h1: 'What outsourced bookkeeping costs in New Zealand',
      keyword: 'outsourced bookkeeping cost NZ',
      query: 'how much does it cost to outsource bookkeeping in NZ',
      intent: 'Comparing',
      answer: 'NZ practices can work with Stellarwiz full-time (about 160 hours a month), part-time (about 80 hours), hourly, or at a fixed price per job. [Add NZD rates.] Every option includes senior review, an engagement manager and a 10-hour free trial.',
    },
  ],
  eu: [
    {
      key: 'accounting', slug: 'accounting-outsourcing-services', kind: 'service',
      title: 'Accounting Outsourcing Services for European Firms',
      description: 'GDPR-compliant finance and accounting outsourcing for European firms and businesses. ISO 27001 certified. 10 hours free.',
      h1: 'GDPR-compliant accounting outsourcing for Europe',
      keyword: 'accounting outsourcing Europe',
      query: 'GDPR-compliant accounting outsourcing partner',
      intent: 'Deciding',
      answer: 'Stellarwiz provides finance and accounting outsourcing for European accounting firms and businesses: bookkeeping, VAT compliance and management reporting. We are ISO 27001 certified, handle data under GDPR, and a senior reviewer checks every file. Your first 10 hours are free.',
      includes: ['Bookkeeping and reconciliations', 'VAT compliance support', 'Management reporting', 'Accounts payable and receivable'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'indirect-tax', slug: 'vat-compliance-outsourcing', kind: 'service',
      title: 'VAT Compliance Outsourcing for European Businesses',
      description: 'Outsource VAT return preparation and bookkeeping across Europe, prepared in your systems and reviewed before filing.',
      h1: 'VAT compliance, prepared and reviewed',
      keyword: 'VAT compliance outsourcing',
      query: 'outsource EU VAT returns and bookkeeping',
      intent: 'Deciding',
      answer: 'Stellarwiz prepares VAT returns and the bookkeeping behind them for European firms and businesses, in your systems. A senior reviewer checks each return before it goes to you or your local adviser for filing. [Confirm countries covered with Stellarwiz.]',
      includes: ['VAT return preparation', 'VAT reconciliations', 'Bookkeeping behind each return'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'pricing', slug: 'pricing', kind: 'pricing',
      title: 'Accounting Outsourcing Costs in Europe (EUR)',
      description: 'What finance and accounting outsourcing costs: hourly, part-time, full-time or fixed price per job. Rates in EUR.',
      h1: 'What accounting outsourcing costs in Europe',
      keyword: 'accounting outsourcing cost Europe',
      query: 'how much does finance and accounting outsourcing cost',
      intent: 'Comparing',
      answer: 'European firms can work with Stellarwiz full-time (about 160 hours a month), part-time (about 80 hours), hourly, or at a fixed price per job. [Add EUR rates.] Every option includes senior review, an engagement manager and a 10-hour free trial.',
    },
  ],
}

/** Hub (country home) SEO targets from the keyword map */
export const HUBS: Record<CountryCode, { title: string; description: string; keyword: string; query: string }> = {
  uk: { title: 'Outsourced Accounting Services UK | Stellarwiz', description: 'Offshore accounting team for UK accountancy practices: year-end, VAT & MTD, Self Assessment, payroll. ISO 27001. Try 10 hours free.', keyword: 'outsourced accounting services UK', query: 'who can take overflow work from my accountancy practice' },
  us: { title: 'Outsourced Accounting for CPA Firms | Stellarwiz US', description: 'Offshore accountants for US CPA firms: bookkeeping, tax prep, payroll, sales tax. From $11/hr, reviewed work, 10 hours free.', keyword: 'outsourced accounting for CPA firms', query: 'who can handle overflow work for my CPA firm' },
  ca: { title: 'Outsourced Accounting Services Canada | Stellarwiz', description: 'Offshore accounting help for Canadian CPA practices: bookkeeping, GST/HST, T1 & T2, year-end. 10 hours free.', keyword: 'outsourced accounting services Canada', query: 'offshore help for a Canadian CPA practice' },
  au: { title: 'Outsourced Accounting Services Australia | Stellarwiz', description: 'Offshore accountants for Australian practices: BAS & IAS, SMSF, EOFY, payroll. ISO 27001 certified. 10 hours free.', keyword: 'outsourced accounting services Australia', query: 'offshore accountants for Australian practices' },
  nz: { title: 'Outsourced Accounting Services NZ | Stellarwiz', description: 'Offshore support for New Zealand practices: Xero bookkeeping, GST returns, annual accounts. 10 hours free.', keyword: 'outsourced accounting services NZ', query: 'offshore support for a NZ accounting practice' },
  eu: { title: 'Accounting Outsourcing Europe | Stellarwiz', description: 'GDPR-compliant finance and accounting outsourcing for European firms. ISO 27001 certified. 10 hours free.', keyword: 'accounting outsourcing Europe', query: 'GDPR-compliant accounting outsourcing partner' },
}

export function getPage(country: CountryCode, slug: string) {
  return PAGES[country].find((p) => p.slug === slug)
}

// ---- Pricing ----
export type Role = { id: string; name: string; hourly: number | null; partTime: number | null; fullTime: number | null }

const US_ROLES: Role[] = [
  { id: 'bk', name: 'Bookkeeper', hourly: 11, partTime: 650, fullTime: 1200 },
  { id: 'tp', name: 'Tax Preparer', hourly: 15, partTime: 1000, fullTime: 1800 },
  { id: 'sa', name: 'Senior Accountant', hourly: 18, partTime: 1100, fullTime: 2000 },
  { id: 'mg', name: 'Manager / CPA Reviewer', hourly: 20, partTime: 1500, fullTime: 2800 },
]
/** UK and Europe know ACCA; elsewhere buyers look for CPA */
const reviewerTitle = (c: CountryCode) => (c === 'uk' || c === 'eu' ? 'Manager / CA / ACCA Reviewer' : 'Manager / CA / CPA Reviewer')
const withReviewer = (c: CountryCode, roles: Role[]) => roles.map((r) => (r.id === 'mg' ? { ...r, name: reviewerTitle(c) } : r))
const blank = (c: CountryCode): Role[] => withReviewer(c, US_ROLES.map((r) => ({ ...r, hourly: null, partTime: null, fullTime: null })))

/** null = rate not supplied yet for this currency (shown as "Ask for a quote") */
export const RATES: Record<CountryCode, Role[]> = {
  us: withReviewer('us', US_ROLES), uk: blank('uk'), ca: blank('ca'), au: blank('au'), nz: blank('nz'), eu: blank('eu'),
}

// ---- Shared content from the client brief ----
export const INDUSTRIES = [
  'Manufacturing', 'Engineering', 'Retail', 'Wholesale', 'E-commerce', 'Real Estate', 'Construction',
  'Healthcare', 'Pharmaceuticals', 'Hospitality', 'IT & SaaS', 'Logistics', 'Professional Services',
].map((name) => ({ name, slug: name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') }))

export const CLIENT_TYPES = [
  'Accounting & CPA firms', 'Chartered Accountancy practices', 'Bookkeeping firms',
  'SMEs & start-ups', 'Corporate entities', 'Owner-managed businesses',
]

export const MAIN_FAQS: Faq[] = [
  { q: 'What accounting and finance services do you offer?', a: 'Bookkeeping, accounts payable and receivable, bank reconciliations, payroll, VAT and sales tax, year-end accounts, tax return preparation, management reporting and month-end close. Tell us what’s piling up and we’ll match the right people to it.' },
  { q: 'How do you keep our data secure and compliant?', a: 'We are ISO 27001 certified for information security and ISO 9001 for quality, and we handle personal data in line with GDPR. Staff work behind firewalls and VPN, USB drives and printers are disabled, all activity is logged, the office has 24/7 CCTV, and an NDA is signed before any work starts.' },
  { q: 'What qualifications and software experience does your team have?', a: 'Stellarwiz is led by chartered accountants (ICAI) and cost and management accountants (ICMAI, CIMA/CGMA, CIPFA affiliate), with directors bringing 10 to 30+ years of practice. Our team works daily in Xero, QuickBooks Online and Desktop, Sage, IRIS, CCH, CaseWare, TaxCalc, FreeAgent, Zoho, BrightPay, Moneysoft, Capium and KashFlow. We are also an ACCA Approved Employer (Gold) for trainee development.' },
  { q: 'How do you make sure the work is accurate and on time?', a: 'Every file goes through a preparer, then a senior reviewer, before it reaches you. Your engagement manager tracks deadlines and sends a weekly update.' },
  { q: 'How does pricing work, and how do we get started?', a: 'Choose a dedicated resource, fixed hours each month, per hour, or a fixed price per job, and switch between them any time. Start with a free trial on real work. We then handle the handover from your outgoing bookkeeper and onboard you in about two weeks.' },
  { q: 'Who leads Stellarwiz?', a: 'Founder and Director CMA Malhar Dalwadi, Director CA Shuchi Dalwadi and Strategic Advisor CMA Ashwin Dalwadi, President of ICMAI for 2023–24.' },
]
