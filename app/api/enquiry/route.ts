import { NextResponse } from 'next/server'

// Receives website enquiries, consultations and quote codes, then:
//  1) emails them to the sales inbox (sales@stellarwiz.com and malhar@stellarwiz.com by default) via Resend, and
//  2) forwards them to ENQUIRY_WEBHOOK_URL (CRM, Zapier, Make, HubSpot...) if set.
// Env: RESEND_API_KEY, ENQUIRY_EMAIL_TO (comma-separated), ENQUIRY_EMAIL_FROM (a verified sender on stellarwiz.com).
// The admin backend for viewing stored enquiries is planned as the next phase.

const MAX = 5000
const clean = (v: unknown) => (typeof v === 'string' ? v.trim().slice(0, MAX) : '')

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request' }, { status: 400 })
  }
  const enquiry = {
    name: clean(body.name), email: clean(body.email), company: clean(body.company), phone: clean(body.phone),
    service: clean(body.service), model: clean(body.model), message: clean(body.message),
    consultation: body.consultation === 'yes', type: clean(body.type) || 'enquiry', date: clean(body.date), slot: clean(body.slot), timezone: clean(body.timezone),
    quoteCode: clean(body.quoteCode), clientType: clean(body.clientType), volume: clean(body.volume), entities: clean(body.entities),
    turnover: clean(body.turnover), age: clean(body.age),
    country: clean(body.country), page: clean(body.page),
    receivedAt: new Date().toISOString(),
  }
  if (!enquiry.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) {
    return NextResponse.json({ ok: false, error: 'Name and a valid email are required' }, { status: 422 })
  }
  const hook = process.env.ENQUIRY_WEBHOOK_URL
  const key = process.env.RESEND_API_KEY
  let delivered = false
  if (key) {
    const to = (process.env.ENQUIRY_EMAIL_TO || 'sales@stellarwiz.com,malhar@stellarwiz.com').split(',').map((x) => x.trim()).filter(Boolean)
    const label = enquiry.quoteCode ? `Quote ${enquiry.quoteCode}` : enquiry.consultation ? 'Consultation request' : enquiry.type === 'trial' ? 'Free trial request' : 'Website enquiry'
    const rows = Object.entries(enquiry).filter(([, v]) => v !== '' && v !== false).map(([k, v]) => `${k}: ${v}`).join('\n')
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.ENQUIRY_EMAIL_FROM || 'Stellarwiz Website <website@stellarwiz.com>',
        to,
        reply_to: enquiry.email,
        subject: `${label} (${(enquiry.country || 'global').toUpperCase()}): ${enquiry.name}${enquiry.company ? `, ${enquiry.company}` : ''}`,
        text: rows,
      }),
    }).catch(() => null)
    delivered = Boolean(res?.ok)
    if (!delivered) console.error('[enquiry] email delivery failed', res?.status)
  }
  if (hook) {
    const res = await fetch(hook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(enquiry) }).catch(() => null)
    delivered = delivered || Boolean(res?.ok)
  }
  if (!key && !hook) {
    // No delivery set up: say so, so the visitor sees the email/WhatsApp fallback instead of a false "thanks".
    console.error('[enquiry] RESEND_API_KEY / ENQUIRY_WEBHOOK_URL not set; enquiry NOT delivered:', enquiry.email, enquiry.country)
    return NextResponse.json({ ok: false, error: 'Enquiry delivery is not set up' }, { status: 503 })
  } else if (!delivered) {
    return NextResponse.json({ ok: false, error: 'Could not deliver enquiry' }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
