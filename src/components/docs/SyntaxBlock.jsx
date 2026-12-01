import { Code } from 'lucide-react'
import { HighlightedLines } from './CodeBlock'

function SyntaxBlock({
  title = 'Syntax',
  signature = '',
  language = 'javascript',
  parameters = [],
  children,
}) {
  return (
    <section className="my-5 overflow-hidden rounded-lg border border-line bg-surface">
      <div className="flex items-center gap-2 border-b border-line bg-subtle/60 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-muted">
        <Code className="h-4 w-4 text-accent" />
        <span>{title}</span>
      </div>

      <div className="p-4">
        {signature && (
          <pre className="overflow-x-auto rounded-md border border-line bg-page p-3 font-mono text-sm leading-relaxed text-primary">
            <HighlightedLines
              code={signature}
              language={language}
              rowClassName="block"
            />
          </pre>
        )}

        {children && (
          <div className="mt-3 text-sm leading-relaxed text-secondary [&>p]:my-0">
            {children}
          </div>
        )}

        {parameters.length > 0 && (
          <dl className="mt-3 divide-y divide-line border-t border-line pt-1">
            {parameters.map((param) => (
              <div
                key={param.name}
                className="grid gap-1 py-2 sm:grid-cols-[10rem_1fr] sm:gap-4"
              >
                <dt className="font-mono text-xs font-medium text-primary">
                  {param.name}
                </dt>
                <dd className="text-sm text-muted">{param.description}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  )
}

export default SyntaxBlock
