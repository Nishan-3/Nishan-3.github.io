import { site } from '../content/site'
import { ExternalLink } from './ExternalLink'

export function Hero() {
  return (
    <section id="home" className="hero container">
      <div>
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
    </section>
  )
}
