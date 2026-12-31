import type { ExperienceEntry, SkillGroup } from './types'

export const experience: ExperienceEntry[] = [
  {
    id: 'codepath', title: 'Foundations of AI Engineering, Honors', organization: 'CodePath', dates: 'Spring 2026',
    summary: 'Completed CodePath’s AI engineering program with honors.',
  },
  {
    id: 'codepath-ai-201', title: 'AI 201', organization: 'CodePath', dates: 'Enrolled',
    summary: 'The next course in CodePath’s AI series, currently in progress.',
  },
  {
    id: 'front-desk', title: 'Front Desk Assistant', organization: 'University of Southern Mississippi', dates: 'August 2025 – Present',
    summary: 'Support daily front-desk operations and assist students and visitors with inquiries and routine requests.',
  },
  {
    id: 'campus-leader', title: 'Campus Leader', organization: 'Up to Us', dates: '2024 – 2025, two terms',
    summary: 'Served as a two-term campus leader, helping students and community members build financial knowledge, understand fiscal responsibility, and engage with Up to Us campaign themes around the nation’s fiscal future.',
  },
]

export const skillGroups: SkillGroup[] = [
  { title: 'Languages', skills: ['TypeScript', 'JavaScript', 'Python', 'C++', 'SQL', 'Swift'] },
  { title: 'Backend', skills: ['Node.js', 'Express.js', 'Flask', 'Django', 'REST APIs'] },
  { title: 'Databases', skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite', 'ChromaDB'] },
  { title: 'AI and machine learning', skills: ['scikit-learn', 'Pandas', 'SciPy', 'XGBoost', 'SVM', 'Random Forest', 'collaborative filtering', 'RAG', 'vectorless RAG', 'QLoRA', 'Claude', 'Claude Code', 'Groq'] },
  { title: 'Frontend', skills: ['React', 'HTML', 'CSS', 'Tailwind CSS', 'SwiftUI'] },
  { title: 'Developer tools', skills: ['Git', 'GitHub', 'Docker', 'VS Code', 'Postman', 'Jupyter Notebook', 'Google Colab'] },
]
