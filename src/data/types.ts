export interface CaseStudy {
  slug: string
  title: string
  subtitle: string
  year: string
  role: string
  duration: string
  tags: string[]
  cover: string
  coverAlt: string
  accent: string
  summary: string
  challenge: string
  approach: string[]
  process: { title: string; body: string }[]
  outcome: { value: string; label: string }[]
  learnings: string[]
}

export interface BlogPost {
  slug: string
  title: string
  date: string
  readingTime: string
  category: string
  excerpt: string
  content: string
}
