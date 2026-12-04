import { Footer, Header, PageHero } from '@/components/site'

export default function NotFound() {
  return (
    <>
      <Header />
      <main>
        <PageHero crumbs={[{ name: 'Home', href: '/' }, { name: 'Page not found', href: '#' }]} h1="We couldn’t find that page"
          answer="The page may have moved. Choose your country from the menu, or head back to the home page." />
      </main>
      <Footer />
    </>
  )
}
