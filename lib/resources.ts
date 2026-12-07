import type { CountryCode } from './countries'

// Country compliance guides for offshoring accounting work. Facts checked against primary
// sources (Dec 2026): 26 CFR 301.7216-2/-3, TPB outsourcing guidance, GOV.UK MTD pages, UAE PDPL 45/2021.

export type Rule = { name: string; what: string; how: string }
export type Guide = { title: string; h1: string; description: string; answer: string; rules: Rule[]; source: { label: string; url: string }[] }

export const GUIDES: Record<CountryCode, Guide> = {
  uk: {
    title: 'Outsourcing Accounting Offshore: UK GDPR & ICO Guide',
    h1: 'Outsourcing accounting work offshore: what UK practices must get right',
    description: 'UK GDPR, international transfers and ICO expectations when a UK practice outsources bookkeeping, payroll or tax work to India.',
    answer: 'UK practices can outsource accounting work to India lawfully. You stay the controller, so you need a written processing contract, a lawful transfer mechanism (the IDTA or the UK Addendum to the EU standard contractual clauses, plus a transfer risk assessment), proper security, and a privacy notice that tells clients their data may be processed overseas.',
    rules: [
      { name: 'Processor contract (Article 28)', what: 'A written contract must set out what the processor may do with personal data and how it protects it.', how: 'We sign a data processing agreement and an NDA before any work starts.' },
      { name: 'International transfers (Chapter V)', what: 'India has no UK adequacy decision, so transfers need appropriate safeguards: the ICO’s International Data Transfer Agreement (IDTA) or the UK Addendum to the EU SCCs, plus a transfer risk assessment.', how: 'We sign the IDTA or Addendum with you and support your transfer risk assessment.' },
      { name: 'Security (Article 32)', what: 'Appropriate technical and organisational measures for the risk.', how: 'ISO 27001 certified: VPN, encryption, blocked USB and printers, activity logs, 24/7 CCTV.' },
      { name: 'Transparency', what: 'Your privacy notice should say client data may be processed outside the UK.', how: 'We give you wording you can add to your engagement letter and privacy notice.' },
      { name: 'Professional body rules', what: 'ICAEW, ACCA and AAT members remain responsible for confidentiality and quality of outsourced work.', how: 'Every file is reviewed by a senior before it reaches you; you sign off.' },
    ],
    source: [{ label: 'ICO: international transfers', url: 'https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/international-transfers/' }],
  },
  eu: {
    title: 'Outsourcing Accounting to India: EU GDPR Guide',
    h1: 'Outsourcing accounting work to India under EU GDPR',
    description: 'EU GDPR rules for European firms outsourcing bookkeeping, VAT and payroll work to India: processor contracts, SCCs and security.',
    answer: 'European firms can outsource accounting work to India under GDPR. India has no EU adequacy decision, so you need a processor agreement under Article 28, the European Commission’s standard contractual clauses (SCCs) with a transfer impact assessment, appropriate security, and transparency towards clients.',
    rules: [
      { name: 'Processor agreement (Article 28)', what: 'A binding contract covering instructions, confidentiality, security and sub-processors.', how: 'We sign a GDPR data processing agreement and NDAs.' },
      { name: 'Standard contractual clauses (Article 46)', what: 'Transfers to India need the 2021 SCCs (controller-to-processor module) and a transfer impact assessment.', how: 'We sign the SCCs and support your transfer impact assessment.' },
      { name: 'Security (Article 32)', what: 'Measures appropriate to the risk.', how: 'ISO 27001 certified controls, need-to-know access, logged activity.' },
      { name: 'Records and transparency', what: 'Record the processing and tell clients about transfers outside the EEA.', how: 'We provide the details you need for your records and privacy notice.' },
    ],
    source: [{ label: 'European Commission: standard contractual clauses', url: 'https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/standard-contractual-clauses-scc_en' }],
  },
  us: {
    title: 'IRS Section 7216: Outsourcing Tax Prep Offshore (Guide)',
    h1: 'Outsourcing tax preparation offshore: Section 7216 and data security',
    description: 'What US CPA firms must do before sending tax return information to an offshore team: Section 7216 consent, SSN rules and the FTC Safeguards Rule.',
    answer: 'US firms can outsource tax preparation offshore if they follow Section 7216. Before any tax return information goes to a preparer outside the United States, you need the taxpayer’s written consent in the IRS-prescribed format. Social Security numbers carry extra limits, and your firm also needs a written information security plan under the FTC Safeguards Rule.',
    rules: [
      { name: 'Taxpayer consent (Reg. 301.7216-3)', what: 'Written consent is required before disclosing tax return information to a preparer located outside the United States, using the format set out in Rev. Proc. 2013-14.', how: 'We give you a consent template to add to your engagement process.' },
      { name: 'Social Security numbers', what: 'SSNs may be disclosed offshore only with the taxpayer’s consent and where both preparers maintain an adequate data protection safeguard.', how: 'We work inside your systems through controlled access under ISO 27001 controls; SSNs can be masked where your workflow allows.' },
      { name: 'FTC Safeguards Rule / WISP', what: 'Tax preparers must keep a written information security program (see IRS Publications 4557 and 5708).', how: 'Our ISO 27001 controls and documentation slot into your WISP.' },
      { name: 'Circular 230 and professional standards', what: 'You remain responsible for the accuracy of returns you sign.', how: 'Preparer, senior reviewer, then your sign-off on every return.' },
    ],
    source: [{ label: '26 CFR § 301.7216-3', url: 'https://www.law.cornell.edu/cfr/text/26/301.7216-3' }],
  },
  ca: {
    title: 'Outsourcing Accounting Offshore: PIPEDA Guide for Canada',
    h1: 'Outsourcing accounting work offshore from Canada: PIPEDA and Quebec Law 25',
    description: 'How Canadian firms can outsource bookkeeping and tax work offshore under PIPEDA, and what Quebec Law 25 adds.',
    answer: 'Canadian firms can outsource accounting work offshore under PIPEDA. The firm stays accountable for personal information it transfers for processing, so it needs a contract that gives comparable protection and should tell clients their information may be processed outside Canada. In Quebec, Law 25 also requires a privacy impact assessment before transferring personal information outside the province.',
    rules: [
      { name: 'Accountability (PIPEDA Principle 1)', what: 'You remain responsible for information transferred to a third party for processing.', how: 'Contract, NDA and ISO 27001 controls give comparable protection.' },
      { name: 'Openness', what: 'Tell clients their information may be processed in another country.', how: 'We provide wording for your engagement letter and privacy policy.' },
      { name: 'Quebec Law 25', what: 'A privacy impact assessment is required before personal information leaves Quebec.', how: 'We answer your assessment questionnaire and document our safeguards.' },
      { name: 'CPA Canada professional standards', what: 'Confidentiality and quality control stay with the firm.', how: 'Senior review on every file; you sign off.' },
    ],
    source: [{ label: 'Office of the Privacy Commissioner of Canada', url: 'https://www.priv.gc.ca/' }],
  },
  au: {
    title: 'Offshoring Tax & BAS Work: TPB and Privacy Act Guide',
    h1: 'Offshoring tax and BAS work from Australia: TPB and Privacy Act rules',
    description: 'What Australian tax and BAS agents must do when offshoring work: TPB client permission, Code of Professional Conduct and APP 8.',
    answer: 'Australian tax and BAS agents can offshore work, but the TPB says the agent stays responsible. You need the client’s permission before disclosing their information to an overseas provider, telling them who will receive it and where it will be stored. Under the Privacy Act (APP 8), you also remain accountable for how the overseas provider handles personal information.',
    rules: [
      { name: 'Client permission (TPB Code item 6)', what: 'Before disclosing a client’s information to an offshore provider, get permission and tell the client to whom and where it will be disclosed, including overseas storage.', how: 'We give you consent wording for your engagement letter.' },
      { name: 'Competence and supervision', what: 'Work done offshore must be competent under Australian tax law, with supervision and control by the registered agent.', how: 'Our team is trained in Australian tax and BAS; every file is reviewed, and you sign off.' },
      { name: 'APP 8 cross-border disclosure', what: 'Take reasonable steps so the overseas recipient handles personal information consistently with the APPs.', how: 'Contract, NDA and ISO 27001 controls.' },
      { name: 'Data security', what: 'Protect client data from misuse and unauthorised access.', how: 'VPN, encryption, blocked removable media, logged access, 24/7 CCTV.' },
    ],
    source: [{ label: 'TPB: outsourcing and offshoring', url: 'https://www.tpb.gov.au/outsourcing-and-offshoring' }],
  },
  nz: {
    title: 'Outsourcing Accounting Offshore: NZ Privacy Act Guide',
    h1: 'Outsourcing accounting work offshore from New Zealand: Privacy Act 2020',
    description: 'How NZ accounting practices can use an offshore provider under the Privacy Act 2020, including section 11 and IPP 12.',
    answer: 'NZ practices can use an offshore accounting provider under the Privacy Act 2020. When the provider only processes information on your behalf, the information is treated as held by your practice (section 11), so you stay responsible for it. Your contract should make sure it is protected to New Zealand standards.',
    rules: [
      { name: 'Service providers (section 11)', what: 'Information held by an overseas provider on your behalf is treated as held by you; you remain responsible.', how: 'We process only on your instructions, under contract and NDA.' },
      { name: 'IPP 5 storage and security', what: 'Reasonable safeguards against loss, misuse and unauthorised access.', how: 'ISO 27001 certified controls.' },
      { name: 'IPP 12 cross-border disclosure', what: 'Applies when information is disclosed overseas for the recipient’s own purposes.', how: 'We never use client data for our own purposes.' },
    ],
    source: [{ label: 'Office of the Privacy Commissioner (NZ)', url: 'https://www.privacy.org.nz/' }],
  },
  hk: {
    title: 'Outsourcing Accounting Offshore: Hong Kong PDPO Guide',
    h1: 'Outsourcing accounting work offshore from Hong Kong: the PDPO',
    description: 'How Hong Kong firms can use an offshore accounting provider under the Personal Data (Privacy) Ordinance.',
    answer: 'Hong Kong firms can outsource accounting work offshore under the PDPO. The firm remains liable for what its data processor does, so it must use contractual or other means to prevent data being kept longer than needed and to protect it against unauthorised access. The PCPD publishes recommended model clauses for cross-border transfers.',
    rules: [
      { name: 'Data processors (DPP 2 and DPP 4)', what: 'Use contractual or other means to control retention and security when engaging a processor.', how: 'Data processing contract and NDA before work starts.' },
      { name: 'Liability for agents', what: 'A data user is liable for acts done by its agent with its authority.', how: 'Senior review on every file; you keep full control and sign-off.' },
      { name: 'Cross-border transfers', what: 'The PCPD recommends model contractual clauses for transfers outside Hong Kong.', how: 'We sign the PCPD recommended clauses on request.' },
    ],
    source: [{ label: 'PCPD: cross-border data transfers', url: 'https://www.pcpd.org.hk/' }],
  },
  ae: {
    title: 'Outsourcing Accounting Offshore: UAE PDPL Guide',
    h1: 'Outsourcing accounting work offshore from the UAE: the PDPL',
    description: 'What UAE businesses and firms should know about the Personal Data Protection Law when outsourcing accounting work outside the UAE.',
    answer: 'The UAE’s Personal Data Protection Law (Federal Decree-Law No. 45 of 2021) allows transfers outside the UAE to countries with adequate protection, and otherwise in limited cases such as under a contract that provides an adequate level of protection. DIFC and ADGM have their own separate data protection regimes. Check the latest UAE Data Office guidance before you transfer.',
    rules: [
      { name: 'Cross-border transfers (Articles 22 and 23)', what: 'Transfers are allowed to adequate jurisdictions, or in limited cases such as under a contract that requires adequate protection.', how: 'We sign a data processing contract with protection clauses.' },
      { name: 'Free zones', what: 'Firms in DIFC or ADGM follow their own data protection laws.', how: 'We align our contract to your regime.' },
      { name: 'Tax records', what: 'Keep VAT and corporate tax records for the periods the FTA requires.', how: 'Your records stay in your systems; we work inside them.' },
    ],
    source: [{ label: 'UAE Federal Decree-Law No. 45 of 2021', url: 'https://uaelegislation.gov.ae/en/legislations/1972' }],
  },
}

