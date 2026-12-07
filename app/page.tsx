import type { Metadata } from 'next'
import {
  EngagementModels, TechExpertise, FaqList, FinalCta, Floaters, Footer, Header, Hero, HowItWorks, Markets, Pod, Problems, Proof, Security, ServiceCatalogue, Team, TrustMarquee, WhoWeServe, JsonLd,
} from '@/components/site'
import { MAIN_FAQS } from '@/lib/pages'
import { buildMetadata, faqLd, sharedAlternates } from '@/lib/seo'

// Global home (x-default). Visitors from our six markets are redirected to their country by proxy.ts;
// search engines and visitors from elsewhere see this page.
export const metadata: Metadata = buildMetadata({
  title: 'Stellarwiz | Finance & Accounting Outsourcing for Firms Worldwide',
  description: 'Offshore accounting team for accounting firms and growing businesses in the UK, US, Canada, Australia, NZ and Europe. ISO 27001 certified. 10 hours free.',
  path: '/',
  languages: sharedAlternates(''),
})

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustMarquee />
        <Problems />
        <Pod />
        <Team />
        <Markets />
        <ServiceCatalogue />
        <TechExpertise />
        <EngagementModels />
        <Security />
        <WhoWeServe />
        <HowItWorks />
        <Proof />
        <FaqList faqs={MAIN_FAQS} />
        <FinalCta />
      </main>
      <Footer />
      <Floaters />
      <JsonLd data={faqLd(MAIN_FAQS)} />
    </>
  )
}
