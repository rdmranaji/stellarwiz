import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { JsonLd } from '@/components/site'
import { HoverMemory } from '@/components/client'
import { LaunchCountdown, launchGateScript } from '@/components/launch'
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
}

export const viewport: Viewport = { themeColor: '#102A5C' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: launchGateScript }} />
      </head>
      <body>
        <LaunchCountdown />
        <JsonLd data={organizationLd()} />
        {children}
        <HoverMemory />
      </body>
    </html>
  )
}
