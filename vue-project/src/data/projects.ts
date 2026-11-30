export interface Project {
  slug: string
  title: string
  tagline: string
  category: string      // "PRODUCT EXPLORATION", "FULL-STACK CONCEPT"
  status: 'concept' | 'live'
  liveUrl?: string      // link to the running project
  repoUrl?: string
  visual: 'workshop' | 'setlist'   // which mockup visual the card shows
}

export const projects: Project[] = [
  {
    slug: 'workshop',
    title: 'Workshop',
    tagline: 'A calmer day in the body shop.',
    category: 'PRODUCT EXPLORATION',
    status: 'concept',
    visual: 'workshop',
  },
  {
    slug: 'setlist',
    title: 'Setlist',
    tagline: 'Find your next rhythm.',
    category: 'PRACTICE COMPANION',
    status: 'concept',
    visual: 'setlist',
  },
]

// "On the workbench" = most recent project (first in the array)
export const latestProject: Project = projects[0]!