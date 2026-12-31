import { experience, skillGroups } from '../content/background'
import { site } from '../content/site'
import { Section } from './Section'

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="rows">
        {experience.map(({ id, title, organization, dates, stages, summary }) => (
          <article className="row" key={id} aria-labelledby={id}>
            <p className="row-label">{dates}</p>
            <div className="row-body">
              <h3 id={id}>{title}</h3>
              <p className="organization">{organization}</p>
              <p>{summary}</p>
              {stages && <ul className="stages" aria-label="Completed program stages">{stages.map(stage => <li key={stage.name}><strong>{stage.name}</strong> {stage.dates}</li>)}</ul>}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

export function Education() {
  return (
    <Section id="education" title="Education">
      <div className="rows">
        <div className="row">
          <p className="row-label">Expected {site.graduation}</p>
          <div className="row-body">
            <h3>{site.university}</h3>
            <p className="organization">B.S. Computer Science</p>
          </div>
        </div>
      </div>
    </Section>
  )
}

export function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <dl className="rows skills">
        {skillGroups.map(({ title, skills }) => (
          <div className="row" key={title}>
            <dt>{title}</dt>
            <dd>{skills.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
