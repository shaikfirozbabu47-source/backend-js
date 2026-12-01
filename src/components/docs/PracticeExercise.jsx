import { ClipboardCheck } from 'lucide-react'
import CodeBlock from './CodeBlock'

function PracticeExercise({
  title = 'Practice Exercise',
  difficulty = '',
  tasks = [],
  hint = '',
  solution = '',
  solutionLanguage = 'js',
  children,
}) {
  return (
    <section className="my-5 rounded-lg border border-line bg-surface p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
          <ClipboardCheck className="h-4 w-4 text-accent" />
          <span>{title}</span>
        </div>

        {difficulty && (
          <span className="rounded border border-line bg-page px-2 py-0.5 text-xs font-medium capitalize text-secondary">
            {difficulty}
          </span>
        )}
      </div>

      {children && (
        <div className="mt-2.5 space-y-2 text-sm leading-relaxed text-secondary [&>p]:my-0">
          {children}
        </div>
      )}

      {tasks.length > 0 && (
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-secondary">
          {tasks.map((task) => (
            <li key={task} className="leading-relaxed">
              {task}
            </li>
          ))}
        </ol>
      )}

      {(hint || solution) && (
        <div className="mt-4 space-y-2 border-t border-line pt-3">
          {hint && (
            <details className="rounded-md border border-line bg-page px-3.5 py-2">
              <summary className="cursor-pointer text-xs font-medium text-secondary hover:text-primary">
                Show Hint
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {hint}
              </p>
            </details>
          )}

          {solution && (
            <details className="rounded-md border border-line bg-page px-3.5 py-2">
              <summary className="cursor-pointer text-xs font-medium text-secondary hover:text-primary">
                Show Solution
              </summary>
              <div className="mt-2 [&>div]:my-0">
                <CodeBlock code={solution} language={solutionLanguage} />
              </div>
            </details>
          )}
        </div>
      )}
    </section>
  )
}

export default PracticeExercise
