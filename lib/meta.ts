import type { Metadata } from 'next'
import { COUNTRY_CODES } from './countries'
import { countryOr404 } from './route'
import { buildMetadata, p, sharedAlternates } from './seo'

export const countryParams = () => COUNTRY_CODES.map((country) => ({ country }))

/** Metadata for a page that exists in every country folder at the same path */
export function sharedMeta(section: string, title: (name: string) => string, description: (name: string) => string) {
  return async ({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> => {
    const c = await countryOr404(params)
    return buildMetadata({ title: title(c.name), description: description(c.name), path: p(c.code, section), languages: sharedAlternates(section), country: c })
  }
}
