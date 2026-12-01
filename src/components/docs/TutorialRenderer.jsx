import { Children, cloneElement, isValidElement } from 'react'
import { Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { CheckCircle2 } from 'lucide-react'
import { getExercisesBySlug } from '../../utils/exercises'
import { getTutorialNavigation } from '../../utils/tutorials'
import Callout from './Callout'
import CodeBlock from './CodeBlock'
import PracticeSection from './exercises/PracticeSection'
import RelatedTopics from './RelatedTopics'
import TutorialPagination from './TutorialPagination'

const DIFFICULTY_STYLES = {
  beginner: 'border-line bg-surface text-accent-text',
  intermediate: 'border-line bg-surface text-secondary',
  advanced: 'border-line-strong bg-subtle text-primary',
}

const CALLOUT_PREFIX_REGEX = /^\[!(NOTE|IMPORTANT|WARNING|TIP)\](?:\s+|\n|$)/i

function extractTextFromChildren(node) {
  if (typeof node === 'string') {
    return node
  }
  if (Array.isArray(node)) {
    return node.map(extractTextFromChildren).join('')
  }
  if (isValidElement(node) && node.props?.children) {
    return extractTextFromChildren(node.props.children)
  }
  return ''
}

function stripCalloutPrefix(paragraphElement) {
  const innerChildren = Children.toArray(paragraphElement.props.children)
  const nextChildren = []
  let stripped = false

  for (const child of innerChildren) {
    if (!stripped && typeof child === 'string') {
      const cleaned = child.replace(CALLOUT_PREFIX_REGEX, '')
      stripped = true
      if (cleaned) {
        nextChildren.push(cleaned)
      }
      continue
    }

    if (
      stripped &&
      nextChildren.length === 0 &&
      isValidElement(child) &&
      child.type === 'br'
    ) {
      continue
    }

    nextChildren.push(child)
  }

  if (nextChildren.length === 0) {
    return null
  }

  return cloneElement(paragraphElement, undefined, ...nextChildren)
}

function parseBlockquoteCallout(children) {
  const nodes = Children.toArray(children)
  const firstElementIndex = nodes.findIndex((node) => isValidElement(node))

  if (firstElementIndex === -1) {
    return null
  }

  const firstElement = nodes[firstElementIndex]
  const rawText = extractTextFromChildren(firstElement).trimStart()
  const match = rawText.match(CALLOUT_PREFIX_REGEX)

  if (!match) {
    return null
  }

  const type = match[1].toLowerCase()
  const updatedFirst = stripCalloutPrefix(firstElement)
  const bodyNodes = nodes.flatMap((node, index) => {
    if (index !== firstElementIndex) {
      return [node]
    }
    return updatedFirst ? [updatedFirst] : []
  })

  return { type, bodyNodes }
}

function MarkdownLink({ href = '', children, ...props }) {
  if (href.startsWith('/')) {
    return (
      <Link
        to={href}
        className="text-accent-text underline underline-offset-3 hover:text-accent-hover"
        {...props}
      >
        {children}
      </Link>
    )
  }

  const isAnchor = href.startsWith('#')
  const isExternal = /^https?:\/\//i.test(href)

  return (
    <a
      href={href}
      target={isExternal && !isAnchor ? '_blank' : undefined}
      rel={isExternal && !isAnchor ? 'noreferrer noopener' : undefined}
      className="text-accent-text underline underline-offset-3 hover:text-accent-hover"
      {...props}
    >
      {children}
    </a>
  )
}

function MarkdownPre({ children }) {
  const nodes = Children.toArray(children)
  const codeElement = nodes.find((node) => isValidElement(node))

  if (!codeElement) {
    return <CodeBlock code={extractTextFromChildren(children)} />
  }

  const className = codeElement.props?.className || ''
  const match = /language-([\w-]+)/.exec(className)
  const language = match ? match[1] : ''
  const codeText = extractTextFromChildren(codeElement.props?.children).replace(
    /\n$/,
    '',
  )

  return <CodeBlock code={codeText} language={language} />
}

function MarkdownCode({ className, children, ...props }) {
  return (
    <code
      className={`rounded border border-line bg-code px-1.5 py-0.5 font-mono text-[0.875em] text-primary ${
        className || ''
      }`.trim()}
      {...props}
    >
      {children}
    </code>
  )
}

function MarkdownBlockquote({ children }) {
  const callout = parseBlockquoteCallout(children)

  if (callout) {
    return <Callout type={callout.type}>{callout.bodyNodes}</Callout>
  }

  return (
    <blockquote className="my-5 border-l-2 border-line-strong pl-4 text-muted">
      {children}
    </blockquote>
  )
}

const MARKDOWN_COMPONENTS = {
  h1: ({ children, ...props }) => (
    <h1
      className="mt-8 mb-3 scroll-mt-20 text-2xl font-bold tracking-tight text-primary"
      {...props}
    >
      {children}
    </h1>
  ),
  h2: ({ children, ...props }) => (
    <h2
      className="mt-9 mb-3 scroll-mt-20 border-b border-line pb-2 text-xl font-semibold tracking-tight text-primary"
      {...props}
    >
      {children}
    </h2>
  ),
  h3: ({ children, ...props }) => (
    <h3
      className="mt-7 mb-2 scroll-mt-20 text-lg font-semibold tracking-tight text-primary"
      {...props}
    >
      {children}
    </h3>
  ),
  h4: ({ children, ...props }) => (
    <h4
      className="mt-5 mb-2 scroll-mt-20 text-base font-semibold text-primary"
      {...props}
    >
      {children}
    </h4>
  ),
  p: ({ children, ...props }) => (
    <p className="my-4 leading-7 text-secondary" {...props}>
      {children}
    </p>
  ),
  ul: ({ children, ...props }) => (
    <ul
      className="my-4 list-disc space-y-1.5 pl-6 text-secondary"
      {...props}
    >
      {children}
    </ul>
  ),
  ol: ({ children, ...props }) => (
    <ol
      className="my-4 list-decimal space-y-1.5 pl-6 text-secondary"
      {...props}
    >
      {children}
    </ol>
  ),
  li: ({ children, ...props }) => (
    <li className="leading-7" {...props}>
      {children}
    </li>
  ),
  table: ({ children, ...props }) => (
    <div className="my-5 overflow-x-auto rounded-lg border border-line">
      <table className="w-full border-collapse text-left text-sm" {...props}>
        {children}
      </table>
    </div>
  ),
  thead: ({ children, ...props }) => (
    <thead className="border-b border-line bg-surface" {...props}>
      {children}
    </thead>
  ),
  tr: ({ children, ...props }) => (
    <tr className="border-b border-line last:border-b-0" {...props}>
      {children}
    </tr>
  ),
  th: ({ children, ...props }) => (
    <th className="px-4 py-2.5 font-semibold text-primary" {...props}>
      {children}
    </th>
  ),
  td: ({ children, ...props }) => (
    <td className="px-4 py-2.5 text-secondary" {...props}>
      {children}
    </td>
  ),
  strong: ({ children, ...props }) => (
    <strong className="font-semibold text-primary" {...props}>
      {children}
    </strong>
  ),
  hr: (props) => <hr className="my-8 border-line" {...props} />,
  a: MarkdownLink,
  pre: MarkdownPre,
  code: MarkdownCode,
  blockquote: MarkdownBlockquote,
}

function TutorialRenderer({ tutorial }) {
  const { moduleTitle, previous, next, related, position, total } =
    getTutorialNavigation(tutorial.to, tutorial)
  const exercises = getExercisesBySlug(tutorial.slug)

  const difficultyClass =
    DIFFICULTY_STYLES[tutorial.difficulty] || DIFFICULTY_STYLES.beginner

  return (
    <article className="space-y-8">
      <header className="space-y-3 border-b border-line pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-block rounded bg-accent-subtle px-2.5 py-0.5 text-xs font-medium text-accent-text">
            {tutorial.category}
          </span>
          <span
            className={`inline-block rounded border px-2 py-0.5 text-xs font-medium capitalize ${difficultyClass}`}
          >
            {tutorial.difficulty}
          </span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-primary">
          {tutorial.title}
        </h1>
        <p className="text-base leading-relaxed text-secondary">
          {tutorial.description}
        </p>

        {tutorial.prerequisites.length > 0 && (
          <div
            data-toc-ignore
            className="mt-4 rounded-lg border border-line bg-surface p-4"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Prerequisites
            </p>
            <ul className="mt-2 space-y-1.5">
              {tutorial.prerequisites.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-secondary"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      <div className="max-w-prose">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={MARKDOWN_COMPONENTS}
        >
          {tutorial.content}
        </ReactMarkdown>

        <PracticeSection key={tutorial.slug} exercises={exercises} />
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

export default TutorialRenderer
