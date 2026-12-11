/**
 * Analytics settings and a tiny event helper.
 * GA4 property "stellarwiz.com" (account "Stellarwiz", ravi@globalwebguru.com), created 11 Dec 2026.
 * Microsoft Clarity (heatmaps + recordings): put the project ID in CLARITY_ID once the project exists.
 */
export const GA_ID = 'G-L0LEQETP9V'
export const CLARITY_ID: string = 'zrh2lhmwc5'
export const CONSENT_KEY = 'sw_consent' // 'granted' | 'denied', stored in localStorage

/** Search engine ownership tags (Google Search Console + Bing Webmaster Tools, ravi@globalwebguru.com) */
export const GOOGLE_SITE_VERIFICATION = 'zwMDLlfSWiRWZInRL0tSmUTQqs6jFjLsIUK4Vp381NU'
export const BING_SITE_VERIFICATION = '951D4687C457E1ADCE13737C00BF0423'

type Params = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    clarity?: (...args: unknown[]) => void
  }
}

/** Send a GA4 event (queued by consent mode until the visitor accepts) and tag the Clarity session. */
export function track(event: string, params: Params = {}) {
  if (typeof window === 'undefined') return
  const clean: Params = {}
  for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== '') clean[k] = typeof v === 'string' ? v.slice(0, 100) : v
  window.gtag?.('event', event, clean)
  try { window.clarity?.('event', event) } catch { /* Clarity not loaded */ }
}

/** Two-letter site country from the URL (/uk/..., /hk/...), or "global" */
export function siteCountry(path = typeof location !== 'undefined' ? location.pathname : '/') {
  const m = path.match(/^\/(uk|us|ca|au|nz|eu|hk|ae)(\/|$)/)
  return m ? m[1] : 'global'
}

/** Inline script for <head>: consent mode defaults (everything denied until the visitor accepts) + gtag config */
export const consentHeadScript = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
var c=null;try{c=localStorage.getItem('${CONSENT_KEY}')}catch(e){}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:c==='granted'?'granted':'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});
gtag('set','ads_data_redaction',true);gtag('set','url_passthrough',false);
gtag('js',new Date());
var m=location.pathname.match(/^\\/(uk|us|ca|au|nz|eu|hk|ae)(\\/|$)/);
gtag('config','${GA_ID}',{site_country:m?m[1]:'global'});
gtag('set','user_properties',{site_country:m?m[1]:'global'});`
