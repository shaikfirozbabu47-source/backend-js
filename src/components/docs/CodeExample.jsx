import { FileCode2 } from 'lucide-react'
import CodeBlock from './CodeBlock'
import ExpectedOutput from './ExpectedOutput'

function CodeExample({
  title = 'Code Example',
  description = '',
  filename = '',
  language = 'js',
  code = '',
  output = '',
  outputLabel = 'stdout',
}) {
  return (
    <section className="my-5 space-y-3 rounded-lg border border-line bg-surface p-4">
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
          <FileCode2 className="h-4 w-4 text-accent" />
          <span>{title}</span>
        </div>
        {description && (
          <p className="text-sm leading-relaxed text-secondary">
            {description}
          </p>
        )}
      </div>

      <div className="[&>div]:my-0">
        <CodeBlock code={code} language={language} filename={filename} />
      </div>

      {output && (
        <div className="[&>section]:my-0">
          <ExpectedOutput output={output} label={outputLabel} />
        </div>
      )}
    </section>
  )
}

export default CodeExample
