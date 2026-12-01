function stripQuotes(value) {
  const trimmed = value.trim()
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1)
  }
  return trimmed
}

function parseScalar(raw) {
  const trimmed = raw.trim()

  if (trimmed === '' || trimmed === 'null' || trimmed === '~') {
    return null
  }

  if (trimmed === 'true') {
    return true
  }

  if (trimmed === 'false') {
    return false
  }

  if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
    const inner = trimmed.slice(1, -1).trim()
    if (!inner) {
      return []
    }
    return inner.split(',').map((item) => stripQuotes(item))
  }

  return stripQuotes(trimmed)
}

export function parseFrontmatter(rawMarkdown) {
  const normalized = String(rawMarkdown || '').replace(/\r\n/g, '\n')
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)

  if (!match) {
    return {
      data: {},
      content: normalized.trim(),
    }
  }

  const [, yamlBlock, body] = match
  const data = {}
  let activeArrayKey = null

  for (const line of yamlBlock.split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) {
      continue
    }

    if (activeArrayKey && trimmed.startsWith('- ')) {
      data[activeArrayKey].push(stripQuotes(trimmed.slice(2)))
      continue
    }

    const colonIndex = line.indexOf(':')
    if (colonIndex === -1) {
      continue
    }

    const key = line.slice(0, colonIndex).trim()
    const rawValue = line.slice(colonIndex + 1).trim()

    if (rawValue === '') {
      data[key] = []
      activeArrayKey = key
    } else {
      data[key] = parseScalar(rawValue)
      activeArrayKey = null
    }
  }

  return {
    data,
    content: body.trim(),
  }
}
