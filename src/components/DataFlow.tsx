import { pipeline, priceLens } from '../content/pricelens'

/** The PriceLens pipeline in one line. A pulse runs through it once on load, and again on hover. */
export function DataFlow() {
  return (
    <a className="flow" href={`${priceLens.caseStudyUrl}#architecture`}>
      <span className="flow-title">How data moves through {priceLens.name}</span>
      <span className="flow-track">
        {pipeline.map(({ name }) => <span className="flow-stage" key={name}>{name}</span>)}
      </span>
    </a>
  )
}
