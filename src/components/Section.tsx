import type { ReactNode } from 'react'

type Props = { id: string; title: string; intro?: string; className?: string; children: ReactNode }

export function Section({ id, title, intro, className = '', children }: Props) {
  return (
    <section id={id} className={`section container ${className}`} aria-labelledby={`${id}-heading`}>
      <div className="section-heading">
        <h2 id={`${id}-heading`}>{title}</h2>
        {intro && <p>{intro}</p>}
      </div>
      {children}
    </section>
  )
}
