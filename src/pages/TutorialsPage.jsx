import { Link } from 'react-router-dom'
import { TUTORIAL_TRACKS } from '../data/navigation'

function TutorialsPage() {
  return (
    <article className="doc-prose">
      <h1>Tutorials</h1>
      <p>
        Placeholder overview for BackendJS Academy documentation. Select a
        track from the left sidebar or below to preview the lesson layout.
      </p>

      <h2>Available Tracks</h2>
      <div data-toc-ignore className="grid gap-4 sm:grid-cols-2">
        {TUTORIAL_TRACKS.map((track) => (
          <Link
            key={track.slug}
            to={track.to}
            className="rounded-lg border border-line bg-surface p-4 transition-colors hover:border-line-strong"
          >
            <h3 className="font-semibold text-primary">{track.title}</h3>
            <p className="mt-1 text-sm text-muted">{track.description}</p>
          </Link>
        ))}
      </div>

      <h2>Learning Path</h2>
      <p>
        Placeholder section describing how modules progress from JavaScript
        fundamentals through Node.js, Express, and MySQL.
      </p>
    </article>
  )
}

export default TutorialsPage
