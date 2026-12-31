import { useState } from 'react'
import { site } from '../content/site'
import { ExternalLink } from './ExternalLink'
import { Section } from './Section'

export function Contact() {
  const [feedback, setFeedback] = useState('')

  async function copyEmail() {
    setFeedback('')
    try {
      await navigator.clipboard.writeText(site.email)
      setFeedback('Email address copied.')
    } catch {
      setFeedback('Couldn’t copy automatically. You can select and copy the email address.')
    }
  }

  return (
    <Section id="contact" title="Contact" className="contact">
      <a className="contact-email" href={`mailto:${site.email}`}>{site.email}</a>
      <div className="actions">
        <button className="button" type="button" onClick={copyEmail}>Copy email</button>
        <ExternalLink className="button" href={site.githubUrl}>GitHub</ExternalLink>
        <a className="button" href={site.resumeUrl} download>Download resume</a>
      </div>
      <p className="note" role="status">{feedback}</p>
    </Section>
  )
}
