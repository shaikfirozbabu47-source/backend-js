export function slugifyHeading(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

export function extractHeadings(container) {
  if (!container) {
    return []
  }

  const elements = Array.from(container.querySelectorAll('h2, h3, h4')).filter(
    (element) => !element.closest('[data-toc-ignore]'),
  )

  const usedIds = new Set()

  return elements
    .map((element) => {
      const label = element.textContent?.trim()
      if (!label) {
        return null
      }

      let id = element.id || slugifyHeading(label) || 'section'
      if (usedIds.has(id)) {
        let suffix = 2
        while (usedIds.has(`${id}-${suffix}`)) {
          suffix += 1
        }
        id = `${id}-${suffix}`
      }

      usedIds.add(id)

      if (element.id !== id) {
        element.id = id
      }

      return {
        id,
        label,
        level: Number(element.tagName.slice(1)),
      }
    })
    .filter(Boolean)
}

export function scrollToHeading(id) {
  const target = document.getElementById(id)
  if (!target) {
    return
  }

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches

  target.scrollIntoView({
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
    block: 'start',
  })

  if (window.location.hash !== `#${id}`) {
    window.history.replaceState(null, '', `#${id}`)
  }
}
