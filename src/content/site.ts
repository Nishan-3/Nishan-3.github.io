import type { Link } from './types'

const base = import.meta.env.BASE_URL

export const site = {
  name: 'Nishan Thapa',
  email: 'thapanishan2003@gmail.com',
  githubUrl: 'https://github.com/Nishan-3',
  homeUrl: base,
  resumeUrl: `${base}resume.pdf`,
  portraitUrl: `${base}images/pp.jpeg`,
  positioning: 'Computer Science student seeking a Summer 2027 backend engineering internship.',
  interests: 'I like building the systems behind an application: APIs, databases, data pipelines, and practical uses of AI.',
  university: 'University of Southern Mississippi',
  graduation: 'May 2028',
}

// Absolute paths, so the same navigation works from the case study page.
export const navigation: Link[] = [
  // PriceLens is the first project, so Projects starts there.
  { label: 'Projects', href: `${base}#pricelens` },
  { label: 'AI & ML', href: `${base}#ai-ml-projects` },
  { label: 'Experience', href: `${base}#experience` },
  { label: 'Skills', href: `${base}#skills` },
  { label: 'Contact', href: `${base}#contact` },
]
