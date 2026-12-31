import { site } from '../content/site'

/** The source code is not linked here, so visitors can ask for a walkthrough instead. */
export function WalkthroughLink({ className = 'button' }: { className?: string }) {
  return <a className={className} href={`mailto:${site.email}?subject=${encodeURIComponent('PriceLens code walkthrough')}`}>Request a code walkthrough</a>
}
