import { useEffect } from 'react'
import { Education, Experience, Skills } from '../components/Background'
import { Contact } from '../components/Contact'
import { FeaturedProject } from '../components/FeaturedProject'
import { Hero } from '../components/Hero'
import { Layout } from '../components/Layout'
import { ProjectBrowser } from '../components/ProjectBrowser'
import { Section } from '../components/Section'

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
      <Section id="projects" title="More projects"><ProjectBrowser /></Section>
      <Experience />
      <Education />
      <Skills />
      <Contact />
    </Layout>
  )
}
