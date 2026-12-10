'use client'

import { useEffect, useState } from 'react'

/**
 * Launch countdown: 11 Dec 2026, 11:11 a.m. India time (05:41 UTC).
 * Full-screen cover until then; the site underneath is in the HTML, so search engines still read it.
 * Skipped for crawlers and for anyone who opens a page with ?preview (remembered in this browser).
 * Safe to delete this file and its two lines in app/layout.tsx after launch.
 */
export const LAUNCH_AT = Date.UTC(2026, 11, 11, 5, 41, 0)

/** Runs before the page paints: decides whether the cover shows at all, so there is no flash. */
export const launchGateScript = `(function(){try{
var d=document.documentElement,q=location.search;
if(/[?&]preview\\b/.test(q))localStorage.setItem('sw_preview','1');
var skip=Date.now()>=${LAUNCH_AT}||localStorage.getItem('sw_preview')==='1'||/bot|crawl|spider|slurp|lighthouse|preview|facebookexternalhit|whatsapp|linkedin|gptbot|claude|perplexity/i.test(navigator.userAgent);
if(!skip)d.setAttribute('data-launch','wait');
}catch(e){}})();`

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000))
  return [
    ['Days', Math.floor(s / 86400)],
    ['Hours', Math.floor((s % 86400) / 3600)],
    ['Minutes', Math.floor((s % 3600) / 60)],
    ['Seconds', s % 60],
  ] as const
}

export function LaunchCountdown() {
  const [left, setLeft] = useState<number | null>(null)

  useEffect(() => {
    const d = document.documentElement
    if (d.getAttribute('data-launch') !== 'wait') return
    const tick = () => {
      const ms = LAUNCH_AT - Date.now()
      setLeft(ms)
      if (ms <= 0) {
        d.removeAttribute('data-launch')
        clearInterval(id)
      }
    }
    const id = setInterval(tick, 1000)
    tick()
    return () => clearInterval(id)
  }, [])

  return (
    <div id="launch" role="dialog" aria-modal="true" aria-label="Website launch countdown">
      <div className="launch-inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/stellarwiz-logo-tagline-white.png" alt="Stellarwiz — Global connections, Excellent solutions!" width={260} height={94} />
        <p className="launch-kicker">Our new website goes live</p>
        <h2 className="launch-title">11 December 2026 · 11:11 a.m. IST</h2>
        <div className="launch-clock" aria-live="off">
          {parts(left ?? 0).map(([label, n]) => (
            <div key={label} className="launch-cell">
              <span className="launch-num" suppressHydrationWarning>{left === null ? '--' : String(n).padStart(2, '0')}</span>
              <span className="launch-label">{label}</span>
            </div>
          ))}
        </div>
        <p className="launch-note">
          Finance &amp; accounting outsourcing for the UK, US, Canada, Australia, New Zealand, Europe, Hong Kong and the UAE.
          <br />Talk to us now: <a href="mailto:sales@stellarwiz.com">sales@stellarwiz.com</a> · <a href="https://wa.me/447822030667">WhatsApp +44 7822 030667</a>
        </p>
      </div>
    </div>
  )
}
