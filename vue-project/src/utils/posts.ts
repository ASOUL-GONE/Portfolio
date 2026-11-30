import { marked } from 'marked'

export interface Post {
  slug: string
  title: string
  date: string
  excerpt: string
  html: string
}

const files = import.meta.glob('/src/content/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

function parse(raw: string): Post | null {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!match) return null

  const [_, frontmatterRaw, body] = match
  if (!frontmatterRaw || !body) return null

  const frontmatter: Record<string, string> = {}
  for (const line of frontmatterRaw.split('\n')) {
    const idx = line.indexOf(':')
    if (idx === -1) continue
    const key = line.slice(0, idx).trim()
    const value = line.slice(idx + 1).trim().replace(/^["']|["']$/g, '')
    frontmatter[key] = value
  }

  if (!frontmatter.slug || !frontmatter.title) return null

  return {
    slug: frontmatter.slug,
    title: frontmatter.title,
    date: frontmatter.date ?? '',
    excerpt: frontmatter.excerpt ?? '',
    html: marked.parse(body, { async: false }),
  }
}

export const posts: Post[] = Object.values(files)
  .map(parse)
  .filter((p): p is Post => p !== null)
  .sort((a, b) => b.date.localeCompare(a.date)) // newest first

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug)
}