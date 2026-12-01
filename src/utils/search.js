import { MAIN_NAV_LINKS } from '../data/navigation'
import { PACKAGES_DOCS } from '../data/packages'
import { SIDEBAR_CATEGORIES } from '../data/sidebar'
import { slugifyHeading } from './headings'
import { flattenSidebarTopics } from './sidebar'
import { getAllTutorials } from './tutorials'

export const SEARCH_SUGGESTIONS = [
  'HTTP',
  'Node.js',
  'Express',
  'MySQL',
  'JWT',
  'dotenv',
]

export function stripMarkdown(markdown) {
  return String(markdown || '')
    .replace(/```[\w-]*\n?/g, ' ')
    .replace(/```/g, ' ')
    .replace(/\[!(?:NOTE|IMPORTANT|WARNING|TIP)\]/gi, ' ')
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^>\s?/gm, '')
    .replace(/[*_~`|]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function extractMarkdownHeadings(markdown) {
  const lines = String(markdown || '').replace(/\r\n/g, '\n').split('\n')
  const headings = []
  const usedIds = new Set()
  let inCodeBlock = false

  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      inCodeBlock = !inCodeBlock
      continue
    }

    if (inCodeBlock) {
      continue
    }

    const match = line.match(/^(#{2,4})\s+(.+?)\s*$/)
    if (!match) {
      continue
    }

    const level = match[1].length
    const label = match[2].replace(/[`*_~]/g, '').trim()
    if (!label) {
      continue
    }

    let id = slugifyHeading(label) || 'section'
    if (usedIds.has(id)) {
      let suffix = 2
      while (usedIds.has(`${id}-${suffix}`)) {
        suffix += 1
      }
      id = `${id}-${suffix}`
    }
    usedIds.add(id)

    headings.push({ id, label, level })
  }

  return headings
}

function buildSearchIndex() {
  const entries = []
  const authoredRoutes = new Set()

  for (const tutorial of getAllTutorials()) {
    authoredRoutes.add(tutorial.to)

    const headings = extractMarkdownHeadings(tutorial.content)
    const plainContent = stripMarkdown(tutorial.content)

    entries.push({
      id: `tutorial:${tutorial.slug}`,
      title: tutorial.title,
      description: tutorial.description,
      content: plainContent,
      headingsText: headings.map((h) => h.label).join(' '),
      category: tutorial.category,
      type: 'Tutorial',
      to: tutorial.to,
      featured: true,
    })

    for (const heading of headings) {
      entries.push({
        id: `section:${tutorial.slug}#${heading.id}`,
        title: heading.label,
        description: `Section in ${tutorial.title} (${tutorial.category})`,
        content: '',
        headingsText: tutorial.title,
        category: tutorial.category,
        type: 'Section',
        to: `${tutorial.to}#${heading.id}`,
        featured: false,
      })
    }
  }

  for (const topic of flattenSidebarTopics(SIDEBAR_CATEGORIES)) {
    if (topic.to === '/tutorials' || authoredRoutes.has(topic.to)) {
      continue
    }

    entries.push({
      id: `topic:${topic.to}`,
      title: topic.title,
      description: topic.subtitle,
      content: '',
      headingsText: '',
      category: topic.category,
      type: 'Topic',
      to: topic.to,
      featured: false,
    })
  }

  for (const pkg of PACKAGES_DOCS) {
    entries.push({
      id: `package:${pkg.id}`,
      title: pkg.name,
      description: pkg.summary,
      content: `${pkg.description} ${pkg.installCommand}`,
      headingsText: pkg.category,
      category: `Package · ${pkg.category}`,
      type: 'Package',
      to: pkg.to,
      featured: pkg.id === 'express' || pkg.id === 'mysql2',
    })
  }

  for (const page of MAIN_NAV_LINKS) {
    entries.push({
      id: `page:${page.to}`,
      title: page.label,
      description: `Navigate to ${page.label}`,
      content: '',
      headingsText: '',
      category: 'Page',
      type: 'Page',
      to: page.to,
      featured: false,
    })
  }

  return entries
}

const SEARCH_INDEX = buildSearchIndex()

export function getSuggestedSearchResults() {
  return SEARCH_INDEX.filter((entry) => entry.featured).slice(0, 5)
}

export function buildMatchSnippet(text, terms, maxLength = 120) {
  if (!text) {
    return ''
  }

  const lower = text.toLowerCase()
  let matchIndex = -1

  for (const term of terms) {
    const idx = lower.indexOf(term)
    if (idx !== -1 && (matchIndex === -1 || idx < matchIndex)) {
      matchIndex = idx
    }
  }

  if (matchIndex === -1) {
    return text.length > maxLength ? `${text.slice(0, maxLength).trim()}…` : text
  }

  const half = Math.floor(maxLength / 2)
  const start = Math.max(0, matchIndex - half)
  const end = Math.min(text.length, start + maxLength)
  const prefix = start > 0 ? '…' : ''
  const suffix = end < text.length ? '…' : ''

  return `${prefix}${text.slice(start, end).trim()}${suffix}`
}

export function searchSite(rawQuery, limit = 12) {
  const normalized = String(rawQuery || '').trim().toLowerCase()
  if (!normalized) {
    return []
  }

  const terms = normalized.split(/\s+/).filter(Boolean)
  const scored = []

  for (const entry of SEARCH_INDEX) {
    const titleLower = entry.title.toLowerCase()
    const descLower = entry.description.toLowerCase()
    const categoryLower = entry.category.toLowerCase()
    const headingsLower = entry.headingsText.toLowerCase()
    const contentLower = entry.content.toLowerCase()

    const combined = `${titleLower} ${descLower} ${categoryLower} ${headingsLower} ${contentLower}`
    if (!terms.every((term) => combined.includes(term))) {
      continue
    }

    let score = 0
    if (titleLower === normalized) {
      score += 120
    } else if (titleLower.startsWith(normalized)) {
      score += 80
    } else if (titleLower.includes(normalized)) {
      score += 55
    }

    let matchedInContentOnly = false

    for (const term of terms) {
      const inTitle = titleLower.includes(term)
      const inDesc = descLower.includes(term)
      const inHeadings = headingsLower.includes(term)
      const inCategory = categoryLower.includes(term)
      const inContent = contentLower.includes(term)

      if (inTitle) score += 30
      if (inHeadings) score += 20
      if (inDesc) score += 16
      if (inCategory) score += 12
      if (inContent) score += 8

      if (!inTitle && !inDesc && inContent) {
        matchedInContentOnly = true
      }
    }

    if (entry.type === 'Tutorial') score += 6
    if (entry.type === 'Package') score += 4

    const snippet = matchedInContentOnly
      ? buildMatchSnippet(entry.content, terms)
      : entry.description

    scored.push({
      id: entry.id,
      title: entry.title,
      description: snippet,
      category: entry.category,
      type: entry.type,
      to: entry.to,
      score,
    })
  }

  scored.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title))
  return scored.slice(0, limit)
}
