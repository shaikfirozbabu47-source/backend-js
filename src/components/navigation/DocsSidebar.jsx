import { useEffect, useMemo, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { ChevronRight, PanelLeft, X } from 'lucide-react'
import { SIDEBAR_CATEGORIES } from '../../data/sidebar'
import { findSidebarTopicByPath } from '../../utils/sidebar'

function topicLinkClass({ isActive }) {
  return `block flex-1 rounded-md px-2.5 py-1.5 text-sm transition-colors ${
    isActive
      ? 'bg-accent-subtle font-medium text-accent-text'
      : 'text-secondary hover:bg-subtle hover:text-primary'
  }`
}

function SidebarTopic({ item, isExpanded, onToggle, onNavigate }) {
  const hasChildren = Boolean(item.children?.length)

  if (!hasChildren) {
    return (
      <NavLink
        to={item.to}
        end={item.end}
        onClick={onNavigate}
        className={topicLinkClass}
      >
        {item.title}
      </NavLink>
    )
  }

  const open = isExpanded(item.id)

  return (
    <div>
      <div className="flex items-center gap-1">
        <NavLink
          to={item.to}
          end
          onClick={onNavigate}
          className={topicLinkClass}
        >
          {item.title}
        </NavLink>
        <button
          type="button"
          onClick={() => onToggle(item.id, open)}
          aria-expanded={open}
          aria-label={`Toggle ${item.title} subtopics`}
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted transition-colors hover:bg-subtle hover:text-primary"
        >
          <ChevronRight
            className={`h-3.5 w-3.5 transition-transform duration-150 ${
              open ? 'rotate-90' : ''
            }`}
          />
        </button>
      </div>

      <div
        className={`grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <ul className="mt-1 ml-2.5 space-y-1 border-l border-line pl-2.5">
            {item.children.map((child) => (
              <li key={child.id}>
                <SidebarTopic
                  item={child}
                  isExpanded={isExpanded}
                  onToggle={onToggle}
                  onNavigate={onNavigate}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

function DocsSidebar() {
  const { pathname } = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [overrides, setOverrides] = useState({})

  const activeMatch = useMemo(
    () => findSidebarTopicByPath(SIDEBAR_CATEGORIES, pathname),
    [pathname],
  )

  const activeAncestors = useMemo(
    () => new Set(activeMatch ? activeMatch.ancestorIds : []),
    [activeMatch],
  )

  useEffect(() => {
    if (!mobileOpen) {
      return undefined
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [mobileOpen])

  const isExpanded = (id, defaultOpen = false) =>
    overrides[id] ?? (activeAncestors.has(id) || Boolean(defaultOpen))

  const handleToggle = (id, currentOpen) => {
    setOverrides((prev) => ({
      ...prev,
      [id]: !currentOpen,
    }))
  }

  const closeMobile = () => setMobileOpen(false)

  return (
    <>
      <div className="flex items-center justify-between border-b border-line py-2.5 md:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-expanded={mobileOpen}
          aria-controls="docs-sidebar-nav"
          className="inline-flex items-center gap-2 rounded-md px-2 py-1 text-sm font-medium text-primary transition-colors hover:bg-subtle"
        >
          <PanelLeft className="h-4 w-4 text-accent" />
          <span>Menu</span>
        </button>

        {activeMatch && (
          <span className="truncate pl-4 text-xs text-muted">
            {activeMatch.category.title} /{' '}
            <span className="font-medium text-secondary">
              {activeMatch.topic.title}
            </span>
          </span>
        )}
      </div>

      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={closeMobile}
          className="fixed inset-0 z-40 bg-black/35 md:hidden dark:bg-black/60"
        />
      )}

      <aside
        id="docs-sidebar-nav"
        aria-label="Tutorials navigation"
        className={`fixed inset-y-0 left-0 z-50 w-72 overflow-y-auto border-r border-line bg-page p-5 transition-transform duration-200 ease-out motion-reduce:transition-none md:sticky md:top-header md:z-auto md:h-[calc(100vh-var(--header-height))] md:w-sidebar md:shrink-0 md:translate-x-0 md:bg-transparent md:px-0 md:py-8 md:pr-5 md:transition-none ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-4 flex items-center justify-between border-b border-line pb-3 md:hidden">
          <span className="text-sm font-semibold text-primary">
            Curriculum
          </span>
          <button
            type="button"
            onClick={closeMobile}
            aria-label="Close tutorial navigation"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted hover:bg-subtle hover:text-primary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="space-y-2">
          {SIDEBAR_CATEGORIES.map((category) => {
            const open = isExpanded(category.id, category.defaultOpen)

            return (
              <div key={category.id} className="pb-1">
                <button
                  type="button"
                  onClick={() => handleToggle(category.id, open)}
                  aria-expanded={open}
                  aria-controls={`category-${category.id}`}
                  className="flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-xs font-semibold uppercase tracking-wider text-muted transition-colors hover:bg-subtle hover:text-primary"
                >
                  <span>{category.title}</span>
                  <ChevronRight
                    className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
                      open ? 'rotate-90 text-primary' : ''
                    }`}
                  />
                </button>

                <div
                  id={`category-${category.id}`}
                  className={`grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none ${
                    open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <ul className="mt-1 space-y-1 pl-1">
                      {category.items.map((item) => (
                        <li key={item.id}>
                          <SidebarTopic
                            item={item}
                            isExpanded={isExpanded}
                            onToggle={handleToggle}
                            onNavigate={closeMobile}
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )
          })}
        </nav>
      </aside>
    </>
  )
}

export default DocsSidebar
