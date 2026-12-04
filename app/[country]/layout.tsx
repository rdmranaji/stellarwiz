import { notFound } from 'next/navigation'
import { GeoBanner } from '@/components/client'
import { Floaters, Footer, Header } from '@/components/site'
import { COUNTRY_CODES, getCountry, type CountryCode } from '@/lib/countries'

export const dynamicParams = false

export function generateStaticParams() {
  return COUNTRY_CODES.map((country) => ({ country }))
}

export default async function CountryLayout({ children, params }: { children: React.ReactNode; params: Promise<{ country: string }> }) {
  const { country: code } = await params
  const country = getCountry(code)
  if (!country) notFound()
  return (
    <>
      <GeoBanner current={country.code as CountryCode} />
      <Header country={country} />
      {children}
      <Footer country={country} />
      <Floaters country={country} />
    </>
  )
}
