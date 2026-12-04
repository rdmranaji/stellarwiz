import { notFound } from 'next/navigation'
import { getCountry } from './countries'

export async function countryOr404(params: Promise<{ country: string }>) {
  const { country } = await params
  const c = getCountry(country)
  if (!c) notFound()
  return c
}
