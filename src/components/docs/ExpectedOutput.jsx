import { Terminal } from 'lucide-react'

function ExpectedOutput({
  title = 'Expected Output',
  label = 'stdout',
  output = '',
  children,
}) {
  return (
    <section className="my-5 overflow-hidden rounded-lg border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-subtle/60 px-4 py-2">
        <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
          <Terminal className="h-3.5 w-3.5 text-accent" />
          <span>{title}</span>
        </span>
        {label && (
          <span className="font-mono text-xs text-muted">{label}</span>
        )}
      </div>

      <pre className="overflow-x-auto p-4 font-mono text-sm leading-relaxed text-primary">
        <code>{output || children}</code>
      </pre>
    </section>
  )
}

export default ExpectedOutput
