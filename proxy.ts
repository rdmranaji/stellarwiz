import { NextResponse, type NextRequest } from 'next/server'
import { COUNTRY_CODES, countryFromIp, type CountryCode } from './lib/countries'

// Country routing.
//  - "/" and any path without a country folder are sent to the visitor's country: /uk, /us, /ca, /au, /nz, /eu
//  - A country the visitor picked (cookie sw_country) always wins over their IP.
//  - Search engines and AI crawlers are NEVER redirected. Googlebot crawls mostly from the US;
//    redirecting it would stop /uk, /au etc. being indexed and ranked locally.
//  - URLs that already have a country folder are never redirected, so a Google result for /uk/...
//    always opens /uk/.... A banner offers to switch if the visitor's IP is elsewhere (cookie sw_geo).

const BOT = /bot|crawl|spider|slurp|bingpreview|mediapartners|google-inspectiontool|gptbot|chatgpt|oai-searchbot|perplexity|claude|anthropic|ccbot|applebot|duckduck|yandex|baidu|facebookexternalhit|linkedin|twitter|whatsapp|slack|discord|lighthouse|pagespeed|headless/i

/** Paths that live outside the country folders */
const GLOBAL = /^\/(api|admin|privacy|cookies|_next|sitemap|robots|llms|favicon|icon|apple-icon|opengraph-image)/

const FALLBACK: CountryCode = 'uk'

function ipCountry(req: NextRequest) {
  return (
    req.headers.get('x-vercel-ip-country') ||
    req.headers.get('cf-ipcountry') ||
    req.headers.get('cloudfront-viewer-country') ||
    req.headers.get('x-country-code')
  )
}

// Redirects depend on the visitor, so CDNs must not cache them.
function noCache(res: NextResponse) {
  res.headers.set('Cache-Control', 'private, no-store')
  res.headers.set('Vary', 'User-Agent, Cookie')
  return res
}

export function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl
  const first = pathname.split('/')[1] ?? ''
  const geo = countryFromIp(ipCountry(req))
  const ua = req.headers.get('user-agent') || ''
  const isBot = BOT.test(ua)

  const withGeo = (res: NextResponse) => {
    if (geo && req.cookies.get('sw_geo')?.value !== geo) {
      res.cookies.set('sw_geo', geo, { path: '/', maxAge: 60 * 60 * 24, sameSite: 'lax' })
    }
    return res
  }

  // Already in a country folder: never redirect.
  if ((COUNTRY_CODES as string[]).includes(first)) {
    return withGeo(NextResponse.next())
  }

  if (GLOBAL.test(pathname) || isBot) return NextResponse.next()

  const picked = req.cookies.get('sw_country')?.value as CountryCode | undefined
  const target: CountryCode | null =
    picked && (COUNTRY_CODES as string[]).includes(picked) ? picked : geo

  if (pathname === '/') {
    // Visitors from outside our six markets stay on the global home page.
    if (!target) return NextResponse.next()
    return withGeo(noCache(NextResponse.redirect(new URL(`/${target}/${search}`, req.url), 302)))
  }

  // e.g. /pricing/ or /contact/ -> /uk/pricing/
  const res = NextResponse.redirect(new URL(`/${target ?? FALLBACK}${pathname}${search}`, req.url), 302)
  return withGeo(noCache(res))
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|.*\\.(?:png|jpg|jpeg|svg|webp|gif|ico|txt|xml|css|js|woff2?)$).*)'],
}

