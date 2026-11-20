import { useRef, useState } from 'react'
import { ArrowDownToLine, ArrowUpRight, BrainCircuit, Code2, GraduationCap, Mail, Menu, ShieldCheck, Terminal, X } from 'lucide-react'
import type { ReactNode } from 'react'

const github = 'https://github.com/Nishan-3'
const email = 'thapanishan2003@gmail.com'
const links = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'AI & ML', href: '#ai-ml-projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`
const copyrightYear = new Date().getFullYear()

export function Navbar() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  return (
    <header className="site-header">
      <nav className="container nav" aria-label="Main navigation" onKeyDown={event => {
        if (event.key === 'Escape' && open) {
          setOpen(false)
          toggle.current?.focus()
        }
      }}>
        <a className="brand" href="#home" onClick={() => setOpen(false)}>Nishan Thapa<span>.</span></a>
        <button ref={toggle} className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />} Menu
        </button>
        <div className="nav-links" id="site-nav" data-open={open}>
          {links.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}
        </div>
      </nav>
    </header>
  )
}

export function Hero() {
  return (
    <section id="home" className="hero container" tabIndex={-1}>
      <div className="hero-copy">
        <h1>Nishan Thapa<span className="accent">.</span></h1>
        <p className="hero-description">Computer Science student exploring the intersection of <strong>full-stack engineering</strong>, <strong>secure backend systems</strong>, and <strong>AI</strong>.</p>
        <p className="hero-university"><GraduationCap size={19} aria-hidden="true" /> University of Southern Mississippi · Class of 2028</p>
        <div className="hero-actions">
          <a href="#projects" className="button primary">View Projects</a>
          <a href={resumeUrl} className="button secondary" download>Download Resume <ArrowDownToLine size={16} aria-hidden="true" /></a>
          <a href={github} className="button secondary" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
      <img className="hero-portrait" src={`${import.meta.env.BASE_URL}images/pp.jpeg`} alt="Nishan Thapa" width={1218} height={1624} fetchPriority="high" />
    </section>
  )
}

function SectionTitle({ title, children }: { title: string; children?: ReactNode }) {
  return <div className="section-title"><h2>{title}</h2>{children && <p className="section-description">{children}</p>}</div>
}

export function About() {
  return (
    <section id="about" className="section container about-grid" tabIndex={-1}>
      <SectionTitle title="About" />
      <div className="about-copy">
        <p>I’m Nishan Thapa, a Computer Science student at the <strong>University of Southern Mississippi</strong>, graduating in <strong>May 2028</strong>.</p>
        <p>I’m interested in how thoughtful interfaces, secure backend systems, and AI can come together. My focus is on growing as a full-stack engineer and exploring the systems behind the experience.</p>
      </div>
    </section>
  )
}

type Project = {
  name: string
  label: string
  type: string
  description: string
  role?: string
  collaboration?: string
  technologies?: string[]
  features?: string[]
  demoUrl?: string
  sourceUrl?: string
  status?: string
}

