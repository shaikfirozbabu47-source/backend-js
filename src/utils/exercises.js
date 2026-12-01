import { normalizeTutorialSlug } from '../content/schema'
import { normalizeExerciseSet } from '../content/exercises/schema'

const exerciseModules = import.meta.glob('../content/exercises/*.js', {
  eager: true,
})

const EXERCISES_BY_SLUG = new Map()

for (const [path, module] of Object.entries(exerciseModules)) {
  if (path.endsWith('/schema.js')) {
    continue
  }

  const sets = module.default
  if (!sets || typeof sets !== 'object' || Array.isArray(sets)) {
    continue
  }

  for (const [slug, exercises] of Object.entries(sets)) {
    const key = normalizeTutorialSlug(slug)
    if (!key) {
      continue
    }

    if (EXERCISES_BY_SLUG.has(key) && import.meta.env?.DEV) {
      console.warn(`[exercises] Duplicate exercise set for "${key}" in ${path}`)
    }

    EXERCISES_BY_SLUG.set(key, normalizeExerciseSet(exercises, `${path} (${key})`))
  }
}

export function getExercisesBySlug(slug) {
  return EXERCISES_BY_SLUG.get(normalizeTutorialSlug(slug)) || []
}
