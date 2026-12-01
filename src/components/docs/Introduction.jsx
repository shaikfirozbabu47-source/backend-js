import { BookOpen, Check } from 'lucide-react'

function Introduction({
  title = 'Introduction',
  objectives = [],
  children,
}) {
  return (
    <section className="my-5 rounded-lg border border-line bg-surface p-4 sm:p-5">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
        <BookOpen className="h-4 w-4 text-accent" />
        <span>{title}</span>
      </div>

      {children && (
        <div className="mt-2.5 space-y-2 text-sm leading-relaxed text-secondary [&>p]:my-0">
          {children}
        </div>
      )}

      {objectives.length > 0 && (
        <div className="mt-4 border-t border-line pt-3">
          <p className="text-xs font-medium text-muted">What you will cover</p>
          <ul className="mt-2 space-y-1.5">
            {objectives.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-sm text-secondary"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

export default Introduction
