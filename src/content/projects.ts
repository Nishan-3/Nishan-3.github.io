import type { Project, ProjectArea } from './types'

// The hash selects the filter, so a link such as /#backend-projects opens the list already filtered.
export const projectFilters: { area: ProjectArea; label: string; hash: string }[] = [
  { area: 'backend', label: 'Backend', hash: 'backend-projects' },
  { area: 'full-stack', label: 'Full-stack', hash: 'full-stack-projects' },
  { area: 'ai-ml', label: 'AI & ML', hash: 'ai-ml-projects' },
]

export const projects: Project[] = [
  {
    id: 'portpower-ai', name: 'PortPower AI', kind: 'Real-time maritime data',
    areas: ['backend', 'full-stack'],
    role: 'Co-developer with Bhargav',
    description: 'A maritime port operations platform featuring real-time AIS vessel monitoring, an Express/TypeScript backend, and a React fleet dashboard.',
    technologies: ['React', 'TypeScript', 'Vite', 'Node.js', 'Express', 'WebSockets', 'REST APIs'],
    highlights: [
      'A WebSocket client ingests live vessel position reports.',
      'REST endpoints serve vessel, berth, and equipment data to the dashboard.',
    ],
    sourceUrl: 'https://github.com/PortPowerAI/PortPowerAI',
  },
  {
    id: 'tradeit', name: 'TradeIt', kind: 'Transactional marketplace, in beta',
    areas: ['backend', 'full-stack'],
    description: 'A peer-to-peer marketplace for buying, selling, and swapping items, with purchase offers, direct item-for-item trades, and private messaging.',
    technologies: ['TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'React', 'Zod', 'Docker'],
    highlights: [
      'Database transactions coordinate listing reservations and exchange completion.',
      'Both participants confirm a handoff using temporary codes.',
    ],
    demoUrl: 'https://tradeit-web-shkc.onrender.com/',
    sourceUrl: 'https://github.com/Nishan-3/tradeit',
  },
  {
    id: 'benefitpilot', name: 'BenefitPilot', kind: 'Backend and AI, CodeLinc 2026',
    areas: ['backend', 'ai-ml'],
    role: 'Co-developer with Bhargav',
    description: 'A Python backend for dental insurance cost estimation and treatment scheduling optimization.',
    technologies: ['Python', 'SQLite', 'Groq AI'],
    highlights: [
      'Compares Budget, Balanced, and Fastest treatment schedules.',
      'Extracts treatments from PDFs and text, with Groq AI integration.',
    ],
    demoUrl: 'https://benefitpilot.onrender.com/',
    sourceUrl: 'https://github.com/bhargav-chataut/BenefitPilot',
  },
  {
    id: 'secure-auth-api', name: 'Secure Authentication API', kind: 'Backend security',
    areas: ['backend'],
    description: 'A TypeScript/Express backend for registration, login, authenticated profile access, and role-based authorization.',
    technologies: ['TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'JWT', 'Argon2id', 'Zod'],
    highlights: [
      'JWT access tokens with HttpOnly refresh-token cookies and refresh-token rotation.',
      'Argon2id password hashing and PostgreSQL-backed sessions.',
    ],
    sourceUrl: 'https://github.com/Nishan-3/secure_auth_api',
  },
  {
    id: 'book-recommendations', name: 'Book Recommendation System', kind: 'Recommendation system',
    areas: ['ai-ml'],
    description: 'Collaborative filtering using nearest-neighbor techniques to build book recommendations.',
    technologies: ['Python', 'Pandas', 'SciPy', 'scikit-learn (NearestNeighbors)'],
  },
  {
    id: 'diabetes-prediction', name: 'Diabetes Prediction', kind: 'Educational prototype',
    areas: ['ai-ml'],
    description: 'Classification using Support Vector Machines (SVM). Intended for learning, not medical diagnosis.',
    technologies: ['Python', 'scikit-learn'],
  },
  {
    id: 'autism-prediction', name: 'Autism Prediction', kind: 'Educational prototype',
    areas: ['ai-ml'],
    description: 'Compares Decision Tree, Random Forest, and XGBoost classifiers, tuned with RandomizedSearchCV. Intended for learning, not medical diagnosis.',
    technologies: ['Python', 'scikit-learn', 'XGBoost'],
  },
]
