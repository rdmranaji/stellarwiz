import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal'

export const metadata: Metadata = {
  title: 'Cookie Policy | Stellarwiz',
  description: 'The cookies the Stellarwiz website uses, why, and how to manage them.',
  alternates: { canonical: '/cookies/' },
  robots: { index: true, follow: true },
}

export default function Page() {
  return (
    <LegalPage
      title="Cookie policy"
      href="/cookies/"
      updated="11 December 2026"
      intro={[
        'Cookies are small text files stored on your device when you visit a website. They help a site remember your choices and work properly.',
        'The Stellarwiz website keeps cookies to a minimum. We use a few essential cookies, and, only if you accept them, analytics cookies that show us how visitors use the site. We do not use advertising cookies.',
      ]}
      sections={[
        {
          h: '1. Essential cookies',
          p: ['These make the country sites work. They do not identify you personally and are not shared with advertisers.'],
          list: [
            'sw_country: remembers the country site you chose (for example UK or US) so you see the right services and currency. Kept for 12 months.',
            'sw_geo: holds your approximate country, worked out from your IP address, so we can suggest your local site. Kept for 24 hours.',
            'sw_consent (stored in your browser, not sent to us): remembers whether you accepted or rejected analytics cookies.',
          ],
          after: ['Because these are strictly necessary for the site to work as you would expect, they do not need your consent under UK and EU rules.'],
        },
        {
          h: '2. Analytics cookies (only if you accept)',
          p: [
            'If you click “Accept” on our cookie banner, we use Google Analytics 4 and Microsoft Clarity to understand which pages and buttons are used, how far people scroll, where they get stuck and which forms they start or send. Clarity also creates heatmaps and anonymised session recordings. We use this only to improve the website. We do not use it for advertising, and we do not send your name, email or form answers to these tools; Clarity masks text you type.',
            'If you click “Reject”, these cookies are not set. Google may still receive basic cookieless signals (such as a page view, without identifiers) under Google Consent Mode, which it uses to estimate overall traffic.',
          ],
          list: [
            '_ga (Google Analytics): tells visits apart. Kept for 2 years.',
            '_ga_L0LEQETP9V (Google Analytics): keeps the state of your visit. Kept for 2 years.',
            '_clck (Microsoft Clarity): keeps the same Clarity user ID across pages. Kept for 1 year.',
            '_clsk (Microsoft Clarity): joins page views into one recording. Kept for 1 day.',
            'CLID, MUID, ANONCHK, MR, SM (Microsoft Clarity): identify the first Clarity visit and link recordings. Kept for up to 1 year.',
          ],
          after: [
            'Providers: Google Ireland Ltd / Google LLC and Microsoft Ireland Operations Ltd / Microsoft Corporation, which may process data in the United States under their data processing terms and the UK and EU safeguards for international transfers.',
            'You can change your choice at any time with the “Cookie settings” link at the bottom of every page.',
          ],
        },
        {
          h: '3. Third-party services',
          p: [
            'If you click to chat on WhatsApp or open our Google reviews or LinkedIn profiles, those services may set their own cookies under their own policies once you are on their sites.',
          ],
        },
        {
          h: '4. Managing cookies',
          p: [
            'You can delete or block cookies in your browser settings. If you block the essential cookies above, the site will still work, but it may not remember your country choice.',
          ],
        },
        {
          h: '5. Changes to this policy',
          p: ['We may update this policy when our website or the services it uses change. The latest version is always on this page with its date.'],
        },
        {
          h: '6. Contact',
          p: ['Questions about cookies or how we handle personal data: email malhar@stellarwiz.com. See also our privacy policy at stellarwiz.com/privacy/.'],
        },
      ]}
    />
  )
}