const projects: Project[] = [
  {
    name: 'PortPower AI', label: '01', type: 'FULL-STACK ENGINEERING / MARITIME TECHNOLOGY',
    role: 'Core Developer',
    description: 'PortPower AI is a maritime port operations platform featuring real-time AIS vessel monitoring, an Express/TypeScript backend, and a React fleet dashboard.',
    technologies: ['React', 'TypeScript', 'Vite', 'Node.js', 'Express', 'WebSockets', 'REST APIs'],
    features: [
      'Implemented WebSocket-based AIS ingestion to process live vessel position reports.',
      'Developed REST endpoints for accessing tracked vessel information.',
      'Integrated real-time vessel monitoring into a React fleet dashboard.',
      'Worked on berth and equipment management interfaces. Completion of optimization and scheduling capabilities has not been verified.',
    ],
    status: 'Live vessel tracking implemented',
  },
  {
    name: 'BenefitPilot', label: '02', type: 'FEATURED · CODELINC 2026',
    description: 'A Python backend for dental insurance cost estimation and treatment scheduling optimization.',
    role: 'Backend Developer',
    collaboration: 'Worked with Bhargav during CodeLinc 2026.',
    technologies: ['Python', 'SQLite', 'Groq AI'],
    features: [
      'Dental insurance cost estimation',
      'Treatment scheduling optimization: Budget, Balanced, and Fastest',
      'SQLite-based demo insurance data',
      'Groq AI integration',
      'PDF/text treatment extraction',
      'NPPES provider lookup',
    ],
    demoUrl: 'https://benefitpilot.onrender.com/',
  },
  {
    name: 'TradeIt', label: '03', type: 'FEATURED PROJECT',
    description: 'Peer-to-peer marketplace for buying, selling, direct trades, and planned three-person circular trades. QR-code-based exchange confirmation and multi-party trade workflows are planned or in progress.',
    technologies: ['TypeScript', 'Node.js', 'Express', 'PostgreSQL'],
    status: 'Under Development',
  },
  {
    name: 'Secure Authentication API', label: '04', type: 'BACKEND PROJECT',
    description: 'TypeScript/Express backend implementing registration, login, authenticated profile access, role-based authorization, JWT access tokens, Argon2id password hashing, HttpOnly refresh-token cookies, PostgreSQL-backed sessions and refresh-token rotation.',
    technologies: ['TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'JWT', 'Argon2id', 'Zod'],
    sourceUrl: 'https://github.com/Nishan-3/secure_auth_api',
  },
]

function ProjectCard({ project }: { project: Project }) {
  const { name, label, type, description, role, collaboration, technologies, features, demoUrl, sourceUrl, status } = project
  const titleId = `project-${label}`

  return (
    <article className={`project-card${demoUrl ? ' project-card-featured' : ''}`} aria-labelledby={titleId}>
      <div className="project-content">
        <p className="eyebrow">{type}</p>
        <h3 id={titleId}>{name}</h3>
        {role && <p className="project-role">{role}</p>}
        {collaboration && <p className="project-collaboration">{collaboration}</p>}
        <p>{description}</p>
        {technologies && <ul className="project-tags" aria-label={`${name} technologies`}>{technologies.map(technology => <li key={technology}>{technology}</li>)}</ul>}
        {features && <ul className="project-features" aria-label={`${name} backend features`}>{features.map(feature => <li key={feature}>{feature}</li>)}</ul>}
        <div className="project-footer">
          {demoUrl ? <a className="button primary" href={demoUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${name} live demo (opens in a new tab)`}>View live demo <ArrowUpRight size={16} aria-hidden="true" /></a> : sourceUrl ? <a className="button secondary" href={sourceUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${name} source code on GitHub (opens in a new tab)`}>View source code <ArrowUpRight size={16} aria-hidden="true" /></a> : <span className="pending-label">{status ?? 'Details coming soon'}</span>}
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  return (
    <section id="projects" tabIndex={-1} className="section container">
      <div className="section-heading-row">
        <SectionTitle title="Projects">A few projects from my development journey.</SectionTitle>
        <a className="text-link" href={github} target="_blank" rel="noreferrer">Explore GitHub <ArrowUpRight size={16} /></a>
      </div>
      <div className="project-grid">
        {projects.map(project => <ProjectCard key={project.name} project={project} />)}
      </div>
    </section>
  )
}

const aiMlProjects: Project[] = [
  {
    name: 'Book Recommendation System', label: 'ML-01', type: 'RECOMMENDATION SYSTEM',
    description: 'Collaborative filtering using nearest-neighbor techniques to build book recommendations.',
    technologies: ['Python', 'Pandas', 'SciPy', 'scikit-learn (NearestNeighbors)'],
    status: 'Collaborative filtering',
  },
  {
    name: 'Diabetes Prediction', label: 'ML-02', type: 'EDUCATIONAL ML PROTOTYPE',
    description: 'An educational machine learning classification prototype using Support Vector Machines (SVM). Intended for learning, not medical diagnosis.',
    technologies: ['Python', 'scikit-learn'],
    status: 'SVM classification',
  },
  {
    name: 'Autism Prediction', label: 'ML-03', type: 'EDUCATIONAL ML PROTOTYPE',
    description: 'An educational ML prototype comparing Decision Tree, Random Forest, and XGBoost classifiers, with hyperparameter tuning using RandomizedSearchCV. Intended for learning, not medical diagnosis.',
    technologies: ['Python', 'scikit-learn', 'XGBoost'],
    status: 'Classifier comparison & tuning',
  },
]

export function AIMLProjects() {
  return (
    <section id="ai-ml-projects" tabIndex={-1} className="section container" aria-labelledby="ai-ml-heading">
      <div className="section-title ai-ml-heading">
        <h2 id="ai-ml-heading">AI &amp; Machine Learning Projects</h2>
        <p className="section-description">Exploring recommendation techniques, classification, and model tuning through educational projects.</p>
      </div>
      <div className="project-grid ml-grid">
        {aiMlProjects.map(project => <ProjectCard key={project.name} project={project} />)}
      </div>
    </section>
  )
}

export function Experience() {
  return (
    <section id="experience" tabIndex={-1} className="section container">
      <div className="experience-grid">
        <SectionTitle title="Experience & Leadership">
          Growing through new perspectives, community, and hands-on opportunities.
        </SectionTitle>
        <div className="timeline">
          <article className="experience-item" aria-labelledby="fellowship-title">
            <p className="eyebrow">FEBRUARY — AUGUST 2026</p>
            <h3 id="fellowship-title">AI Fellow</h3>
            <p className="organization">CodePath × Anthropic AI Fellowship</p>
            <ol className="program-stages" aria-label="Completed program stages">
              <li><strong>AI 101</strong><span>February–May 2026</span></li>
              <li><strong>AI 201</strong><span>June–August 2026</span></li>
            </ol>
            <p>Completed two sequential programs. Across the overall experience, built AI applications with Claude and Claude Code, worked with vectorless RAG and LLM fine-tuning with QLoRA, and applied responsible AI practices.</p>
          </article>
          <article className="experience-item" aria-labelledby="leadership-title">
            <p className="eyebrow">2024–2025 · TWO TERMS</p>
            <h3 id="leadership-title">Campus Leader</h3>
            <p className="organization">Up to Us</p>
            <p>Served as a two-term campus leader, helping students and community members build financial knowledge, understand fiscal responsibility, and engage with Up to Us campaign themes around the nation's fiscal future.</p>
          </article>
        </div>
      </div>
    </section>
  )
}

export function Skills() {
  const categories = [
    { title: 'Programming Languages', icon: Code2, skills: ['TypeScript', 'JavaScript', 'Python', 'C++', 'SQL', 'Swift'] },
    { title: 'Frontend', icon: Code2, skills: ['React', 'HTML', 'CSS', 'Tailwind CSS', 'SwiftUI'] },
    { title: 'Backend', icon: ShieldCheck, skills: ['Node.js', 'Express.js', 'Flask', 'Django', 'REST APIs'] },
    { title: 'Databases', icon: Terminal, skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite', 'ChromaDB'] },
    { title: 'AI & Machine Learning', icon: BrainCircuit, skills: ['scikit-learn', 'Pandas', 'SciPy', 'XGBoost', 'SVM', 'Random Forest', 'collaborative filtering', 'RAG', 'vectorless RAG', 'QLoRA', 'Claude', 'Claude Code', 'Groq'] },
    { title: 'Developer Tools', icon: Terminal, skills: ['Git', 'GitHub', 'Docker', 'VS Code', 'Postman', 'Jupyter Notebook', 'Google Colab'] },
  ]

  return (
    <section id="skills" tabIndex={-1} className="section container">
      <SectionTitle title="Skills" />
      <div className="skills-grid">
        {categories.map(({ title, icon: Icon, skills }, index) => (
          <article className="skill-card" key={title} aria-labelledby={`skill-category-${index}`}>
            <Icon size={24} aria-hidden="true" />
            <h3 id={`skill-category-${index}`}>{title}</h3>
            <ul className="skill-list">
              {skills.map(skill => <li key={skill}>{skill}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Contact() {
  const [copyFeedback, setCopyFeedback] = useState('')

  async function copyEmail() {
    setCopyFeedback('')
    try {
      await navigator.clipboard.writeText(email)
      setCopyFeedback('Email address copied.')
    } catch {
      setCopyFeedback('Couldn’t copy automatically. You can select and copy the email address.')
    }
  }

  return (
    <section id="contact" tabIndex={-1} className="section container contact-section">
      <div>
        <h2>Let’s connect</h2>
        <p>Interested in full-stack engineering, secure systems, or AI? Find me on GitHub and explore what I’m building.</p>
        <div className="contact-email">
          <a href={`mailto:${email}`}>
            <Mail size={17} aria-hidden="true" />
            <span>{email}</span>
          </a>
          <button className="button secondary" type="button" onClick={copyEmail}>Copy Email</button>
        </div>
        <div className="copy-feedback" role="status">{copyFeedback}</div>
      </div>
      <div className="contact-actions">
        <a className="button primary" href={github} target="_blank" rel="noreferrer">Connect on GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
        <a className="button secondary" href={resumeUrl} download>Download Resume <ArrowDownToLine size={16} aria-hidden="true" /></a>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="container footer">
      <p>© {copyrightYear} Nishan Thapa</p>
      <a href="#home">Back to top <ArrowUpRight size={15} aria-hidden="true" /></a>
    </footer>
  )
}
