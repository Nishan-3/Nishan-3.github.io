import { useEffect, useState } from 'react'
import { projectFilters, projects } from '../content/projects'
import type { ProjectArea } from '../content/types'
import { ProjectList } from './ProjectList'

const areaFromHash = () => projectFilters.find(filter => `#${filter.hash}` === window.location.hash)?.area

const inArea = (area?: ProjectArea) => (area ? projects.filter(project => project.areas.includes(area)) : projects)

export function ProjectBrowser() {
  const [area, setArea] = useState(areaFromHash)
  const visible = inArea(area)

  useEffect(() => {
    // Links to other sections leave the chosen filter alone.
    const onHashChange = () => {
      if (areaFromHash() || window.location.hash === '#projects') setArea(areaFromHash())
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const choose = (next: ProjectArea | undefined, hash: string) => {
    setArea(next)
    // Keeps the address shareable without scrolling or adding a Back step per click.
    window.history.replaceState(null, '', `#${hash}`)
  }

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        <button className="filter" type="button" aria-pressed={!area} onClick={() => choose(undefined, 'projects')}>
          All <span className="filter-count">{projects.length}</span>
        </button>
        {projectFilters.map(filter => (
          <button key={filter.area} id={filter.hash} className="filter" type="button" aria-pressed={area === filter.area} onClick={() => choose(filter.area, filter.hash)}>
            {filter.label} <span className="filter-count">{inArea(filter.area).length}</span>
          </button>
        ))}
      </div>
      <p className="visually-hidden" role="status">Showing {visible.length} projects</p>
      {/* The key restarts the short fade when the filter changes. */}
      <div className="filter-results" key={area ?? 'all'}><ProjectList projects={visible} /></div>
    </>
  )
}
