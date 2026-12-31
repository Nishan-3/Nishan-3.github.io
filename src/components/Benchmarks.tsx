import type { Benchmark } from '../content/types'

const format = (value: number, unit: string) => `${value.toLocaleString('en-US')} ${unit}`

function Bar({ label, value, unit, max, tone }: { label: string; value: number; unit: string; max: number; tone: 'before' | 'after' }) {
  return (
    <div className="bar-row">
      <dt>{label}</dt>
      <dd>
        <span className="bar-track" aria-hidden="true"><span className={`bar ${tone}`} style={{ width: `${(value / max) * 100}%` }} /></span>
        <span className="bar-value">{format(value, unit)}</span>
      </dd>
    </div>
  )
}

/** Each benchmark has its own unit, so each gets its own zero-based scale. */
export function Benchmarks({ items }: { items: Benchmark[] }) {
  return (
    <div className="benchmarks">
      {items.map(({ title, unit, before, after, conditions }) => {
        const max = Math.max(before, after)
        return (
          <figure key={title}>
            <figcaption>{title}</figcaption>
            <dl>
              <Bar label="Before" value={before} unit={unit} max={max} tone="before" />
              <Bar label="After" value={after} unit={unit} max={max} tone="after" />
            </dl>
            <p className="note">{conditions}</p>
          </figure>
        )
      })}
    </div>
  )
}
