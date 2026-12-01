import { useLocation } from 'react-router-dom'
import {
  RelatedTopics,
  TutorialPagination,
  TutorialRenderer,
} from '../components/docs'
import { SIDEBAR_CATEGORIES } from '../data/sidebar'
import { findSidebarTopicByPath } from '../utils/sidebar'
import {
  getTutorialByPath,
  getTutorialNavigation,
} from '../utils/tutorials'
import NotFoundPage from './NotFoundPage'

function TutorialTrackPage() {
  const { pathname } = useLocation()
  const tutorial = getTutorialByPath(pathname)

  if (tutorial) {
    return <TutorialRenderer tutorial={tutorial} />
  }

  const sidebarMatch = findSidebarTopicByPath(SIDEBAR_CATEGORIES, pathname)

  if (!sidebarMatch) {
    return <NotFoundPage />
  }

  const { category, topic } = sidebarMatch
  const { moduleTitle, previous, next, related, position, total } =
    getTutorialNavigation(pathname)

  return (
    <article className="space-y-8">
      <div className="doc-prose">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="inline-block rounded bg-accent-subtle px-2.5 py-0.5 text-xs font-medium text-accent-text">
            {category.title}
          </span>
          <span className="text-xs text-muted">{topic.to}</span>
        </div>

        <h1>{topic.title}</h1>
        <p>{topic.description}</p>

        <h2>Introduction</h2>
        <p>
          Placeholder introduction for <strong>{topic.title}</strong> under{' '}
          {category.title}. Full lesson content will be authored as a Markdown
          document in <code>src/content/</code>.
        </p>

        <h2>Prerequisites</h2>
        <p>
          Placeholder prerequisites section outlining recommended concepts
          before starting {topic.title}.
        </p>

        <h2>Key Topics</h2>
        <p>
          Placeholder overview of the concepts and exercises covered in this
          section.
        </p>

        <h3>Core Concepts</h3>
        <p>
          Placeholder subsection covering fundamental patterns and terminology
          for {topic.title}.
        </p>

        <h3>Practical Examples</h3>
        <p>
          Placeholder subsection illustrating real-world backend workflows for{' '}
          {topic.title}.
        </p>

        <h2>Summary</h2>
        <p>
          Placeholder summary wrapping up this {topic.title} documentation page.
        </p>
      </div>

      <RelatedTopics topics={related} />

      <TutorialPagination
        previous={previous}
        next={next}
        moduleTitle={moduleTitle}
        position={position}
        total={total}
      />
    </article>
  )
}

export default TutorialTrackPage
