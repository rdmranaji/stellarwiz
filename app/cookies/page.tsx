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
      updated="8 December 2026"
      intro={[
        'Cookies are small text files stored on your device when you visit a website. They help a site remember your choices and work properly.',
        'The Stellarwiz website keeps cookies to a minimum. We do not use advertising or tracking cookies, and we do not use analytics cookies at present.',
      ]}
      sections={[
        {
          h: '1. Cookies we use',
          p: ['We only use essential cookies that make the country sites work. They do not identify you personally and are not shared with advertisers.'],
          list: [
            'sw_country: remembers the country site you chose (for example UK or US) so you see the right services and currency. Kept for 12 months.',
            'sw_geo: holds your approximate country, worked out from your IP address, so we can suggest your local site. Kept for 24 hours.',
          ],
          after: ['Because these cookies are strictly necessary for the site to work as you would expect, they do not need your consent under UK and EU rules.'],
        },
        {
          h: '2. Third-party services',
          p: [
            'If you click to chat on WhatsApp or open our Google reviews or LinkedIn profiles, those services may set their own cookies under their own policies once you are on their sites.',
            'Some images on this site are still served from our previous website while we move them across. No tracking cookies are set by them.',
          ],
        },
        {
          h: '3. If we add analytics or marketing cookies',
          p: [
            'If we introduce analytics, performance or marketing cookies in future, we will ask for your consent first through a cookie banner where the law requires it, let you accept, reject or customise them, and list each cookie, its provider, purpose and retention period here.',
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
