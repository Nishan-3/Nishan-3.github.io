import { Benchmarks } from '../components/Benchmarks'
import { DemoVideo } from '../components/DemoVideo'
import { Layout } from '../components/Layout'
import { Pipeline } from '../components/Pipeline'
import { ScopeTable } from '../components/ScopeTable'
import { Section } from '../components/Section'
import { TechList } from '../components/TechList'
import { WalkthroughLink } from '../components/WalkthroughLink'
import { benchmarks, caseStudy, limitations, priceLens } from '../content/pricelens'
import { site } from '../content/site'

export function PriceLensPage() {
  return (
    <Layout>
      <header className="case-header container">
        <a className="link" href={`${site.homeUrl}#pricelens`}>Back to portfolio</a>
        <h1>{priceLens.name}</h1>
        <p className="lead">{priceLens.summary}</p>
        <TechList name={priceLens.name} items={priceLens.technologies} />
        <div className="actions">
          <WalkthroughLink />
        </div>
        <DemoVideo />
      </header>
      <Section id="architecture" title="How data moves"><Pipeline /></Section>
      <Section id="scale" title="Scale"><ScopeTable /></Section>
      <Section id="design" title="Design">
        <div className="rows">
          {caseStudy.map(({ title, paragraphs }) => (
            <section className="row" key={title}>
              <h3 className="row-label">{title}</h3>
              <div className="row-body">{paragraphs.map(text => <p key={text}>{text}</p>)}</div>
            </section>
          ))}
        </div>
      </Section>
      <Section id="benchmarks" title="Benchmarks"><Benchmarks items={benchmarks} /></Section>
      <Section id="limitations" title="Current limitations">
        <ul className="highlights limitations">{limitations.map(item => <li key={item}>{item}</li>)}</ul>
      </Section>
    </Layout>
  )
}
