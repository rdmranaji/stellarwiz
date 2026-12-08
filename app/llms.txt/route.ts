import { COUNTRIES } from '@/lib/countries'
import { HUBS, PAGES } from '@/lib/pages'
import { abs, p } from '@/lib/seo'
import { CASE_STUDIES, STATS, GOOGLE_RATING } from '@/lib/proof'

export const dynamic = 'force-static'

// A plain-text guide for AI assistants (ChatGPT, Perplexity, Claude) to the site's key pages.
export function GET() {
  const lines: string[] = [
    '# Stellarwiz Global Solutions',
    '',
    '> Finance and accounting outsourcing (KPO) for accounting firms, CPA and CA practices, bookkeeping firms and growing businesses in the UK, US, Canada, Australia, New Zealand and Europe, Hong Kong and the UAE. ISO 9001 and ISO 27001 certified. ACCA Approved Employer (Gold). Every file is prepared, then checked by a senior reviewer. 10-hour free trial.',
    '',
    `Contact: sales@stellarwiz.com · +44 7822 030667 (phone and WhatsApp)`,
    '',
    '## Key facts',
    ...STATS.map((s) => `- ${s.value} ${s.label.toLowerCase()}`),
    `- Google rating ${GOOGLE_RATING.score} (${GOOGLE_RATING.count} reviews)`,
    '- Two-tier or three-tier review on every file, depending on the engagement',
    '',
    `## Case studies (${abs(p('uk', 'case-studies'))})`,
    ...CASE_STUDIES.map((c) => `- ${c.title}: ${c.highlights.map((h) => `${h.value} ${h.label}`).join(', ')}`),
    '',
  ]
  for (const c of COUNTRIES) {
    lines.push(`## ${c.name}`, '', `- [${c.name} home](${abs(p(c.code))}): ${HUBS[c.code].description}`)
    for (const pg of PAGES[c.code]) lines.push(`- [${pg.h1}](${abs(p(c.code, pg.slug))}): ${pg.description}`)
    lines.push(`- [Case studies](${abs(p(c.code, 'case-studies'))})`, `- [FAQ](${abs(p(c.code, 'faq'))})`, `- [Data security & GDPR](${abs(p(c.code, 'data-security'))})`, '')
  }
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
