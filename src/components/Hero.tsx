import { site } from '../content/site'
import { DataFlow } from './DataFlow'
import { ExternalLink } from './ExternalLink'

export function Hero() {
  return (
    <section id="home" className="hero-band">
      <div className="hero container">
        <div className="hero-text">
          <h1>{site.name}</h1>
          <p className="hero-positioning">{site.positioning}</p>
          <p className="hero-detail">{site.interests}</p>
          <p className="hero-detail">{site.university}, graduating {site.graduation}.</p>
          <div className="actions">
            <a className="button primary" href={site.resumeUrl} download>Download resume</a>
            <ExternalLink className="button" href={site.githubUrl}>GitHub</ExternalLink>
          </div>
        </div>
        <div className="portrait">
          <img src={site.portraitUrl} alt={site.name} width={540} height={540} fetchPriority="high" />
        </div>
      </div>
      <div className="container"><DataFlow /></div>
    </section>
  )
}
