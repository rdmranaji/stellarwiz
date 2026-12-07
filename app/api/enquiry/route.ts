import { NextResponse } from 'next/server'

// Receives website enquiries and forwards them to the CRM / Business Development inbox.
// Set ENQUIRY_WEBHOOK_URL (CRM webhook, Zapier, Make, HubSpot form endpoint...) in the hosting environment.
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
  if (hook) {
    const res = await fetch(hook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(enquiry) })
    if (!res.ok) return NextResponse.json({ ok: false, error: 'Could not deliver enquiry' }, { status: 502 })
  } else {
    console.log('[enquiry] ENQUIRY_WEBHOOK_URL not set; enquiry received:', enquiry.email, enquiry.country)
  }
  return NextResponse.json({ ok: true })
}