export const PARTNER_CHECKS: [string, string][] = [
  ['Certified information security', 'Ask for a current ISO 27001 certificate, not just a policy document.'],
  ['A signed data contract', 'GDPR processing agreement, transfer clauses for your country, and an NDA before any data moves.'],
  ['Who reviews the work', 'Every file should be prepared and then reviewed by someone senior before it reaches you.'],
  ['Local technical knowledge', 'Training in your country’s rules: MTD and VAT, 1040s, BAS, GST, profits tax or UAE VAT.'],
  ['Your software, not theirs', 'They should work in Xero, QuickBooks, IRIS, CCH or whatever you already use.'],
  ['Qualified leadership', 'Look for chartered or certified accountants running the delivery, not just sales staff.'],
  ['A free trial on real work', 'Judge quality on your own files before you commit.'],
  ['Flexible engagement', 'Dedicated, fixed hours, hourly and per-job options, with freedom to switch.'],
  ['Clear pricing', 'Rates or a written quote up front, with no lock-in.'],
  ['One accountable contact', 'An engagement manager who sends regular updates and answers quickly.'],
  ['Time-zone advantage', 'Work done while you sleep and back on your desk in the morning.'],
  ['References and reviews', 'Independent reviews you can read, even if client names stay confidential.'],
]

