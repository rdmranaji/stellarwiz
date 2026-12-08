import { Footer, Header, PageHero } from './site'

export type LegalSection = { h: string; p?: string[]; list?: string[]; after?: string[] }

export function LegalPage({ title, href, updated, intro, sections }: { title: string; href: string; updated: string; intro: string[]; sections: LegalSection[] }) {
  return (
    <>
      <Header />
      <main>
        <PageHero crumbs={[{ name: 'Home', href: '/' }, { name: title, href }]} h1={title} answer={`Last updated: ${updated}`} />
        <section className="wrap legal" style={{ paddingTop: 48, paddingBottom: 96, maxWidth: 860 }}>
          {intro.map((t) => <p key={t}>{t}</p>)}
          {sections.map((s) => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              {s.p?.map((t) => <p key={t}>{t}</p>)}
              {s.list && <ul>{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
              {s.after?.map((t) => <p key={t}>{t}</p>)}
            </section>
          ))}
        </section>
      </main>
      <Footer />
    </>
  )
}
