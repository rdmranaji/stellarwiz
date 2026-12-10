# Stellarwiz website

Next.js 16 (App Router) site for **Stellarwiz Global Solutions Pvt. Ltd.**, a finance and accounting outsourcing firm serving the UK, US, Canada, Australia, New Zealand and Europe.

Website designed & powered by [Global Web Guru](https://globalwebguru.com).

## Run it

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL and ENQUIRY_WEBHOOK_URL
npm run dev                  # http://localhost:3000
npm run build && npm start
```

Deploy on Vercel (recommended) or behind Cloudflare: country routing reads the visitor's country from `x-vercel-ip-country` or `cf-ipcountry`.

## How the site is organised

| Path | What it is |
| --- | --- |
| `/` | Global home (x-default). Visitors from outside our markets and search engines see this. |
| `/uk/` `/us/` `/ca/` `/au/` `/nz/` `/eu/` `/hk/` `/ae/` | Country hubs (UK first in priority) |
| `/{country}/{local-keyword-slug}/` | Service, pricing and guide pages, one main local keyword each |
| `/{country}/about` `contact` `faq` `industries` `industries/{sector}` `data-security` `blog` | Shared pages, repeated in every country so links never leave the country folder |
| `/privacy/` `/cookies/` | Global legal pages |
| `/sitemap.xml` `/robots.txt` `/llms.txt` | Search engine and AI assistant files |
| `/api/enquiry/` | Enquiry form endpoint, forwards to `ENQUIRY_WEBHOOK_URL` (CRM) |

## Country routing (`proxy.ts`)

- `/` and any path without a country folder redirect (302) to the visitor's country: GB → `/uk`, US → `/us`, CA → `/ca`, AU → `/au`, NZ → `/nz`, EU/EEA/CH → `/eu`, HK → `/hk`, AE → `/ae`. Other countries stay on `/`.
- A country picked in the menu is saved in the `sw_country` cookie and always wins over IP.
- **Search engines and AI crawlers are never redirected.** Googlebot crawls mostly from the US; redirecting it would stop `/uk`, `/au` etc. from being indexed.
- URLs that already contain a country folder are never redirected, so a Google result for `/uk/...` always opens `/uk/...`. If the visitor's IP is in another market, a banner offers to switch.

## SEO built in

- `hreflang` on every page (en-GB, en-US, en-CA, en-AU, en-NZ, en, x-default), linking only to equivalent pages.
- Each page opens with a 40–60 word direct answer (for Google AI Overviews, ChatGPT, Perplexity), then FAQs.
- JSON-LD: Organization, Service (with `areaServed` and Offer), FAQPage, BreadcrumbList.
- One H1 per page, static generation for every page, self-hosted fonts, reduced-motion support.

## Where to edit content

- `lib/countries.ts`: countries, phones, WhatsApp, IP mapping
- `lib/pages.ts`: every country page (keyword, title, description, answer, FAQs), rates, industries, main FAQs
- `components/site.tsx`: page sections (Constellation design)

## Still needed from Stellarwiz

Anything shown as `[in brackets]` on the site is a placeholder:

- Local phone numbers for US, Canada, Australia, NZ and Europe (UK number used until then)
- GBP, CAD, AUD, NZD and EUR rates (`RATES` in `lib/pages.ts`)
- Team qualifications, team photos and bios
- 2–3 Google review quotes approved for the site
- Booking tool (Calendly / HubSpot Meetings) and live chat provider
- CRM webhook URL for enquiries
- Privacy and cookie policy text
- Second website language

## Blog (country-specific, 10 Dec 2026)
- `data/blog-posts.json`: each post has `market` — `uk` (only in /uk/blog/), `all` (every country, local tax wording, self-canonical + hreflang) or a country code for new local posts.
- Featured images: `python3 -I scripts/blog-images.py .` renders brand-coloured 1200x630 JPGs into `public/blog/<slug>.jpg`. Run it after adding a post.
