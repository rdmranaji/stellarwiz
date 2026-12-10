import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AuthorBox, FinalCta, JsonLd, PageHero } from '@/components/site'
import { fmtDate, getPost, inMarket, localiseText, postsFor } from '@/lib/blog'
import { COUNTRIES, COUNTRY_CODES, type CountryCode } from '@/lib/countries'
import { countryOr404 } from '@/lib/route'
import { abs, breadcrumbLd, buildMetadata, p } from '@/lib/seo'

type Props = { params: Promise<{ country: string; post: string }> }
export const dynamicParams = false

export function generateStaticParams() {
  return COUNTRY_CODES.flatMap((country) => postsFor(country).map((x) => ({ country, post: x.slug })))
}

async function load(params: Props['params']) {
  const { post } = await params
  const c = await countryOr404(params)
  const raw = getPost(post)
  if (!raw || !inMarket(raw, c.code as CountryCode)) notFound()
  const cc = c.code as CountryCode
  const x = raw.market === 'all' ? { ...raw, title: localiseText(raw.title, cc), description: localiseText(raw.description, cc), html: localiseText(raw.html, cc) } : raw
  return { c, x }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { c, x } = await load(params)
  // General posts: every country's copy is canonical to itself, tied together with hreflang.
  const languages = x.market === 'all'
    ? { ...Object.fromEntries(COUNTRIES.map((k) => [k.hreflang, abs(p(k.code, 'blog', x.slug))])), 'x-default': abs(p('uk', 'blog', x.slug)) }
    : undefined
  const m = buildMetadata({ title: `${x.title} | Stellarwiz`, description: x.description, path: p(c.code, 'blog', x.slug), country: c, languages })
  return { ...m, openGraph: { ...m.openGraph, type: 'article', images: x.image ? [{ url: abs(x.image), width: 1200, height: 630, alt: x.title }] : undefined } }
}

export default async function PostPage({ params }: Props) {
  const { c, x } = await load(params)
  const pool = postsFor(c.code as CountryCode).filter((q) => q.slug !== x.slug)
  const same = pool.filter((q) => q.topic === x.topic)
  const more = (same.length >= 3 ? same : [...same, ...pool.filter((q) => !same.includes(q))]).slice(0, 3)
  const crumbs = [{ name: c.name, href: p(c.code) }, { name: 'Blog', href: p(c.code, 'blog') }, { name: x.title, href: p(c.code, 'blog', x.slug) }]
  return (
    <main>
      <PageHero country={c.code} crumbs={crumbs} h1={x.title}>
        <p className="post-byline"><span className="post-topic">{x.topic}</span>{fmtDate(x.date)} · {x.minutes} min read · Stellarwiz team</p>
      </PageHero>
      <div className="wrap post-layout">
        <div>
          {x.image && <img className="post-hero-img" src={x.image} alt={x.title} width={1200} height={630} />}
          <article className="prose" dangerouslySetInnerHTML={{ __html: x.html }} /><div style={{ marginTop: 40 }}><AuthorBox country={c} /></div></div>
        <aside className="post-side">
          {x.toc.length > 2 && (
            <nav aria-label="In this article" className="toc">
              <p className="eyebrow">In this article</p>
              <ol>{x.toc.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.text}</a></li>)}</ol>
            </nav>
          )}
          <div className="side-cta">
            <p className="side-cta-title">Too much on your desk?</p>
            <p>Our qualified team handles bookkeeping, {c.code === 'uk' || c.code === 'ae' ? 'VAT' : 'tax returns'}, payroll and year-end for firms like yours. Try us with 10 free hours of real work.</p>
            <a className="btn btn-cyan" href={p(c.code, 'contact') + '?trial=1'}>Start your free trial</a>
            <a className="side-wa" href={p(c.code, 'contact') + '#book'}>or book a consultation →</a>
          </div>
        </aside>
      </div>
      <section className="tint">
        <div className="wrap section">
          <p className="eyebrow">Keep reading</p>
          <div className="posts" style={{ marginTop: 20 }}>
            {more.map((m) => (
              <a key={m.slug} href={p(c.code, 'blog', m.slug)} className="post-card lift">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {m.image && <img src={m.image} alt="" loading="lazy" />}
                <span className="post-meta"><span className="post-topic">{m.topic}</span>{fmtDate(m.date)} · {m.minutes} min read</span>
                <span className="post-title">{m.market === 'all' ? localiseText(m.title, c.code as CountryCode) : m.title}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <FinalCta country={c} />
      <JsonLd data={[
        { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: x.title, description: x.description, datePublished: x.date, dateModified: x.modified,
          image: x.image ? abs(x.image) : undefined, author: { '@type': 'Organization', name: 'Stellarwiz' }, publisher: { '@id': abs('/#org') }, mainEntityOfPage: abs(p(c.code, 'blog', x.slug)), inLanguage: c.hreflang },
        breadcrumbLd(crumbs.map((k) => ({ name: k.name, path: k.href }))),
      ]} />
    </main>
  )
}
