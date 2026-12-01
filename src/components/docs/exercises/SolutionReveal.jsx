import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import CodeBlock from '../CodeBlock'

function AnswerBody({ text, language }) {
  if (!text) {
    return null
  }

  if (language) {
    return (
      <div className="[&>div]:my-0">
        <CodeBlock code={text} language={language} />
      </div>
    )
  }

  if (text.includes('\n')) {
    return (
      <pre className="overflow-x-auto rounded-md border border-line bg-code px-3 py-2 font-mono text-[13px] leading-6 whitespace-pre-wrap text-primary">
        {text}
      </pre>
    )
  }

  return <p className="text-sm leading-relaxed text-primary">{text}</p>
}

function SolutionReveal({
  answer,
  answerLanguage = '',
  answerLabel = 'Answer',
  fix = '',
  fixLanguage = '',
  explanation,
  onToggle,
}) {
  const [open, setOpen] = useState(false)

  const toggle = () => {
    setOpen((current) => {
      const next = !current
      onToggle?.(next)
      return next
    })
  }

  return (
    <div className="mt-4 border-t border-line pt-3">
      <button
        type="button"
        aria-expanded={open}
        onClick={toggle}
        className="inline-flex items-center gap-1.5 rounded-md border border-line bg-page px-3 py-1.5 text-xs font-medium text-secondary transition-colors hover:border-line-strong hover:text-primary"
      >
        {open ? (
          <EyeOff className="h-3.5 w-3.5" />
        ) : (
          <Eye className="h-3.5 w-3.5" />
        )}
        {open ? 'Hide solution' : 'Reveal solution'}
      </button>

      {open && (
        <div className="mt-3 space-y-3 rounded-md border border-line bg-page px-3.5 py-3">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              {answerLabel}
            </p>
            <AnswerBody text={answer} language={answerLanguage} />
          </div>

          {fix && (
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Fixed code
              </p>
              <AnswerBody text={fix} language={fixLanguage || 'javascript'} />
            </div>
          )}

          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Explanation
            </p>
            <p className="text-sm leading-relaxed text-secondary">{explanation}</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default SolutionReveal
