import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { JsonLd } from '@/components/site'
import { HoverMemory } from '@/components/client'
import Script from 'next/script'
import { ConsentBanner, Tracker } from '@/components/analytics'
import { BING_SITE_VERIFICATION, consentHeadScript, GA_ID, GOOGLE_SITE_VERIFICATION } from '@/lib/track'
import { organizationLd, SITE_URL } from '@/lib/seo'
import './globals.css'

// Self-hosted variable fonts (SIL Open Font License, see app/fonts)
const sora = localFont({ src: './fonts/Sora.woff2', weight: '100 800', variable: '--font-sora', display: 'swap' })
const jakarta = localFont({ src: './fonts/PlusJakartaSans.woff2', weight: '200 800', variable: '--font-jakarta', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Stellarwiz | Finance & Accounting Outsourcing', template: '%s' },
  description: 'Finance and accounting outsourcing for accounting firms and growing businesses in the UK, US, Canada, Australia, New Zealand and Europe. ISO 27001 certified.',
  applicationName: 'Stellarwiz',
  verification: { google: GOOGLE_SITE_VERIFICATION, other: { 'msvalidate.01': BING_SITE_VERIFICATION } },
}

export const viewport: Viewport = { themeColor: '#102A5C' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${jakarta.variable}`}>
      <head>
        {/* Google consent mode: analytics off until the visitor accepts the cookie banner */}
        <script dangerouslySetInnerHTML={{ __html: consentHeadScript }} />
      </head>
      <body>
        <JsonLd data={organizationLd()} />
        {children}
        <HoverMemory />
        <Tracker />
        <ConsentBanner />
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      </body>
    </html>
  )
}
