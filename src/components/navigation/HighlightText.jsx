function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function HighlightText({ text = '', query = '' }) {
  const terms = String(query || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)

  if (!text || terms.length === 0) {
    return text
  }

  const uniqueTerms = Array.from(new Set(terms)).sort(
    (a, b) => b.length - a.length,
  )
  const pattern = new RegExp(`(${uniqueTerms.map(escapeRegExp).join('|')})`, 'gi')
  const parts = String(text).split(pattern)

  return parts.map((part, index) => {
    const isMatch = uniqueTerms.some(
      (term) => part.toLowerCase() === term.toLowerCase(),
    )

    if (!isMatch) {
      return part
    }

    return (
      <mark
        key={`${index}-${part}`}
        className="rounded-xs bg-accent-subtle px-0.5 font-medium text-accent-text"
      >
        {part}
      </mark>
    )
  })
}

export default HighlightText
