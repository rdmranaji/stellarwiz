import type { Metadata } from 'next'
import { Footer, Header, PageHero } from '@/components/site'

export const metadata: Metadata = { title: 'Privacy policy | Stellarwiz', robots: { index: true, follow: true } }

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <PageHero crumbs={[{ name: 'Home', href: '/' }, { name: 'Privacy policy', href: '/privacy/' }]} h1="Privacy policy" />
        <section className="wrap" style={{ paddingTop: 48, paddingBottom: 96 }}>
          <p className="lead placeholder">[Privacy policy text to be supplied by Stellarwiz / their legal adviser. Must cover UK GDPR and EU GDPR.]</p>
        </section>
      </main>
      <Footer />
    </>
  )
}
