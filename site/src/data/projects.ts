export type Project = {
  slug: string
  index: string
  title: string
  category: string
  year: string
  summary: string
  overview: string
  tech?: string[]
  contribution?: string
  link?: string
  linkLabel?: string
  image?: string // screenshot in /public; falls back to the abstract preview
  kind: 'match' | 'tool' | 'future'
}

export const PROJECTS: Project[] = [
  {
    slug: 'project-grogu',
    index: '01',
    title: 'Project Grogu',
    category: 'AI / Marketplace',
    year: 'In production',
    summary: 'A playtester marketplace with AI-assisted matchmaking and insights.',
    overview:
      'Project Grogu is a marketplace that connects game studios with playtesters. An AI matchmaking workflow ranks tester applications and generates insights that help studios pick the right people for each build. It is still in production.',
    tech: ['LLM API', 'Prompt design', 'Structured JSON', 'Frontend'],
    contribution:
      'Designed the UI/UX and built the frontend. Integrated the AI matchmaking workflow to rank applications and generate insights, using prompt design and structured JSON handling to connect model output to the interface.',
    link: 'https://project-grogu-pi.vercel.app',
    image: '/projects/project-grogu.webp',
    kind: 'match',
  },
  {
    slug: 'enolarecon',
    index: '02',
    title: 'EnolaRecon',
    category: 'Security / Automation',
    year: '2026',
    summary: 'A modular reconnaissance and web vulnerability assessment platform.',
    overview:
      'EnolaRecon automates repeatable security-testing workflows. It combines a modular reconnaissance suite (subdomain enumeration, DNS intelligence, port scanning, technology fingerprinting) with a web vulnerability scanner that checks for common web application issues.',
    tech: ['Python', 'Flask', 'Docker', 'Reconnaissance', 'Web security'],
    contribution: 'Designed and built both parts: the reconnaissance suite and the web vulnerability scanner.',
    link: 'https://github.com/rad0v/EnolaRecon-Suite',
    linkLabel: 'View on GitHub',
    kind: 'tool',
  },
  {
    slug: 'spearhead',
    index: '03',
    title: 'SpearHead',
    category: 'Security / Automation',
    year: '2026',
    summary: 'A Google dorking framework for reconnaissance automation.',
    overview:
      'SpearHead automates Google dorking: it generates queries, processes results and surfaces potentially exposed web assets and endpoints, such as ones suited to testing for open redirection, so reconnaissance for security testing moves faster.',
    tech: ['Python', 'Docker', 'Google dorking', 'Reconnaissance'],
    contribution: 'Built the framework end to end, including automated query generation and result processing.',
    link: 'https://github.com/rad0v/SpearHead',
    linkLabel: 'View on GitHub',
    kind: 'tool',
  },
  {
    slug: 'titanic-survival-prediction',
    index: '04',
    title: 'Titanic Survival Prediction',
    category: 'Machine Learning',
    year: '2026',
    summary: 'A supervised machine learning pipeline on the Titanic dataset.',
    overview:
      'A supervised learning pipeline that predicts passenger survival: data cleaning, missing-value handling, categorical encoding and exploratory analysis, followed by training and comparing classification models.',
    tech: ['Python', 'Pandas', 'Scikit-learn'],
    contribution: 'Built the full pipeline and evaluated classification models with train/test splits and performance metrics.',
    link: 'https://github.com/rad0v/notebooks/blob/main/titanic_survival_prediction.ipynb',
    linkLabel: 'View notebook',
    kind: 'future',
  },
]
