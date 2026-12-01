import {
  createTutorial,
  normalizeTutorialSlug,
} from '../content/schema'
import { SIDEBAR_CATEGORIES } from '../data/sidebar'
import { parseFrontmatter } from './frontmatter'
import { findSidebarTopicByPath, getModuleNeighbors } from './sidebar'

const markdownModules = import.meta.glob('../content/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const TUTORIALS = Object.entries(markdownModules).map(([path, raw]) => {
  const { data, content } = parseFrontmatter(raw)
  return createTutorial(data, content, path)
})

const TUTORIALS_BY_SLUG = new Map(
  TUTORIALS.map((tutorial) => [tutorial.slug, tutorial]),
)

export function getAllTutorials() {
  return TUTORIALS
}

export function getTutorialBySlug(slug) {
  return TUTORIALS_BY_SLUG.get(normalizeTutorialSlug(slug)) || null
}

export function getTutorialByPath(pathname) {
  return getTutorialBySlug(pathname)
}

function formatFallbackTitle(slug) {
  const segment = slug.split('/').pop() || slug
  return segment
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

export function resolveTopicReference(slugOrPath) {
  const normalizedSlug = normalizeTutorialSlug(slugOrPath)
  if (!normalizedSlug) {
    return null
  }

  const tutorial = TUTORIALS_BY_SLUG.get(normalizedSlug)
  if (tutorial) {
    return {
      title: tutorial.title,
      description: tutorial.description,
      to: tutorial.to,
      category: tutorial.category,
      authored: true,
    }
  }

  const targetPath = `/tutorials/${normalizedSlug}`
  const sidebarMatch = findSidebarTopicByPath(SIDEBAR_CATEGORIES, targetPath)
  if (sidebarMatch) {
    return {
      title: sidebarMatch.topic.title,
      description: sidebarMatch.topic.description,
      to: sidebarMatch.topic.to,
      category: sidebarMatch.category.title,
      authored: false,
    }
  }

  return {
    title: formatFallbackTitle(normalizedSlug),
    description: '',
    to: targetPath,
    category: '',
    authored: false,
  }
}

export function getTutorialNavigation(pathname, tutorial = null) {
  const neighbors = getModuleNeighbors(SIDEBAR_CATEGORIES, pathname)
  const currentSlug = normalizeTutorialSlug(pathname)

  const previous = neighbors
    ? resolveTopicReference(neighbors.previous?.to)
    : resolveTopicReference(tutorial?.previousTopic)

  const next = neighbors
    ? resolveTopicReference(neighbors.next?.to)
    : resolveTopicReference(tutorial?.nextTopic)

  const rawRelated = [
    ...(tutorial?.relatedTopics || []),
    ...(neighbors?.current?.relatedTopics || []),
  ]

  const seenPaths = new Set()
  const related = []

  for (const ref of rawRelated) {
    const slug = normalizeTutorialSlug(ref)
    if (!slug || slug === currentSlug) {
      continue
    }

    const resolved = resolveTopicReference(slug)
    if (resolved && !seenPaths.has(resolved.to)) {
      seenPaths.add(resolved.to)
      related.push(resolved)
    }
  }

  return {
    moduleTitle: neighbors?.category?.title || tutorial?.category || '',
    previous,
    next,
    related,
    isFirst: neighbors ? neighbors.isFirst : !previous,
    isLast: neighbors ? neighbors.isLast : !next,
    position: neighbors?.position || null,
    total: neighbors?.total || null,
  }
}
