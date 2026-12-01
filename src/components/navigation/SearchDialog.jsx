import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  FileText,
  Hash,
  Package,
  Search,
  SearchX,
  X,
} from 'lucide-react'
import {
  SEARCH_SUGGESTIONS,
  getSuggestedSearchResults,
  searchSite,
} from '../../utils/search'
import HighlightText from './HighlightText'

const TYPE_ICONS = {
  Tutorial: BookOpen,
  Section: Hash,
  Package: Package,
  Topic: FileText,
  Page: FileText,
}

function SearchDialog({ open, onClose }) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef(null)
  const itemRefs = useRef([])
  const navigate = useNavigate()

  const normalizedQuery = query.trim()
  const suggestions = useMemo(() => getSuggestedSearchResults(), [])
  const results = useMemo(
    () => (normalizedQuery ? searchSite(normalizedQuery, 12) : suggestions),
    [normalizedQuery, suggestions],
  )

  const activeIndex =
    results.length > 0 ? Math.min(selectedIndex, results.length - 1) : -1

  useEffect(() => {
    if (!open) {
      return undefined
    }

    inputRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  useEffect(() => {
    if (!open || activeIndex < 0) {
      return
    }
    itemRefs.current[activeIndex]?.scrollIntoView({ block: 'nearest' })
  }, [open, activeIndex])

  if (!open) {
    return null
  }

  const handleSelect = (to) => {
    setQuery('')
    setSelectedIndex(0)
    onClose()
    navigate(to)
  }

  const handleInputKeyDown = (event) => {
    if (results.length === 0) {
      return
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setSelectedIndex((prev) => (prev + 1) % results.length)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setSelectedIndex((prev) => (prev - 1 + results.length) % results.length)
    } else if (event.key === 'Enter') {
      const target = results[activeIndex] || results[0]
      if (target) {
        event.preventDefault()
        handleSelect(target.to)
      }
    }
  }

  const applySuggestion = (term) => {
    setQuery(term)
    setSelectedIndex(0)
    inputRef.current?.focus()
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Global search"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/35 px-4 pt-16 sm:pt-20 dark:bg-black/60"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-lg border border-line bg-page">
        <div className="flex items-center gap-2.5 border-b border-line px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-muted" />
          <input
            ref={inputRef}
            type="search"
            role="combobox"
            aria-expanded="true"
            aria-controls="global-search-results"
            aria-activedescendant={
              activeIndex >= 0 ? `search-option-${activeIndex}` : undefined
            }
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setSelectedIndex(0)
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Search tutorials, headings, content, and npm packages..."
            className="w-full bg-transparent text-sm text-primary placeholder:text-muted focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setSelectedIndex(0)
                inputRef.current?.focus()
              }}
              aria-label="Clear search query"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted hover:bg-subtle hover:text-primary"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded border border-line bg-surface px-1.5 py-0.5 text-[11px] font-medium text-muted hover:text-primary"
          >
            Esc
          </button>
        </div>

        {!normalizedQuery && (
          <div className="border-b border-line bg-surface/60 px-4 py-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-medium text-muted">
                Suggestions:
              </span>
              {SEARCH_SUGGESTIONS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => applySuggestion(term)}
                  className="rounded border border-line bg-page px-2 py-0.5 text-xs text-secondary transition-colors hover:border-line-strong hover:text-primary"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}

        <div
          id="global-search-results"
          role="listbox"
          aria-label="Search results"
          className="max-h-96 overflow-y-auto p-2"
        >
          {results.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
              <SearchX className="h-7 w-7 text-muted" />
              <p className="mt-3 text-sm font-medium text-primary">
                No results found for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs text-muted">
                Try searching for a tutorial title, section heading, keyword, or
                npm package.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                {SEARCH_SUGGESTIONS.slice(0, 4).map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => applySuggestion(term)}
                    className="rounded border border-line bg-surface px-2.5 py-1 text-xs text-secondary hover:border-line-strong hover:text-primary"
                  >
                    Try {term}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted">
                {normalizedQuery
                  ? `${results.length} result${results.length === 1 ? '' : 's'}`
                  : 'Recommended starting points'}
              </p>

              <ul className="space-y-1">
                {results.map((item, index) => {
                  const Icon = TYPE_ICONS[item.type] || FileText
                  const isActive = index === activeIndex

                  return (
                    <li
                      key={item.id}
                      id={`search-option-${index}`}
                      role="option"
                      aria-selected={isActive}
                      ref={(el) => {
                        itemRefs.current[index] = el
                      }}
                    >
                      <button
                        type="button"
                        onMouseEnter={() => setSelectedIndex(index)}
                        onClick={() => handleSelect(item.to)}
                        className={`flex w-full items-start justify-between gap-3 rounded-md px-3 py-2.5 text-left transition-colors ${
                          isActive ? 'bg-subtle' : 'hover:bg-subtle/60'
                        }`}
                      >
                        <div className="flex min-w-0 items-start gap-2.5">
                          <Icon
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isActive ? 'text-accent' : 'text-muted'
                            }`}
                          />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-primary">
                              <HighlightText
                                text={item.title}
                                query={normalizedQuery}
                              />
                            </p>
                            {item.description && (
                              <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted">
                                <HighlightText
                                  text={item.description}
                                  query={normalizedQuery}
                                />
                              </p>
                            )}
                          </div>
                        </div>

                        <span className="flex shrink-0 items-center gap-1.5 pt-0.5 text-[11px] text-muted">
                          <span className="hidden sm:inline">{item.type}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-line bg-surface/60 px-4 py-2 text-[11px] text-muted">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="rounded border border-line bg-page px-1 py-0.5 font-mono">
                ↑
              </kbd>{' '}
              <kbd className="rounded border border-line bg-page px-1 py-0.5 font-mono">
                ↓
              </kbd>{' '}
              navigate
            </span>
            <span>
              <kbd className="rounded border border-line bg-page px-1 py-0.5 font-mono">
                ↵
              </kbd>{' '}
              open
            </span>
          </div>
          <span>
            <kbd className="rounded border border-line bg-page px-1 py-0.5 font-mono">
              Esc
            </kbd>{' '}
            close
          </span>
        </div>
      </div>
    </div>
  )
}

export default SearchDialog
