import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

function RelatedTopics({ topics = [] }) {
  if (topics.length === 0) {
    return null
  }

  return (
    <section
      data-toc-ignore
      aria-labelledby="related-topics-heading"
      className="border-t border-line pt-6"
    >
      <h2
        id="related-topics-heading"
        className="text-xs font-semibold uppercase tracking-wider text-muted"
      >
        Related Topics
      </h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {topics.map((topic) => (
          <Link
            key={topic.to}
            to={topic.to}
            className="flex items-center justify-between gap-3 rounded-lg border border-line bg-surface px-4 py-3 transition-colors hover:border-line-strong"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-primary">
                {topic.title}
              </p>
              {topic.category && (
                <p className="truncate text-xs text-muted">{topic.category}</p>
              )}
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-muted" />
          </Link>
        ))}
      </div>
    </section>
  )
}

export default RelatedTopics
