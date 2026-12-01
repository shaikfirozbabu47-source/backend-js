export const TUTORIAL_DIFFICULTIES = ['beginner', 'intermediate', 'advanced']

export const REQUIRED_TUTORIAL_FIELDS = [
  'title',
  'slug',
  'category',
  'description',
  'difficulty',
]

function normalizeStringArray(value) {
  if (Array.isArray(value)) {
    return value
      .map((item) => String(item).trim())
      .filter(Boolean)
  }

  if (typeof value === 'string' && value.trim()) {
    return [value.trim()]
  }

  return []
}

function normalizeNullableTopic(value) {
  if (value === null || value === undefined) {
    return null
  }

  const trimmed = String(value).trim()
  if (!trimmed || trimmed.toLowerCase() === 'null') {
    return null
  }

  return trimmed.replace(/^\/+|\/+$/g, '')
}

function deriveSlugFromPath(sourcePath) {
  return sourcePath
    .replace(/^.*\/content\//, '')
    .replace(/\.mdx?$/i, '')
    .replace(/\/index$/i, '')
}

export function normalizeTutorialSlug(slugOrPath) {
  if (!slugOrPath) {
    return ''
  }

  return String(slugOrPath)
    .trim()
    .replace(/^\/+/, '')
    .replace(/^tutorials\//, '')
    .replace(/\/+$/, '')
}

export function createTutorial(frontmatter, content, sourcePath = '') {
  const rawSlug = frontmatter.slug || deriveSlugFromPath(sourcePath)
  const slug = normalizeTutorialSlug(rawSlug)
  const difficulty = String(frontmatter.difficulty || 'beginner')
    .trim()
    .toLowerCase()

  const tutorial = {
    title: String(frontmatter.title || '').trim(),
    slug,
    category: String(frontmatter.category || '').trim(),
    description: String(frontmatter.description || '').trim(),
    difficulty: TUTORIAL_DIFFICULTIES.includes(difficulty)
      ? difficulty
      : 'beginner',
    prerequisites: normalizeStringArray(frontmatter.prerequisites),
    content: String(content || '').trim(),
    relatedTopics: normalizeStringArray(frontmatter.relatedTopics).map(
      normalizeTutorialSlug,
    ),
    previousTopic: normalizeNullableTopic(frontmatter.previousTopic),
    nextTopic: normalizeNullableTopic(frontmatter.nextTopic),
    to: slug ? `/tutorials/${slug}` : '/tutorials',
  }

  if (import.meta.env?.DEV) {
    for (const field of REQUIRED_TUTORIAL_FIELDS) {
      if (!tutorial[field]) {
        console.warn(
          `[content-schema] Missing required field "${field}" in ${sourcePath || slug}`,
        )
      }
    }
  }

  return tutorial
}
