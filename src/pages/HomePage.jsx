import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  Clock,
  Code2,
  Database,
  FolderGit2,
  Globe,
  Layers,
  Lock,
  Package,
  Route,
  Search,
  Server,
  ShieldCheck,
  TrendingUp,
  X,
} from 'lucide-react'
import { SIDEBAR_CATEGORIES } from '../data/sidebar'
import {
  CATEGORY_META,
  GETTING_STARTED_STEPS,
  LEARNING_MODULES,
  POPULAR_TOPICS,
  RECENT_TUTORIALS,
} from '../data/home'
import { searchSite } from '../utils/search'
import HighlightText from '../components/navigation/HighlightText'

const CATEGORY_ICONS = {
  'backend-fundamentals': Globe,
  javascript: Code2,
  nodejs: Server,
  'npm-packages': Package,
  express: Route,
  mysql: Database,
  authentication: Lock,
  'advanced-backend': ShieldCheck,
  projects: FolderGit2,
}

function countCategoryTopics(items) {
  return items.reduce(
    (total, item) =>
      total + 1 + (item.children?.length ? countCategoryTopics(item.children) : 0),
    0,
  )
}

function HomePage() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const normalizedQuery = query.trim()

  const searchResults = useMemo(
    () => (normalizedQuery ? searchSite(normalizedQuery, 6) : []),
    [normalizedQuery],
  )

  const handleSearchSubmit = (event) => {
    event.preventDefault()
    if (searchResults.length > 0) {
      navigate(searchResults[0].to)
    }
  }

  return (
    <div className="space-y-14 pb-8">
      {/* Simple Documentation Hero + Prominent Search */}
      <section className="border-b border-line pb-10 pt-2">
        <div className="max-w-3xl space-y-4">
          <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            BackendJS Academy
          </h1>
          <p className="text-base leading-relaxed text-secondary sm:text-lg">
            Structured documentation and tutorials for learning backend
            JavaScript—from HTTP fundamentals and Node.js internals to Express
            APIs, MySQL databases, and authentication.
          </p>

          <form
            onSubmit={handleSearchSubmit}
            role="search"
            aria-label="Search tutorials"
            className="relative pt-2"
          >
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search tutorials, topics, or modules (e.g. HTTP, Express, MySQL, JWT)..."
                aria-label="Search tutorials, topics, or modules"
                className="w-full rounded-lg border border-line bg-surface py-2.5 pr-10 pl-10 text-sm text-primary placeholder:text-muted focus:border-accent focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 inline-flex h-6 w-6 items-center justify-center rounded text-muted hover:bg-subtle hover:text-primary"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {normalizedQuery && (
              <div className="mt-2 overflow-hidden rounded-lg border border-line bg-page">
                {searchResults.length === 0 ? (
                  <p className="px-4 py-3 text-sm text-muted">
                    No matching tutorials found for &ldquo;{query}&rdquo;.
                  </p>
                ) : (
                  <ul className="divide-y divide-line">
                    {searchResults.map((item) => (
                      <li key={item.id}>
                        <Link
                          to={item.to}
                          className="flex items-center justify-between gap-4 px-4 py-2.5 transition-colors hover:bg-subtle"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-primary">
                              <HighlightText
                                text={item.title}
                                query={normalizedQuery}
                              />
                            </p>
                            <p className="truncate text-xs text-muted">
                              <HighlightText
                                text={item.description || item.category}
                                query={normalizedQuery}
                              />
                            </p>
                          </div>
                          <span className="flex shrink-0 items-center gap-1.5 text-xs text-muted">
                            <span>{item.type}</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </form>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/tutorials"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover"
            >
              <BookOpen className="h-4 w-4" />
              <span>Browse All Tutorials</span>
            </Link>
            <Link
              to="/tutorials/backend-fundamentals/what-is-backend"
              className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-4 py-2 text-sm font-medium text-secondary transition-colors hover:border-line-strong hover:text-primary"
            >
              <span>Start with Fundamentals</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/packages"
              className="inline-flex items-center rounded-md border border-line bg-surface px-4 py-2 text-sm font-medium text-secondary transition-colors hover:border-line-strong hover:text-primary"
            >
              npm Packages
            </Link>
          </div>
        </div>
      </section>

      {/* Browse Tutorials */}
      <section aria-labelledby="browse-tutorials-heading" className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2
              id="browse-tutorials-heading"
              className="text-xl font-semibold tracking-tight text-primary"
            >
              Browse Tutorials
            </h2>
            <p className="mt-1 text-sm text-muted">
              Navigate directly by backend JavaScript subject area.
            </p>
          </div>
          <Link
            to="/tutorials"
            className="inline-flex items-center gap-1 text-sm font-medium text-accent-text hover:underline"
          >
            <span>Full curriculum</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SIDEBAR_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || BookOpen
            const meta = CATEGORY_META[category.id]
            const topicCount = countCategoryTopics(category.items)
            const previewItems = category.items.slice(0, 3)

            return (
              <div
                key={category.id}
                className="flex flex-col justify-between rounded-lg border border-line bg-surface p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Link
                      to={meta?.entryTo || category.items[0]?.to || '/tutorials'}
                      className="flex items-center gap-2 font-semibold text-primary hover:text-accent-text"
                    >
                      <Icon className="h-4 w-4 text-accent" />
                      <span>{category.title}</span>
                    </Link>
                    <span className="text-xs text-muted">
                      {topicCount} topics
                    </span>
                  </div>

                  {meta?.summary && (
                    <p className="mt-2 text-sm text-muted">{meta.summary}</p>
                  )}

                  <ul className="mt-4 space-y-1.5 border-t border-line pt-3">
                    {previewItems.map((item) => (
                      <li key={item.id}>
                        <Link
                          to={item.to}
                          className="flex items-center justify-between gap-2 text-sm text-secondary transition-colors hover:text-accent-text"
                        >
                          <span className="truncate">{item.title}</span>
                          <ArrowRight className="h-3 w-3 shrink-0 opacity-60" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Learning Modules */}
      <section aria-labelledby="learning-modules-heading" className="space-y-5">
        <div className="flex items-center gap-2">
          <Layers className="h-5 w-5 text-accent" />
          <h2
            id="learning-modules-heading"
            className="text-xl font-semibold tracking-tight text-primary"
          >
            Learning Modules
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {LEARNING_MODULES.map((module) => (
            <Link
              key={module.step}
              to={module.to}
              className="group flex flex-col justify-between rounded-lg border border-line bg-surface p-5 transition-colors hover:border-line-strong"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-accent-text">
                    MODULE {module.step}
                  </span>
                  <ArrowRight className="h-4 w-4 text-muted transition-colors group-hover:text-primary" />
                </div>
                <h3 className="mt-2 font-semibold text-primary">
                  {module.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {module.description}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                {module.tracks.map((track) => (
                  <span
                    key={track}
                    className="rounded border border-line bg-page px-2 py-0.5 text-xs text-secondary"
                  >
                    {track}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Topics + Recently Added Tutorials */}
      <div className="grid gap-8 lg:grid-cols-2">
        <section aria-labelledby="popular-topics-heading" className="space-y-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-accent" />
            <h2
              id="popular-topics-heading"
              className="text-lg font-semibold tracking-tight text-primary"
            >
              Popular Topics
            </h2>
          </div>

          <div className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface">
            {POPULAR_TOPICS.map((topic) => (
              <Link
                key={topic.to}
                to={topic.to}
                className="flex items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-subtle"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-primary">
                    {topic.title}
                  </p>
                  <p className="text-xs text-muted">{topic.category}</p>
                </div>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted" />
              </Link>
            ))}
          </div>
        </section>

        <section aria-labelledby="recent-tutorials-heading" className="space-y-4">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-accent" />
            <h2
              id="recent-tutorials-heading"
              className="text-lg font-semibold tracking-tight text-primary"
            >
              Recently Added Tutorials
            </h2>
          </div>

          <div className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface">
            {RECENT_TUTORIALS.map((tutorial) => (
              <Link
                key={tutorial.to}
                to={tutorial.to}
                className="flex items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-subtle"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-primary">
                    {tutorial.title}
                  </p>
                  <p className="text-xs text-muted">{tutorial.category}</p>
                </div>
                <span className="shrink-0 rounded bg-accent-subtle px-2 py-0.5 text-xs font-medium text-accent-text">
                  {tutorial.tag}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Getting Started */}
      <section
        aria-labelledby="getting-started-heading"
        className="rounded-lg border border-line bg-surface p-6"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
          <div>
            <h2
              id="getting-started-heading"
              className="text-lg font-semibold tracking-tight text-primary"
            >
              Getting Started
            </h2>
            <p className="mt-1 text-sm text-muted">
              Follow these three steps if you are new to backend development with
              JavaScript.
            </p>
          </div>
          <Link
            to="/projects"
            className="text-sm font-medium text-accent-text hover:underline"
          >
            View all projects
          </Link>
        </div>

        <ol className="mt-5 grid gap-5 md:grid-cols-3">
          {GETTING_STARTED_STEPS.map((item) => (
            <li key={item.step} className="space-y-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded border border-line bg-page font-mono text-xs font-semibold text-primary">
                {item.step}
              </span>
              <h3 className="text-sm font-semibold text-primary">
                {item.title}
              </h3>
              <p className="text-sm text-muted">{item.description}</p>
              <Link
                to={item.to}
                className="inline-flex items-center gap-1 pt-0.5 text-sm font-medium text-accent-text hover:underline"
              >
                <span>{item.linkLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}

export default HomePage
