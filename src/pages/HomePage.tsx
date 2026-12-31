import { useEffect } from 'react'
import { Education, Experience, Skills } from '../components/Background'
import { Contact } from '../components/Contact'
import { FeaturedProject } from '../components/FeaturedProject'
import { Hero } from '../components/Hero'
import { Layout } from '../components/Layout'
import { ProjectList } from '../components/ProjectList'
import { Section } from '../components/Section'
import { mlProjects, selectedProjects } from '../content/projects'

export function HomePage() {
  // Sections don't exist until React renders, so the browser can miss a link such as /#projects.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <Layout>
      <Hero />
      <FeaturedProject />
      <Section id="projects" title="Selected projects"><ProjectList projects={selectedProjects} /></Section>
      <Section id="ai-ml-projects" title="AI and machine learning" className="compact"><ProjectList projects={mlProjects} /></Section>
      <Experience />
      <Education />
      <Skills />
      <Contact />
    </Layout>
  )
}
