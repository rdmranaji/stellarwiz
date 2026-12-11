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
  hk: [
    {
      key: 'accounting', slug: 'outsourced-accounting-services', kind: 'service',
      title: 'Outsourced Accounting Services in Hong Kong',
      description: 'Offshore accounting team for Hong Kong firms: bookkeeping, profits tax, audit support and MPF payroll, reviewed before it reaches you.',
      h1: 'Outsourced accounting for Hong Kong firms',
      keyword: 'outsourced accounting services Hong Kong',
      query: 'offshore accounting support for a Hong Kong accounting firm',
      intent: 'Deciding',
      answer: 'Stellarwiz gives Hong Kong accounting firms and businesses a dedicated offshore team for bookkeeping, profits tax workings, audit-ready schedules and MPF payroll. Staff work in your software and to your checklists, a senior reviewer checks every file, and the first 10 hours are free.',
      includes: ['Bookkeeping and reconciliations', 'Profits tax return workings', 'Audit-ready financial statements and schedules', 'Payroll and MPF reconciliations', 'Management accounts'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'bookkeeping', slug: 'bookkeeping-services', kind: 'service',
      title: 'Bookkeeping Services Hong Kong (Outsourced)',
      description: 'Outsourced bookkeeping for Hong Kong companies and accounting firms, kept audit-ready and checked by a senior reviewer.',
      h1: 'Bookkeeping that is ready for your annual audit',
      keyword: 'bookkeeping services Hong Kong',
      query: 'outsource bookkeeping for a Hong Kong limited company',
      intent: 'Deciding',
      answer: 'Hong Kong limited companies need proper books for their annual statutory audit. Stellarwiz keeps them current in Xero, QuickBooks or your own system, reconciles every bank and card account, and prepares the supporting schedules your auditor asks for, reviewed before they reach you.',
      includes: ['Monthly bookkeeping and bank reconciliations', 'Multi-currency accounts (HKD, USD, RMB)', 'Audit schedules and ledgers', 'Catch-up bookkeeping'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'personal-tax', slug: 'profits-tax-return-outsourcing', kind: 'service',
      title: 'Profits Tax Return Preparation Outsourcing (Hong Kong)',
      description: 'Profits tax computations and return workings for Hong Kong companies, prepared from audited accounts and reviewed before filing.',
      h1: 'Profits tax returns, prepared for your review',
      keyword: 'profits tax return preparation Hong Kong',
      query: 'who can prepare profits tax computations for my clients',
      intent: 'Deciding',
      answer: 'Stellarwiz prepares profits tax computations and return workings (BIR51 and BIR52) for Hong Kong firms and their clients, from the audited accounts. A senior reviewer checks each one before it goes to you for review and filing. We also prepare employer’s returns (IR56B).',
      includes: ['Profits tax computations (BIR51 / BIR52)', 'Employer’s returns (BIR56A / IR56B)', 'Supporting schedules', 'Tax-ready financial statements'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'audit', slug: 'audit-support-outsourcing', kind: 'service',
      title: 'Audit Support Outsourcing for Hong Kong Firms',
      description: 'Audit-ready workpapers and support for Hong Kong CPA firms, led by a chartered accountant. Scale up for audit season.',
      h1: 'Audit support for Hong Kong CPA firms',
      keyword: 'audit support outsourcing Hong Kong',
      query: 'extra audit staff for busy season in Hong Kong',
      intent: 'Deciding',
      answer: 'Every Hong Kong limited company needs an annual audit, so CPA firms feel the squeeze every season. Stellarwiz prepares audit-ready workpapers, lead schedules and documentation to your methodology, led by a chartered accountant, so your partners can focus on review and sign-off.',
      includes: ['Lead schedules and workpapers', 'Bank and confirmation reconciliations', 'Draft financial statements', 'Documentation to your audit methodology'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'payroll', slug: 'payroll-mpf-outsourcing', kind: 'service',
      title: 'Payroll & MPF Outsourcing in Hong Kong',
      description: 'Payroll processing and MPF contribution reconciliations for Hong Kong companies, checked twice every run.',
      h1: 'Payroll and MPF, checked twice every run',
      keyword: 'payroll outsourcing Hong Kong MPF',
      query: 'outsource payroll and MPF calculations',
      intent: 'Deciding',
      answer: 'Stellarwiz runs payroll for Hong Kong companies and accounting firms’ clients: monthly pay runs, payslips, MPF contribution calculations and reconciliations, and year-end employer’s returns. A second person checks every run before it goes to you for approval.',
      includes: ['Monthly pay runs and payslips', 'MPF contribution calculations and reconciliations', 'Employer’s returns (IR56B)', 'Payroll journals'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'pricing', slug: 'pricing', kind: 'pricing',
      title: 'Outsourced Accounting Costs in Hong Kong (HKD)',
      description: 'What outsourced accounting costs in Hong Kong: dedicated, fixed hours, per hour or job-based. Get a tailored HKD quote.',
      h1: 'What outsourced accounting costs in Hong Kong',
      keyword: 'outsourced accounting cost Hong Kong',
      query: 'how much does outsourced bookkeeping cost in Hong Kong',
      intent: 'Comparing',
      answer: 'Hong Kong firms can work with Stellarwiz with a dedicated resource (about 160 hours a month), fixed hours, per hour, or a fixed price per job. Rates start at HK$125 an hour, HK$8,250 a month part-time and HK$15,500 a month full-time. Answer a few quick questions below for a tailored HKD quote. Every option includes senior review and a 10-hour free trial.',
    },
  ],
  ae: [
    {
      key: 'accounting', slug: 'outsourced-accounting-services', kind: 'service',
      title: 'Outsourced Accounting Services in Dubai & UAE',
      description: 'Offshore accounting team for UAE firms and businesses: bookkeeping, VAT, corporate tax and WPS payroll, reviewed before it reaches you.',
      h1: 'Outsourced accounting for Dubai and UAE firms',
      keyword: 'outsourced accounting services Dubai',
      query: 'accounting outsourcing company for UAE businesses',
      intent: 'Deciding',
      answer: 'Stellarwiz gives accounting firms and businesses in Dubai and across the UAE a dedicated offshore team for bookkeeping, VAT returns, corporate tax workings and WPS payroll. Staff work in your software and to your checklists, a senior reviewer checks every file, and the first 10 hours are free.',
      includes: ['Bookkeeping and reconciliations', 'VAT return preparation', 'Corporate tax workings and returns', 'WPS payroll', 'Management accounts'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'indirect-tax', slug: 'vat-return-outsourcing', kind: 'service',
      title: 'VAT Return Services in the UAE (Outsourced)',
      description: 'UAE VAT return preparation and the bookkeeping behind it, reviewed before you file with the FTA.',
      h1: 'UAE VAT returns, prepared and reviewed',
      keyword: 'VAT return services UAE',
      query: 'who can prepare VAT returns for my clients in Dubai',
      intent: 'Deciding',
      answer: 'Stellarwiz prepares UAE VAT returns for firms and businesses from reconciled books, checks input and output VAT against invoices, and hands each return to you for review before you file with the Federal Tax Authority (FTA).',
      includes: ['VAT return preparation', 'Input and output VAT reconciliations', 'VAT-ready bookkeeping', 'Records kept for FTA review'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'corporate-tax', slug: 'corporate-tax-outsourcing', kind: 'service',
      title: 'UAE Corporate Tax Return Preparation (Outsourced)',
      description: 'UAE corporate tax computations and return workings, prepared from your financial statements and reviewed before filing.',
      h1: 'UAE corporate tax, prepared for your review',
      keyword: 'UAE corporate tax return preparation',
      query: 'help preparing UAE corporate tax returns for clients',
      intent: 'Deciding',
      answer: 'Stellarwiz prepares UAE corporate tax computations, return workings and tax-ready financial statements for accounting firms and businesses. A senior reviewer checks each file before it goes to you or your tax agent for filing.',
      includes: ['Corporate tax computations', 'Tax-ready financial statements', 'Return workings and schedules', 'Supporting documentation'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'bookkeeping', slug: 'bookkeeping-services', kind: 'service',
      title: 'Bookkeeping Services in Dubai (Outsourced)',
      description: 'Outsourced bookkeeping for Dubai and UAE companies, VAT-ready and checked by a senior reviewer.',
      h1: 'Bookkeeping for Dubai businesses, VAT-ready every month',
      keyword: 'bookkeeping services Dubai',
      query: 'outsource bookkeeping for a Dubai company',
      intent: 'Deciding',
      answer: 'Stellarwiz keeps UAE companies’ books current in Xero, QuickBooks, Zoho or your own system, reconciles every bank account, and keeps records VAT- and corporate-tax-ready. A senior reviewer checks the work before it reaches you.',
      includes: ['Monthly bookkeeping and reconciliations', 'Multi-currency accounts (AED, USD)', 'Accounts payable and receivable', 'Catch-up bookkeeping'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'payroll', slug: 'payroll-wps-outsourcing', kind: 'service',
      title: 'Payroll & WPS Outsourcing in the UAE',
      description: 'Monthly payroll and WPS salary files for UAE companies, with end-of-service gratuity calculations, checked twice every run.',
      h1: 'Payroll and WPS files, checked twice every run',
      keyword: 'payroll outsourcing UAE WPS',
      query: 'outsource payroll and WPS for a UAE company',
      intent: 'Deciding',
      answer: 'Stellarwiz runs payroll for UAE companies and accounting firms’ clients: monthly pay runs, WPS salary files, leave and end-of-service gratuity calculations, and payroll journals. A second person checks every run before it goes to you for approval.',
      includes: ['Monthly pay runs and payslips', 'WPS salary information files', 'Gratuity and leave calculations', 'Payroll journals'],
      faqs: [SECURITY_FAQ, TRIAL_FAQ],
    },
    {
      key: 'pricing', slug: 'pricing', kind: 'pricing',
      title: 'Outsourced Accounting Costs in the UAE (AED)',
      description: 'What outsourced accounting costs in Dubai and the UAE: dedicated, fixed hours, per hour or job-based. Get a tailored AED quote.',
      h1: 'What outsourced accounting costs in the UAE',
      keyword: 'outsourced accounting cost Dubai',
      query: 'how much does outsourced accounting cost in Dubai',
      intent: 'Comparing',
      answer: 'UAE firms and businesses can work with Stellarwiz with a dedicated resource (about 160 hours a month), fixed hours, per hour, or a fixed price per job. Rates start at AED 60 an hour, AED 3,850 a month part-time and AED 7,250 a month full-time. Answer a few quick questions below for a tailored AED quote. Every option includes senior review and a 10-hour free trial.',
    },
  ],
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
      includes: ['Statutory accounts for limited companies', 'Working papers to your template', 'Corporation tax computations, CT600 preparation support and supporting tax schedules for review and submission by the authorised UK tax professional', 'Sole trader and partnership accounts'],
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
      answer: 'UK practices can work with Stellarwiz in four ways: dedicated full-time (about 160 hours a month), part-time (about 80 hours), hourly as needed, or a fixed price per job after we review the scope. Rates start at £12 an hour, £800 a month part-time and £1,500 a month full-time. Every option includes senior review and an engagement manager.',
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
      description: 'Offshore accountants for US CPA firms: bookkeeping, tax prep, payroll and sales tax, reviewed before it reaches you. From $16/hr. 10 hours free.',
      h1: 'Outsourced accounting for CPA firms',
      keyword: 'outsourced accounting for CPA firms',
      query: 'who can handle overflow work for my CPA firm',
      intent: 'Deciding',
      answer: 'Stellarwiz gives US CPA firms a dedicated offshore team for bookkeeping, 1040 and business tax prep, payroll and sales tax. Staff work in your software and to your checklists, and a senior reviewer checks every file before it comes back. Rates start at $16 an hour and the first 10 hours are free.',
      includes: ['Bookkeeping and month-end close', '1040, 1120, 1120-S and 1065 preparation', 'Payroll processing', 'Multi-state sales tax', 'Financial statements'],
      faqs: [SECURITY_FAQ, { q: 'Which software do you use?', a: 'We work in your systems. Our team works in QuickBooks Online and Desktop, Xero, Sage Intacct and NetSuite, and in Drake Tax, UltraTax CS, Lacerte and ProSeries for tax, subject to resource availability.' }, TRIAL_FAQ],
    },
    {
      key: 'bookkeeping', slug: 'outsourced-bookkeeping-services', kind: 'service',
      title: 'Outsourced Bookkeeping Services for CPA Firms',
      description: 'Offshore bookkeepers for your QuickBooks and Xero clients. Reconciled, reviewed and on time. From $16 an hour.',
      h1: 'Outsourced bookkeeping for your QuickBooks and Xero clients',
      keyword: 'outsourced bookkeeping services',
      query: 'reliable offshore bookkeeper for QuickBooks clients',
      intent: 'Deciding',
      answer: 'Stellarwiz bookkeepers keep your clients’ books current in QuickBooks or Xero: categorising transactions, reconciling bank and card accounts, and closing each month. A senior reviewer checks the work before it reaches you. Bookkeeping starts at $16 an hour, or $2,000 a month full-time.',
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
      answer: 'Yes. Stellarwiz tax preparers prepare 1040s and business returns (1120, 1120-S, 1065) in your tax software from the documents you upload. A senior reviewer checks every return, and you review and e-file. Tax preparer rates are quoted to your volume and software.',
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
      description: 'Offshore accountants from $16/hr, $1,100/month part-time or $2,000/month full-time. Hourly, part-time, full-time or fixed price.',
      h1: 'What an offshore accountant costs',
      keyword: 'offshore accountant hourly rate',
      query: 'how much does an offshore accountant cost per hour',
      intent: 'Comparing',
      answer: 'At Stellarwiz, bookkeeping and accounting support starts at $16 an hour, $1,100 a month part-time (about 80 hours) or $2,000 a month full-time (about 160 hours). Tax preparers, senior accountants and CPA-level reviewers are quoted to your scope. Every plan includes senior review, an engagement manager and a 10-hour free trial.',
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
      answer: 'Yes. Stellarwiz prepares T1 personal and T2 corporate returns for Canadian firms in your tax software, from the records you share. A senior reviewer checks each return, and you review and file. We work in TaxCycle, Taxprep and ProFile, subject to permitted use and resource availability.',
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
      answer: 'Canadian firms can work with Stellarwiz full-time (about 160 hours a month), part-time (about 80 hours), hourly, or at a fixed price per job. Rates start at C$23 an hour, C$1,500 a month part-time and C$2,850 a month full-time. Every option includes senior review, an engagement manager and a 10-hour free trial.',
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
      answer: 'Stellarwiz prepares SMSF financial statements, member statements and fund tax returns for Australian practices,. Each fund is checked by a senior reviewer so the file reaches you ready for review and audit. Our team works within your preferred SMSF accounting and administration software, subject to agreed software compatibility and specialist resource availability.',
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
      answer: 'Australian practices can work with Stellarwiz full-time (about 160 hours a month), part-time (about 80 hours), hourly, or at a fixed price per job. Rates start at A$24 an hour, A$1,550 a month part-time and A$2,950 a month full-time. Every option includes senior review, an engagement manager and a 10-hour free trial.',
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
      answer: 'NZ practices can work with Stellarwiz full-time (about 160 hours a month), part-time (about 80 hours), hourly, or at a fixed price per job. Rates start at NZ$29 an hour, NZ$1,900 a month part-time and NZ$3,600 a month full-time. Every option includes senior review, an engagement manager and a 10-hour free trial.',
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
      answer: 'Stellarwiz prepares VAT returns and the bookkeeping behind them for European firms and businesses, in your systems. A senior reviewer checks each return before it goes to you or your local adviser for filing. Our European VAT compliance support covers Ireland, Germany, France, the Netherlands, Belgium, Spain, Italy, Portugal, Austria, Denmark, Sweden, Finland, Luxembourg and other EU markets, subject to country-specific service capabilities.',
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
      answer: 'European firms can work with Stellarwiz full-time (about 160 hours a month), part-time (about 80 hours), hourly, or at a fixed price per job. Rates start at €15 an hour, €960 a month part-time and €1,800 a month full-time. Every option includes senior review, an engagement manager and a 10-hour free trial.',
    },
  ],
}

/** Hub (country home) SEO targets from the keyword map */
export const HUBS: Record<CountryCode, { title: string; description: string; keyword: string; query: string }> = {
  hk: { title: 'Outsourced Accounting Services Hong Kong | Stellarwiz', description: 'Offshore accounting for Hong Kong firms: bookkeeping, profits tax, audit support, MPF payroll. ISO 27001 certified, GDPR compliant. 10 hours free.', keyword: 'outsourced accounting services Hong Kong', query: 'offshore accounting support for a Hong Kong accounting firm' },
  ae: { title: 'Outsourced Accounting Services Dubai & UAE | Stellarwiz', description: 'Offshore accounting for UAE firms: bookkeeping, VAT, corporate tax, WPS payroll. ISO 27001 certified, GDPR compliant. 10 hours free.', keyword: 'outsourced accounting services Dubai', query: 'accounting outsourcing company for UAE businesses' },
  uk: { title: 'Outsourced Accounting Services UK | Stellarwiz', description: 'Offshore accounting team for UK accountancy practices: year-end, VAT & MTD, Self Assessment, payroll. ISO 27001. Try 10 hours free.', keyword: 'outsourced accounting services UK', query: 'who can take overflow work from my accountancy practice' },
  us: { title: 'Outsourced Accounting for CPA Firms | Stellarwiz US', description: 'Offshore accountants for US CPA firms: bookkeeping, tax prep, payroll, sales tax. From $16/hr, reviewed work, 10 hours free.', keyword: 'outsourced accounting for CPA firms', query: 'who can handle overflow work for my CPA firm' },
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

/** Indicative starting rates supplied by Stellarwiz (Dec 2026): hourly support, part-time (80 hrs/month), full-time (160 hrs/month). */
const START: Record<CountryCode, [number, number, number]> = {
  uk: [12, 800, 1500], us: [16, 1100, 2000], ca: [23, 1500, 2850], au: [24, 1550, 2950],
  nz: [29, 1900, 3600], eu: [15, 960, 1800], hk: [125, 8250, 15500], ae: [60, 3850, 7250],
}
/** UK and Europe know ACCA; elsewhere buyers look for CPA */
const reviewerTitle = (c: CountryCode) => (['uk', 'eu', 'hk', 'ae'].includes(c) ? 'Manager / CA / ACCA Reviewer' : 'Manager / CA / CPA Reviewer')
/** Rate card approved 11 Dec 2026 ("Stellarwiz_suggested_rate_card.xlsx"): [hourly, part-time 80 hrs, full-time 160 hrs].
 *  B2B = the rate for accounting firms (unchanged starting rate); then direct bookkeeper, senior, reviewer. */
const CARD: Record<CountryCode, [number, number, number][]> = {
  uk: [[12, 800, 1500], [14, 950, 1700], [18, 1250, 2250], [23, 1550, 2700]],
  us: [[16, 1100, 2000], [18, 1250, 2250], [24, 1650, 3000], [30, 2050, 3600]],
  ca: [[23, 1500, 2850], [26, 1800, 3200], [34, 2350, 4300], [43, 2900, 5150]],
  au: [[24, 1550, 2950], [27, 1850, 3300], [35, 2450, 4450], [44, 3000, 5300]],
  nz: [[29, 1900, 3600], [32, 2250, 4050], [43, 2950, 5400], [54, 3700, 6500]],
  eu: [[15, 960, 1800], [16, 1150, 2050], [22, 1500, 2700], [27, 1850, 3250]],
  hk: [[125, 8250, 15500], [140, 9700, 17450], [185, 12800, 23250], [235, 15900, 27900]],
  ae: [[60, 3850, 7250], [65, 4550, 8150], [87, 6000, 10900], [109, 7450, 13050]],
}
const rolesFor = (c: CountryCode): Role[] => {
  const names: [string, string][] = [['bk', 'B2B Bookkeeper / Accountant'], ['bd', 'Bookkeeper / Accountant'], ['sa', 'Senior Accountant'], ['mg', reviewerTitle(c)]]
  return names.map(([id, name], k) => { const [hourly, partTime, fullTime] = CARD[c][k]; return { id, name, hourly, partTime, fullTime } })
}

/** null = specialist rate quoted on request */
export const RATES: Record<CountryCode, Role[]> = {
  us: rolesFor('us'), uk: rolesFor('uk'), ca: rolesFor('ca'), au: rolesFor('au'), nz: rolesFor('nz'), eu: rolesFor('eu'), hk: rolesFor('hk'), ae: rolesFor('ae'),
}

/** "£12/hr" style starting price, using the country's symbol */
export const startPrice = (c: CountryCode, sym: string) => `${sym}${START[c][0]}`

// ---- Shared content from the client brief ----
export const INDUSTRIES = [
  'Manufacturing', 'Engineering', 'Retail', 'Wholesale', 'E-commerce', 'Real Estate', 'Construction',
  'Healthcare', 'Pharmaceuticals', 'Hospitality', 'IT & SaaS', 'Logistics', 'Professional Services',
].map((name) => ({ name, slug: name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') }))

export const CLIENT_TYPES = [
  'Accounting & CPA firms', 'Chartered Accountancy practices', 'Bookkeeping firms',
  'SMEs & start-ups', 'Corporate entities', 'Owner-managed businesses',
]

/** Local tax wording for the first main FAQ ("VAT" only for UK, UAE and Europe) */
const LOCAL_TAX: Record<string, string> = {
  uk: 'VAT and MTD', us: 'sales and use tax', ca: 'GST/HST', au: 'GST and BAS', nz: 'GST',
  eu: 'VAT', hk: 'Profits Tax, Employer’s Returns and MPF support', ae: 'VAT and Corporate Tax',
}
function servicesAnswer(cc?: string) {
  const tax = (cc && LOCAL_TAX[cc]) || 'indirect tax (VAT, GST and sales tax)'
  return `Bookkeeping, accounts payable and receivable, bank reconciliations, payroll, ${tax}, year-end accounts, tax return preparation, management reporting and month-end close. Tell us what’s piling up and we’ll match the right people to it.`
}

/** Main FAQs with the country's own tax wording */
export function mainFaqs(cc?: string): Faq[] {
  return MAIN_FAQS.map((f, i) => (i === 0 ? { ...f, a: servicesAnswer(cc) } : f))
}

export const MAIN_FAQS: Faq[] = [
  { q: 'What accounting and finance services do you offer?', a: servicesAnswer() },
  { q: 'How do you keep our data secure and compliant?', a: 'We are ISO 27001 certified for information security and ISO 9001 for quality, and we handle personal data in line with GDPR. Staff work behind firewalls and VPN, USB drives and printers are disabled, all activity is logged, the office has 24/7 CCTV, and an NDA is signed before any work starts.' },
  { q: 'What qualifications and software experience does your team have?', a: 'Stellarwiz is led by chartered accountants (ICAI) and cost and management accountants (ICMAI, CIMA/CGMA, CIPFA affiliate), with directors bringing 13 to 45+ years of practice. Our team works daily in Xero, QuickBooks Online and Desktop, Sage, IRIS, CCH, CaseWare, TaxCalc, FreeAgent, Zoho, BrightPay, Moneysoft, Capium and KashFlow. We are also an ACCA Approved Employer (Gold) for trainee development.' },
  { q: 'How do you make sure the work is accurate and on time?', a: 'Every file goes through a preparer, then a senior reviewer, before it reaches you. Your engagement manager tracks deadlines and sends a weekly update.' },
  { q: 'How does pricing work, and how do we get started?', a: 'Choose a dedicated resource, fixed hours each month, per hour, or a fixed price per job, and switch between them any time. Start with a free trial on real work. We then handle the handover from your outgoing bookkeeper and onboard you in about two weeks.' },
  { q: 'Who leads Stellarwiz?', a: 'Founder and Director CMA Malhar Dalwadi, Director CA Shuchi Dalwadi and Strategic Advisor CMA Ashwin Dalwadi, past President of ICMAI (2023–24) and a member of its Central Council (2023–27).' },
]
