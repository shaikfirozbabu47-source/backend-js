import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react'

function TutorialPagination({
  previous = null,
  next = null,
  moduleTitle = '',
  position = null,
  total = null,
}) {
  if (!previous && !next) {
    return null
  }

  return (
    <nav
      data-toc-ignore
      aria-label="Tutorial pagination"
      className="space-y-3 border-t border-line pt-6"
    >
      {moduleTitle && position && total && (
        <p className="text-xs text-muted">
          Topic {position} of {total} in{' '}
          <span className="font-medium text-secondary">{moduleTitle}</span>
        </p>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        {previous ? (
          <Link
            to={previous.to}
            className="flex h-full flex-col justify-between rounded-lg border border-line bg-surface p-4 transition-colors hover:border-line-strong"
          >
            <span className="flex items-center gap-1.5 text-xs text-muted">
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Previous</span>
            </span>
            <span className="mt-1 text-sm font-medium text-primary">
              {previous.title}
            </span>
          </Link>
        ) : (
          <div className="flex h-full flex-col justify-between rounded-lg border border-dashed border-line p-4 text-muted">
            <span className="text-xs">Start of module</span>
            <span className="mt-1 text-sm">
              First topic{moduleTitle ? ` in ${moduleTitle}` : ''}
            </span>
          </div>
        )}

        {next ? (
          <Link
            to={next.to}
            className="flex h-full flex-col items-end justify-between rounded-lg border border-line bg-surface p-4 text-right transition-colors hover:border-line-strong"
          >
            <span className="flex items-center gap-1.5 text-xs text-muted">
              <span>Next</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
            <span className="mt-1 text-sm font-medium text-primary">
              {next.title}
            </span>
          </Link>
        ) : (
          <Link
            to="/tutorials"
            className="flex h-full flex-col items-end justify-between rounded-lg border border-dashed border-line p-4 text-right transition-colors hover:border-line-strong"
          >
            <span className="flex items-center gap-1.5 text-xs text-muted">
              <span>End of module</span>
              <BookOpen className="h-3.5 w-3.5" />
            </span>
            <span className="mt-1 text-sm font-medium text-secondary">
              Back to all tutorials
            </span>
          </Link>
        )}
      </div>
    </nav>
  )
}

export default TutorialPagination
