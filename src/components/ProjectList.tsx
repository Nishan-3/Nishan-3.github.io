import type { Project } from '../content/types'
import { ExternalLink } from './ExternalLink'
import { TechList } from './TechList'

function ProjectRow({ project }: { project: Project }) {
  const { id, name, kind, role, description, technologies, highlights, demoUrl, sourceUrl } = project
  return (
    <article className="row" aria-labelledby={id}>
      <div className="row-label">
        <h3 id={id}>{name}</h3>
        <p>{kind}</p>
        {role && <p>{role}</p>}
      </div>
      <div className="row-body">
        <p>{description}</p>
        {highlights && <ul className="highlights">{highlights.map(item => <li key={item}>{item}</li>)}</ul>}
        <TechList name={name} items={technologies} />
        {(demoUrl || sourceUrl) && (
          <p className="row-links">
            {demoUrl && <ExternalLink href={demoUrl} context={name}>Live demo</ExternalLink>}
            {sourceUrl && <ExternalLink href={sourceUrl} context={name}>Source code</ExternalLink>}
          </p>
        )}
      </div>
    </article>
  )
}

export function ProjectList({ projects }: { projects: Project[] }) {
  return <div className="rows">{projects.map(project => <ProjectRow key={project.id} project={project} />)}</div>
}
