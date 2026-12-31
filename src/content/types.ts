export type Link = { label: string; href: string }

export type ProjectArea = 'backend' | 'full-stack' | 'ai-ml'

export type Project = {
  id: string
  name: string
  kind: string
  areas: ProjectArea[]
  role?: string
  description: string
  technologies: string[]
  highlights?: string[]
  demoUrl?: string
  sourceUrl?: string
}

export type Benchmark = {
  title: string
  unit: string
  before: number
  after: number
  conditions: string
}

export type ScopeRow = { measure: string; value: string }

export type KeyFigure = { value: string; label: string }

export type PipelineStage = { name: string; detail: string }

export type CaseStudySection = { title: string; paragraphs: string[] }

export type ExperienceEntry = {
  id: string
  title: string
  organization: string
  dates: string
  stages?: { name: string; dates: string }[]
  summary: string
}

export type SkillGroup = { title: string; skills: string[] }
