import { AlertOctagon, CheckCircle2, XCircle } from 'lucide-react'
import { HighlightedLines } from './CodeBlock'

function MiniCodeSnippet({ code, language = 'javascript', borderClass }) {
  return (
    <pre
      className={`overflow-x-auto rounded border bg-page p-2.5 font-mono text-xs leading-5 text-primary ${borderClass}`}
    >
      <HighlightedLines
        code={code}
        language={language}
        rowClassName="block"
      />
    </pre>
  )
}

function CommonMistakes({
  title = 'Common Mistakes',
  items = [],
  children,
}) {
  return (
    <section className="my-5 rounded-lg border border-line bg-surface p-4 sm:p-5">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
        <AlertOctagon className="h-4 w-4 text-amber-600 dark:text-amber-400" />
        <span>{title}</span>
      </div>

      {children && (
        <div className="mt-2 space-y-2 text-sm leading-relaxed text-secondary [&>p]:my-0">
          {children}
        </div>
      )}

      {items.length > 0 && (
        <ul className="mt-3 divide-y divide-line">
          {items.map((item) => (
            <li
              key={item.mistake}
              className="space-y-2 py-3 first:pt-1 last:pb-0"
            >
              <div className="flex items-start gap-2 text-sm text-primary">
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                <span>{item.mistake}</span>
              </div>

              {item.fix && (
                <div className="flex items-start gap-2 text-sm text-secondary">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{item.fix}</span>
                </div>
              )}

              {(item.incorrectCode || item.correctCode) && (
                <div className="grid gap-2 pt-1 sm:grid-cols-2">
                  {item.incorrectCode && (
                    <MiniCodeSnippet
                      code={item.incorrectCode}
                      language={item.language}
                      borderClass="border-rose-500/25"
                    />
                  )}
                  {item.correctCode && (
                    <MiniCodeSnippet
                      code={item.correctCode}
                      language={item.language}
                      borderClass="border-emerald-500/25"
                    />
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default CommonMistakes
