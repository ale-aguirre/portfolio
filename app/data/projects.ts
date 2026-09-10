export type CaseStudy = {
  id: 'job-hunter' | 'intent-gate' | 'docunify'
  name: string
  url?: string
  year: string
  status: 'active dev' | 'production' | 'beta'
  client?: string
  image?: string
  /** true when no real screenshot exists yet — renders an honest placeholder,
   *  never a decorative fallback icon. */
  pendingAsset?: boolean
  stack: string[]
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'job-hunter',
    name: 'job-hunter',
    url: 'https://github.com/ale-aguirre/claude-job-hunter',
    year: '2026',
    status: 'active dev',
    image: '/projects/job-hunter.jpg',
    stack: ['Node.js', 'Playwright', 'Claude API', 'SQLite'],
  },
  {
    id: 'intent-gate',
    name: 'intent-gate',
    url: 'https://github.com/ale-aguirre/intent-gate',
    year: '2026',
    status: 'production',
    pendingAsset: true,
    stack: ['TypeScript', 'Vitest', 'Zero deps'],
  },
  {
    id: 'docunify',
    name: 'DocUnify',
    year: '2025',
    status: 'beta',
    client: 'Fumiscor S.A.',
    image: '/projects/docunify.jpg',
    stack: ['Python', 'Flask', 'Groq', 'ChromaDB'],
  },
]

export type MoreWorkItem = {
  id: string
  name: string
  url?: string
}

export const moreWork: MoreWorkItem[] = [
  { id: 'forgix', name: 'Forgix', url: 'https://www.forgix.xyz/' },
  { id: 'skuscribe', name: 'SKUscribe', url: 'https://skuscribe.com' },
  { id: 'cortex', name: 'Cortex' },
]
