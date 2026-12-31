import { useEffect, useRef, type ReactNode } from 'react'
import { DemoVideo } from '../components/DemoVideo'
import { ExternalLink } from '../components/ExternalLink'
import { WalkthroughLink } from '../components/WalkthroughLink'
import { experience, skillGroups } from '../content/background'
import { projects } from '../content/projects'
import { site } from '../content/site'
import { chapters, hero, stops, type Chapter } from '../content/timeline'
import type { Link } from '../content/types'
import { CountUp } from '../timeline/CountUp'
import { constellation, neighbors, scenes } from '../timeline/scenes'
import { SceneCanvas } from '../timeline/SceneCanvas'
import { useTimeline } from '../timeline/useTimeline'
import '../timeline/timeline.css'

function Rail({ active }: { active: string }) {
  return (
    <nav className="rail" aria-label="Timeline">
      <ol>
        {stops.map(({ id, label }) => (
          <li key={id}><a href={`#${id}`} aria-current={id === active ? 'location' : undefined}><span>{label}</span></a></li>
        ))}
      </ol>
    </nav>
  )
}

function Hero() {
  return (
    <header id="home" className="stop opening" data-theme="home">
      <div className="stop-text">
        <p className="kicker">{hero.kicker}</p>
        <h1>{site.name}</h1>
        <p className="opening-lead">Seeking a <strong>Summer 2027 backend engineering internship</strong>. I like building <strong>APIs</strong>, <strong>databases</strong>, and <strong>data pipelines</strong>.</p>
        <p className="mono">{hero.intro}</p>
        <div className="tags">
          <a className="tag-link solid" href={site.resumeUrl} download>Download resume</a>
          <ExternalLink className="tag-link" href={site.githubUrl}>GitHub</ExternalLink>
        </div>
      </div>
      <div className="stop-scene opening-scene">
        <SceneCanvas scene={constellation} />
        <img src={site.portraitUrl} alt={site.name} width={540} height={540} fetchPriority="high" />
      </div>
      <p className="scroll-hint mono" aria-hidden="true">Scroll to start</p>
    </header>
  )
}

function Stop({ id, scene, children }: { id: string; scene: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="stop chapter" data-theme={id} aria-labelledby={`${id}-heading`}>
      <div className="pin">
        <div className="stop-text">{children}</div>
        <div className="stop-scene">{scene}</div>
      </div>
    </section>
  )
}

function ChapterLink({ link, name }: { link: Link; name: string }) {
  return link.href.startsWith('http')
    ? <ExternalLink className="tag-link" href={link.href} context={name}>{link.label}</ExternalLink>
    : <a className="tag-link solid" href={link.href}>{link.label}</a>
}

function ProjectChapter({ chapter }: { chapter: Chapter }) {
  const { id, name, date, domain, role, lead, points, stat, chips, stack, links, note } = chapter
  const isPriceLens = id === 'pricelens'
  return (
    <Stop id={id} scene={<><SceneCanvas scene={scenes[id]} />{isPriceLens && <DemoVideo />}</>}>
      <p className="kicker"><span className="date">{date}</span> {domain}</p>
      <h2 id={`${id}-heading`}>{name}</h2>
      <p className="mono">{role}</p>
      <p className="stop-lead">{lead}</p>
      <ul className="points">{points.map(point => <li key={point}>{point}</li>)}</ul>
      <p className="stat"><strong><CountUp value={stat.value} decimals={stat.decimals} unit={stat.unit} /></strong> <span>{stat.label}</span></p>
      <ul className="chips">{chips.map(chip => <li key={chip}>{chip}</li>)}</ul>
      <p className="mono stack">{stack.join(' · ')}</p>
      {note && <p className="mono fine">{note}</p>}
      <div className="tags">
        {links.map(link => <ChapterLink key={link.href} link={link} name={name} />)}
        {isPriceLens && <WalkthroughLink className="tag-link" />}
      </div>
    </Stop>
  )
}

// BenefitPilot also uses AI, but it already has its own chapter.
const mlProjects = projects.filter(({ areas }) => !areas.includes('backend'))

function MachineLearning() {
  return (
    <Stop id="ai-ml-projects" scene={<SceneCanvas scene={neighbors} />}>
      <p className="kicker"><span className="date">Practice</span> AI and machine learning</p>
      <h2 id="ai-ml-projects-heading">Learning how models work</h2>
      <p className="stop-lead">Smaller Python projects for practicing recommendation and classification.</p>
      <ul className="cards">
        {mlProjects.map(({ id, name, description, technologies }) => (
          <li key={id}><h3>{name}</h3><p>{description}</p><p className="mono">{technologies.join(' · ')}</p></li>
        ))}
      </ul>
    </Stop>
  )
}

function Closing() {
  return (
    <section id="now" className="stop closing" data-theme="now" aria-labelledby="now-heading">
      <div className="closing-text">
        <p className="kicker">Now</p>
        <h2 id="now-heading">Looking for a <em>Summer 2027 backend engineering internship</em>.</h2>
        <div className="facts">
          <div id="experience">
            <h3>Training and experience</h3>
            <ul>{experience.map(({ id, title, organization, dates }) => <li key={id}>{title}<span className="mono">{organization} · {dates}</span></li>)}</ul>
          </div>
          <div id="education">
            <h3>Education</h3>
            <ul><li>B.S. Computer Science<span className="mono">{site.university} · Expected {site.graduation}</span></li></ul>
          </div>
          <div id="skills" className="wide">
            <h3>Skills</h3>
            <dl>{skillGroups.map(({ title, skills }) => <div key={title}><dt>{title}</dt><dd>{skills.join(', ')}</dd></div>)}</dl>
          </div>
        </div>
        <div className="tags" id="contact">
          <a className="tag-link solid" href={`mailto:${site.email}`}>{site.email}</a>
          <ExternalLink className="tag-link" href={site.githubUrl}>GitHub</ExternalLink>
          <a className="tag-link" href={site.resumeUrl} download>Resume (PDF)</a>
        </div>
        <p className="mono fine">© {new Date().getFullYear()} {site.name}</p>
      </div>
    </section>
  )
}

export function TimelinePage() {
  const root = useRef<HTMLDivElement>(null)
  const active = useTimeline(root)

  // Sections don't exist until React renders, so the browser can miss a link such as /#tradeit.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <div className="timeline" ref={root} data-theme={active}>
      <a className="skip-link" href="#main">Skip to content</a>
      <Rail active={active} />
      <div className="topbar">
        <a className="topbar-name" href="#home">{site.name}</a>
        <a className="tag-link" href={site.resumeUrl} download>Resume</a>
      </div>
      <main id="main" tabIndex={-1}>
        <Hero />
        {chapters.map(chapter => <ProjectChapter key={chapter.id} chapter={chapter} />)}
        <MachineLearning />
        <Closing />
      </main>
    </div>
  )
}
