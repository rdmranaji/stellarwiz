import type { Metadata } from 'next'
import { Footer, Header, PageHero } from '@/components/site'

export const metadata: Metadata = { title: 'Cookie policy | Stellarwiz', robots: { index: true, follow: true } }

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <PageHero crumbs={[{ name: 'Home', href: '/' }, { name: 'Cookie policy', href: '/cookies/' }]} h1="Cookie policy" />
        <section className="wrap" style={{ paddingTop: 48, paddingBottom: 96 }}>
          <p className="lead placeholder">[Cookie policy text to be supplied by Stellarwiz / their legal adviser. Must cover UK GDPR and EU GDPR.]</p>
        </section>
      </main>
      <Footer />
    </>
  )
}
