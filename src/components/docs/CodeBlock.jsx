import { useMemo, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { getLanguageInfo, tokenizeCodeLines } from '../../utils/highlight'

export function HighlightedLines({
  code = '',
  language = '',
  showLineNumbers = false,
  rowClassName = 'flex min-h-6 px-4',
}) {
  const lines = useMemo(
    () => tokenizeCodeLines(code, language),
    [code, language],
  )

  return (
    <code className="block w-max min-w-full">
      {lines.map((lineTokens, lineIndex) => (
        <span key={lineIndex} className={rowClassName}>
          {showLineNumbers && (
            <span
              aria-hidden="true"
              className="mr-4 inline-block w-6 shrink-0 select-none text-right text-xs leading-6 text-muted/60"
            >
              {lineIndex + 1}
            </span>
          )}
          <span className="whitespace-pre">
            {lineTokens.map((token, tokenIndex) =>
              token.className ? (
                <span key={tokenIndex} className={token.className}>
                  {token.text}
                </span>
              ) : (
                token.text
              ),
            )}
          </span>
        </span>
      ))}
    </code>
  )
}

function CodeBlock({
  code = '',
  language = '',
  filename = '',
  showLineNumbers,
}) {
  const [copied, setCopied] = useState(false)

  const { grammarKey, label } = useMemo(
    () => getLanguageInfo(language),
    [language],
  )
  const lineCount = useMemo(
    () => String(code || '').replace(/\r\n/g, '\n').split('\n').length,
    [code],
  )

  const displayLineNumbers =
    showLineNumbers !== undefined
      ? showLineNumbers
      : lineCount > 1 && Boolean(grammarKey)

  const handleCopy = async () => {
    const text = String(code || '')

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
      } else {
        const textarea = document.createElement('textarea')
        textarea.value = text
        textarea.setAttribute('readonly', '')
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
      }

      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="my-5 min-w-0 overflow-hidden rounded-lg border border-line bg-surface">
      <div className="flex items-center justify-between gap-2 border-b border-line bg-subtle/60 px-3.5 py-2">
        <div className="flex min-w-0 items-center gap-2">
          {filename && (
            <span className="truncate font-mono text-xs font-medium text-primary">
              {filename}
            </span>
          )}
          <span className="rounded border border-line bg-page px-1.5 py-0.5 font-mono text-[11px] font-medium text-muted">
            {label}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? 'Copied code' : 'Copy code'}
          className="inline-flex shrink-0 items-center gap-1.5 rounded px-2 py-1 text-xs font-medium text-muted transition-colors hover:bg-subtle hover:text-primary"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-accent" />
              <span className="text-accent-text">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <pre className="overflow-x-auto py-3.5 font-mono text-[13px] leading-6 text-primary">
        <HighlightedLines
          code={code}
          language={language}
          showLineNumbers={displayLineNumbers}
        />
      </pre>
    </div>
  )
}

export default CodeBlock
