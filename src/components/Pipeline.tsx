import { pipeline } from '../content/pricelens'

export function Pipeline() {
  return (
    <ol className="pipeline" aria-label="PriceLens data flow">
      {pipeline.map(stage => <li key={stage.name}><strong>{stage.name}</strong><span>{stage.detail}</span></li>)}
    </ol>
  )
}
