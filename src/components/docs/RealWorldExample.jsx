import { Globe } from 'lucide-react'
import CodeBlock from './CodeBlock'

function RealWorldExample({
  title = 'Real-World Example',
  scenario = '',
  code = '',
  language = 'js',
  filename = '',
  children,
}) {
  return (
    <section className="my-5 rounded-lg border border-line bg-surface p-4 sm:p-5">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
        <Globe className="h-4 w-4 text-accent" />
        <span>{title}</span>
      </div>

      {scenario && (
        <h4 className="mt-2 text-sm font-semibold text-primary">{scenario}</h4>
      )}

      {children && (
        <div className="mt-2 space-y-2 text-sm leading-relaxed text-secondary [&>p]:my-0">
          {children}
        </div>
      )}

      {code && (
        <div className="mt-3 [&>div]:my-0">
          <CodeBlock code={code} language={language} filename={filename} />
        </div>
      )}
    </section>
  )
}

export default RealWorldExample