export type Deadline = { when: string; what: string }
export const DEADLINES: Partial<Record<CountryCode, { title: string; h1: string; description: string; intro: string; groups: { title: string; items: Deadline[] }[] }>> = {
  uk: {
    title: 'UK Tax Deadlines 2027 for Accounting Practices',
    h1: 'UK tax deadlines for accounting practices',
    description: 'Key UK tax and filing deadlines for practices: Self Assessment, MTD for Income Tax, payroll, VAT, corporation tax and Companies House.',
    intro: 'The dates that shape a UK practice’s year. Plan your capacity around them, and bring in extra hands before the peaks.',
    groups: [
      { title: 'Self Assessment and MTD for Income Tax', items: [
        { when: '31 January', what: 'Online Self Assessment returns and balancing payment due; first payment on account' },
        { when: '7 February, 7 May, 7 August, 7 November', what: 'MTD for Income Tax quarterly update deadlines' },
        { when: '6 April', what: 'New tax year. MTD for Income Tax starts for qualifying income over £30,000 (2027) and over £20,000 (2028)' },
        { when: '31 July', what: 'Second payment on account' },
        { when: '5 October', what: 'Register for Self Assessment if newly chargeable' },
        { when: '31 October', what: 'Paper Self Assessment returns' },
      ] },
      { title: 'Payroll', items: [
        { when: 'On or before payday', what: 'RTI Full Payment Submission' },
        { when: '22nd of each month', what: 'PAYE and National Insurance payment (electronic)' },
        { when: '31 May', what: 'P60s to employees' },
        { when: '6 July', what: 'P11D and P11D(b) forms' },
        { when: '22 July', what: 'Class 1A National Insurance payment (electronic)' },
      ] },
      { title: 'Companies and VAT', items: [
        { when: '1 month and 7 days after the VAT period', what: 'VAT return and payment under MTD' },
        { when: '9 months and 1 day after year end', what: 'Corporation tax payment (most companies)' },
        { when: '9 months after year end', what: 'Private company accounts to Companies House' },
        { when: '12 months after year end', what: 'Company tax return (CT600)' },
      ] },
    ],
  },
  us: {
    title: 'US Tax Deadlines 2027 for CPA Firms (Tax Season Calendar)',
    h1: 'US tax season calendar for CPA firms',
    description: 'Key 2027 US federal tax deadlines for CPA firms: W-2s and 1099s, 1065 and 1120-S, 1040 and 1120, extensions and estimates.',
    intro: 'The federal dates that drive a CPA firm’s busy season (for calendar-year filers). When a date falls on a weekend or holiday, it moves to the next business day.',
    groups: [
      { title: 'Information returns and payroll', items: [
        { when: 'January 31', what: 'W-2s and 1099-NEC to recipients and the IRS / SSA; Q4 Form 941' },
        { when: 'April 30, July 31, October 31', what: 'Quarterly Form 941' },
      ] },
      { title: 'Business returns', items: [
        { when: 'March 15', what: 'Partnership (1065) and S corporation (1120-S) returns, or extension' },
        { when: 'April 15', what: 'C corporation (1120) returns for calendar-year corporations, or extension' },
        { when: 'September 15', what: 'Extended 1065 and 1120-S returns' },
        { when: 'October 15', what: 'Extended 1120 returns' },
      ] },
      { title: 'Individuals', items: [
        { when: 'January 15', what: 'Q4 estimated tax payment (prior year)' },
        { when: 'April 15', what: 'Form 1040 returns or extension; Q1 estimated tax' },
        { when: 'June 15', what: 'Q2 estimated tax' },
        { when: 'September 15', what: 'Q3 estimated tax' },
        { when: 'October 15', what: 'Extended Form 1040 returns' },
      ] },
    ],
  },
}
