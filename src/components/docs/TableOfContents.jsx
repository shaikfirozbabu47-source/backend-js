import { useEffect, useState } from 'react'
import { List } from 'lucide-react'
import { scrollToHeading } from '../../utils/headings'

const LEVEL_PADDING = {
  2: 'pl-3 text-sm',
  3: 'pl-6 text-[13px]',
  4: 'pl-9 text-xs',
}

function getActiveHeadingId(headings) {
  if (headings.length === 0) {
    return ''
  }

  const nearBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 4

  if (nearBottom) {
    return headings[headings.length - 1].id
  }

  const triggerOffset = 96
  let currentId = headings[0].id

  for (const heading of headings) {
    const element = document.getElementById(heading.id)
    if (!element) {
      continue
    }

    if (element.getBoundingClientRect().top <= triggerOffset) {
      currentId = heading.id
    } else {
      break
    }
  }

  return currentId
}

function useActiveHeading(headings) {
  const [selectedId, setSelectedId] = useState('')

  const activeId = headings.some((heading) => heading.id === selectedId)
    ? selectedId
    : (headings[0]?.id ?? '')

  useEffect(() => {
    if (headings.length === 0) {
      return undefined
    }

    let frameId = 0

    const scheduleUpdate = () => {
      if (frameId) {
        return
      }
      frameId = window.requestAnimationFrame(() => {
        frameId = 0
        setSelectedId(getActiveHeadingId(headings))
      })
    }

    scheduleUpdate()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })

    return () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId)
      }
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [headings])

  return [activeId, setSelectedId]
}

function TocList({ headings, activeId, onSelect }) {
  const handleClick = (event, id) => {
    event.preventDefault()
    onSelect?.(id, event.currentTarget)
    scrollToHeading(id)
  }

  return (
    <ul className="space-y-1">
      {headings.map((heading) => {
        const isActive = activeId === heading.id
        const levelClass = LEVEL_PADDING[heading.level] || LEVEL_PADDING[4]

        return (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              onClick={(event) => handleClick(event, heading.id)}
              className={`-ml-px block border-l py-1 transition-colors ${levelClass} ${
                isActive
                  ? 'border-accent font-medium text-accent-text'
                  : 'border-transparent text-muted hover:border-line-strong hover:text-primary'
              }`}
            >
              {heading.label}
            </a>
          </li>
        )
      })}
    </ul>
  )
}

export function MobileTableOfContents({ headings = [] }) {
  const [activeId, setSelectedId] = useActiveHeading(headings)

  if (headings.length === 0) {
    return null
  }

  const handleSelect = (id, linkElement) => {
    setSelectedId(id)
    linkElement.closest('details')?.removeAttribute('open')
  }

  return (
    <details
      data-toc-ignore
      className="mb-6 rounded-md border border-line bg-surface px-4 py-2.5 xl:hidden"
    >
      <summary className="flex cursor-pointer items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
        <List className="h-3.5 w-3.5" />
        <span>On this page</span>
      </summary>
      <nav
        aria-label="Table of contents"
        className="mt-2.5 border-t border-line pt-2.5"
      >
        <div className="border-l border-line">
          <TocList
            headings={headings}
            activeId={activeId}
            onSelect={handleSelect}
          />
        </div>
      </nav>
    </details>
  )
}

function TableOfContents({ headings = [] }) {
  const [activeId, setSelectedId] = useActiveHeading(headings)

  if (headings.length === 0) {
    return null
  }

  return (
    <aside
      aria-label="Table of contents"
      className="hidden xl:sticky xl:top-header xl:block xl:h-[calc(100vh-var(--header-height))] xl:w-toc xl:shrink-0 xl:overflow-y-auto xl:py-8 xl:pl-6"
    >
      <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
        <List className="h-3.5 w-3.5" />
        <span>On this page</span>
      </div>

      <nav className="border-l border-line">
        <TocList
          headings={headings}
          activeId={activeId}
          onSelect={(id) => setSelectedId(id)}
        />
      </nav>
    </aside>
  )
}

export default TableOfContents
