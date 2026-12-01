import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <div className="space-y-4 py-8">
      <p className="text-sm font-semibold text-accent-text">404</p>
      <h1 className="text-2xl font-bold tracking-tight text-primary">
        Page not found
      </h1>
      <p className="text-muted">
        The route you requested does not exist.
      </p>
      <div className="flex gap-3 pt-2">
        <Link
          to="/"
          className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover"
        >
          Go Home
        </Link>
        <Link
          to="/tutorials"
          className="rounded-lg border border-line bg-surface px-4 py-2 text-sm font-medium text-secondary transition-colors hover:border-line-strong hover:text-primary"
        >
          View Tutorials
        </Link>
      </div>
    </div>
  )
}

export default NotFoundPage
