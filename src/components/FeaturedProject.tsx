import { keyFigures, keyFiguresNote, priceLens } from '../content/pricelens'
import { DemoVideo } from './DemoVideo'
import { TechList } from './TechList'
import { WalkthroughLink } from './WalkthroughLink'

export function FeaturedProject() {
  return (
    <section id="pricelens" className="featured" aria-labelledby="pricelens-heading">
      <div className="container">
        <div className="featured-intro">
          <div>
            <h2 id="pricelens-heading">{priceLens.name}</h2>
            <p className="lead">{priceLens.summary}</p>
            <TechList name={priceLens.name} items={priceLens.technologies} />
            <div className="actions">
              <a className="button primary" href={priceLens.caseStudyUrl}>Read the case study</a>
              <WalkthroughLink />
            </div>
          </div>
          <DemoVideo />
        </div>
        <dl className="key-figures">
          {keyFigures.map(({ value, label }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
        <p className="note">{keyFiguresNote}</p>
      </div>
    </section>
  )
}
