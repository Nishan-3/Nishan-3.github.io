import type { ReactNode } from 'react'

type Props = { href: string; className?: string; context?: string; children: ReactNode }

/** Opens in a new tab. `context` tells screen reader users which item a repeated label belongs to. */
export function ExternalLink({ href, className = 'link', context, children }: Props) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}<span className="visually-hidden">{context ? `: ${context}` : ''} (opens in a new tab)</span>
    </a>
  )
}
