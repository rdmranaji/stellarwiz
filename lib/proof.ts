// Proof supplied by Stellarwiz (Malhar Dalwadi, "Points for Website", 8 Dec 2026)
// and their Google Business Profile. No client names are published (GDPR).

export const STATS: { value: string; label: string }[] = [
  { value: '30+', label: 'Skilled accounting professionals' },
  { value: '100+', label: 'Clients supported' },
  { value: '12+', label: 'Industry sectors' },
  { value: '30+', label: 'Years of professional heritage' },
  { value: '98%', label: 'On-time delivery in a reported case study' },
]

export const REVIEW_TIERS = 'Two-tier or three-tier review on every file, depending on the engagement'

export type CaseStudy = {
  slug: string
  title: string
  /** Shown as a small tag, e.g. "UK" */
  region?: string
  summary: string
  facts: [string, string][]
  /** Headline numbers for cards */
  highlights: { value: string; label: string }[]
  quote?: string
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'scaling-a-uk-accounting-practice',
    title: 'Scaling a UK accounting practice',
    region: 'UK',
    summary:
      'An established accounting practice serving more than 400 SMEs needed a scalable way to handle growing accounting and compliance workloads. Through a structured outsourcing model covering bookkeeping, payroll and year-end accounting, the practice cut processing costs by 35%, turned work around 60% faster in peak periods and delivered 98% of work on time. It increased client handling capacity by 30% without additional recruitment.',
    facts: [
      ['Type of firm', 'Established accounting and advisory practice'],
      ['Firm size', '25-partner accounting practice'],
      ['Clients served by the firm', '400+ SMEs'],
      ['Services', 'Bookkeeping, payroll and year-end accounting support'],
      ['Processing cost reduction', '35%'],
      ['Peak-season turnaround', '60% faster'],
      ['On-time delivery', '98%'],
      ['Extra client capacity', '30% without additional recruitment'],
    ],
    highlights: [
      { value: '35%', label: 'lower processing costs' },
      { value: '60%', label: 'faster in peak season' },
      { value: '98%', label: 'on-time delivery' },
    ],
  },
  {
    slug: 'accounting-outsourcing-for-a-professional-firm',
    title: 'Back-office delivery for an advisory firm',
    summary:
      'An accounting and corporate advisory practice serving more than 250 businesses needed a scalable back-office delivery model. Outsourcing improved operational cost efficiency by 40%, made client onboarding three times faster and kept accounting records consistently audit-ready, so the firm could focus on client relationships and growth.',
    facts: [
      ['Type of firm', 'Accounting and corporate advisory practice'],
      ['Firm size', '15-partner firm'],
      ['Clients served by the firm', '250+ SMEs and holding companies'],
      ['Services', 'Accounting and back-office processing support'],
      ['Cost efficiency', '40% improvement'],
      ['Client onboarding', 'Three times faster'],
      ['Audit-ready accuracy', '99%'],
      ['Client attrition', 'Zero during the reported engagement'],
    ],
    highlights: [
      { value: '40%', label: 'better cost efficiency' },
      { value: '3×', label: 'faster client onboarding' },
      { value: '99%', label: 'audit-ready accuracy' },
    ],
  },
  {
    slug: 'flexible-capacity-for-a-uk-practice',
    title: 'Flexible capacity for a UK practice',
    region: 'UK',
    summary:
      'An independent accounting practice needed more capacity for a growing client portfolio without expanding its own premises or headcount. Stellarwiz set up a dedicated-resource model: about two accountants working only for the practice, with predictable monthly costs and continuity, while the practice kept control of client relationships and final sign-off.',
    facts: [
      ['Type of firm', 'Independent accounting practice'],
      ['Engagement model', 'Dedicated accounting resources'],
      ['Team', 'About two dedicated accountants'],
      ['Services', 'Accounting and back-office support'],
      ['Objective', 'Scalable capacity without local recruitment'],
    ],
    highlights: [
      { value: '2', label: 'dedicated accountants' },
      { value: 'Fixed', label: 'predictable monthly cost' },
      { value: '0', label: 'local hires needed' },
    ],
  },
  {
    slug: 'continuous-improvement-in-accounting-operations',
    title: 'Getting a working relationship back on track',
    summary:
      'An accounting services practice needed a partner that would adapt to its own processes as they changed. Through regular communication, structured feedback and continuous process improvement, Stellarwiz streamlined its accounting workflows and resolved earlier operational issues.',
    facts: [
      ['Type of firm', 'Accounting services practice'],
      ['Services', 'Outsourced accounting and operational support'],
      ['Approach', 'Continuous feedback and process improvement'],
      ['Outcome', 'Smoother workflow; earlier operational issues resolved'],
    ],
    highlights: [
      { value: 'Regular', label: 'feedback and process reviews' },
      { value: 'Resolved', label: 'earlier operational issues' },
    ],
    quote: 'Everything’s heading in the right direction now.',
  },
]

/** Public Google reviews (Google Business Profile, 5.0 average). Firm names shortened to initials. */
export const GOOGLE_RATING = { score: '5.0', count: 4, url: 'https://share.google/zHSYFAUJCBBEP4dat' }
export const REVIEWS: { quote: string; who: string }[] = [
  {
    quote: 'Stellar Wiz have been an invaluable resource when my firm needed their professional support. They never let me down and I highly recommend them as an outsourced partner. Malhar and his team are very responsive and take on feedback very well.',
    who: 'Alam B., accounting firm owner',
  },
  { quote: 'It has been a great experience working with Stellarwiz. Their communication and support has been invaluable to the team.', who: 'J.G., accounting practice' },
  { quote: 'A really great resource. Fast, efficient and good communication. Superb.', who: 'Gray, client' },
]

export const PRICING_DISCLAIMER =
  'All prices are indicative starting prices. Final pricing depends on the scope of work, transaction volume, complexity, accounting software, experience requirements and agreed service levels. Applicable taxes and third-party software charges are excluded unless expressly included in the quotation.'
