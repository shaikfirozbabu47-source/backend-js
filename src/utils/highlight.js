import Prism from './prismCore'
import 'prismjs/components/prism-javascript'
import 'prismjs/components/prism-bash'
import 'prismjs/components/prism-sql'
import 'prismjs/components/prism-json'
import 'prismjs/components/prism-http'

const LANGUAGE_MAP = {
  js: { grammarKey: 'javascript', label: 'JavaScript' },
  javascript: { grammarKey: 'javascript', label: 'JavaScript' },
  mjs: { grammarKey: 'javascript', label: 'JavaScript' },
  cjs: { grammarKey: 'javascript', label: 'JavaScript' },
  bash: { grammarKey: 'bash', label: 'Bash' },
  sh: { grammarKey: 'bash', label: 'Bash' },
  shell: { grammarKey: 'bash', label: 'Bash' },
  zsh: { grammarKey: 'bash', label: 'Bash' },
  console: { grammarKey: 'bash', label: 'Bash' },
  sql: { grammarKey: 'sql', label: 'SQL' },
  mysql: { grammarKey: 'sql', label: 'SQL' },
  json: { grammarKey: 'json', label: 'JSON' },
  jsonc: { grammarKey: 'json', label: 'JSON' },
  http: { grammarKey: 'http', label: 'HTTP' },
  text: { grammarKey: null, label: 'Text' },
  plaintext: { grammarKey: null, label: 'Text' },
}

export function getLanguageInfo(language = '') {
  const normalized = String(language || '').trim().toLowerCase()
  if (!normalized) {
    return { grammarKey: null, label: 'Text' }
  }

  return (
    LANGUAGE_MAP[normalized] || {
      grammarKey: Prism.languages[normalized] ? normalized : null,
      label: normalized.toUpperCase(),
    }
  )
}

function flattenTokens(tokens, inheritedClass, segments) {
  for (const token of tokens) {
    if (typeof token === 'string') {
      segments.push({ text: token, className: inheritedClass })
      continue
    }

    const aliases = Array.isArray(token.alias)
      ? token.alias.join(' ')
      : token.alias || ''
    const nextClass = [
      inheritedClass,
      'token',
      token.type,
      aliases,
    ]
      .filter(Boolean)
      .join(' ')

    if (typeof token.content === 'string') {
      segments.push({ text: token.content, className: nextClass })
    } else if (Array.isArray(token.content)) {
      flattenTokens(token.content, nextClass, segments)
    } else if (token.content) {
      flattenTokens([token.content], nextClass, segments)
    }
  }
}

export function tokenizeCodeLines(code = '', language = '') {
  const cleanCode = String(code || '').replace(/\r\n/g, '\n')
  const { grammarKey } = getLanguageInfo(language)
  const grammar = grammarKey ? Prism.languages[grammarKey] : null

  const segments = []
  if (grammar) {
    const tokens = Prism.tokenize(cleanCode, grammar)
    flattenTokens(tokens, '', segments)
  } else {
    segments.push({ text: cleanCode, className: '' })
  }

  const lines = [[]]

  for (const segment of segments) {
    const parts = segment.text.split('\n')
    parts.forEach((part, index) => {
      if (index > 0) {
        lines.push([])
      }
      if (part) {
        lines[lines.length - 1].push({
          text: part,
          className: segment.className,
        })
      }
    })
  }

  return lines
}
