import { priceLens } from './pricelens'
import { site } from './site'
import type { Link } from './types'

/** Every figure here is either measured and dated, or a count of something the project does. */
export type Chapter = {
  id: 'pricelens' | 'portpower' | 'tradeit' | 'benefitpilot' | 'auth'
  name: string
  date: string
  domain: string
  role: string
  lead: string
  points: string[]
  stat: { value: number; decimals?: number; unit?: string; label: string }
  chips: string[]
  stack: string[]
  links: Link[]
  note?: string
}

export const chapters: Chapter[] = [
  {
    id: 'pricelens', name: 'PriceLens', date: 'Dec 2026', domain: 'Price comparison · Data pipeline',
    role: 'Trading-card price-comparison engine',
    lead: 'The same card is sold under different names in many small stores. PriceLens turns those listings into one catalog and compares only exact printings.',
    points: [
      'Matches listings from 124 online stores to 290,000 trading-card products with deterministic rules.',
      'Resumable ingestion with job leases, transactional checkpoints, and saved rate-limit pauses.',
      'Search sped up with rollup tables, partial covering indexes, and query rewrites.',
    ],
    stat: { value: 13.5, decimals: 1, unit: ' ms', label: 'default search p95 in a local test, down from 1,682 ms' },
    chips: ['8.2 million listings', '124 stores', '2.6 million active in test'],
    stack: ['TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'React'],
    links: [{ label: 'Read the case study', href: priceLens.caseStudyUrl }],
    note: 'Catalog counted December 23, 2026; most prices are historical. Search measured December 18, 2026.',
  },
  {
    id: 'portpower', name: 'PortPower AI', date: '2026', domain: 'Maritime · Real-time data',
    role: 'Co-developer with Bhargav',
    lead: 'A port has to know which vessels are coming and where they can dock. PortPower AI puts live ship positions and berths on one dashboard.',
    points: [
      'A WebSocket client ingests live AIS vessel position reports.',
      'Berth, equipment, and vessel-arrival management, from REST routes and SQL migrations to React pages.',
      'A GitHub Actions workflow builds and tests the project.',
    ],
    stat: { value: 3, label: 'kinds of port data served over REST: vessels, berths, and equipment' },
    chips: ['AIS ingestion', 'WebSockets', 'Manager login'],
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'WebSockets'],
    links: [{ label: 'Source code', href: 'https://github.com/PortPowerAI/PortPowerAI' }],
  },
  {
    id: 'tradeit', name: 'TradeIt', date: '2026', domain: 'Marketplace · Transactions',
    role: 'Peer-to-peer marketplace, in beta',
    lead: 'Buy, sell, or swap an item directly with another person. The hard part is making sure one item is never promised to two people.',
    points: [
      'Database transactions coordinate listing reservations and exchange completion.',
      'Purchase offers, item-for-item trades, and private messaging.',
      'Argon2 password hashing and request validation with Zod.',
    ],
    stat: { value: 2, label: 'confirmations per handoff: each person enters a temporary code' },
    chips: ['Reservations', 'Item swaps', 'Private messaging'],
    stack: ['TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'React', 'Docker'],
    links: [
      { label: 'Live demo', href: 'https://tradeit-web-shkc.onrender.com/' },
      { label: 'Source code', href: 'https://github.com/Nishan-3/tradeit' },
    ],
  },
  {
    id: 'benefitpilot', name: 'BenefitPilot', date: 'CodeLinc 2026', domain: 'Health benefits · Backend and AI',
    role: 'Co-developer with Bhargav',
    lead: 'Dental plans are hard to read, and the order of treatments changes the bill. BenefitPilot reads the plan and lays out the options.',
    points: [
      'Extracts treatments from PDFs and text, with Groq AI integration.',
      'Estimates insurance costs and optimizes the treatment schedule in Python.',
    ],
    stat: { value: 3, label: 'schedules compared side by side: Budget, Balanced, and Fastest' },
    chips: ['PDF extraction', 'Cost estimates', 'Scheduling'],
    stack: ['Python', 'SQLite', 'Groq AI'],
    links: [
      { label: 'Live demo', href: 'https://benefitpilot.onrender.com/' },
      { label: 'Source code', href: 'https://github.com/bhargav-chataut/BenefitPilot' },
    ],
  },
  {
    id: 'auth', name: 'Secure Auth API', date: '2026', domain: 'Security · Backend',
    role: 'Authentication and authorization service',
    lead: 'Login is easy to build and easy to get wrong. This API replaces the refresh token every time it is used.',
    points: [
      'JWT access tokens, with refresh tokens kept in HttpOnly cookies and rotated in a transaction.',
      'Argon2id password hashing and PostgreSQL-backed sessions.',
      'Request validation and role-based authorization.',
    ],
    stat: { value: 5, label: 'endpoints: register, log in, profile, refresh, and log out' },
    chips: ['Token rotation', 'Role-based access', 'HttpOnly cookies'],
    stack: ['TypeScript', 'Express', 'PostgreSQL', 'JWT', 'Argon2id', 'Zod'],
    links: [{ label: 'Source code', href: 'https://github.com/Nishan-3/secure_auth_api' }],
  },
]

/** `id` is both the section's anchor and its theme name in timeline.css. */
export const stops = [
  { id: 'home', label: 'Intro' },
  ...chapters.map(({ id, name }) => ({ id, label: name })),
  { id: 'ai-ml-projects', label: 'AI & ML' },
  { id: 'now', label: 'Now' },
]

export const hero = {
  kicker: `Computer Science · Class of ${site.graduation.slice(-4)}`,
  intro: 'Five projects, from a price-comparison engine to a live port dashboard. Keep scrolling to see how each one works.',
}
