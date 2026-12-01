import { AlertCircle, AlertTriangle, Info, Lightbulb } from 'lucide-react'

const CALLOUT_VARIANTS = {
  note: {
    label: 'Note',
    icon: Info,
    containerClass: 'border-line border-l-accent bg-surface',
    titleClass: 'text-accent-text',
  },
  important: {
    label: 'Important Note',
    icon: AlertCircle,
    containerClass:
      'border-sky-500/30 border-l-sky-500 bg-sky-500/5',
    titleClass: 'text-sky-700 dark:text-sky-400',
  },
  warning: {
    label: 'Warning',
    icon: AlertTriangle,
    containerClass:
      'border-amber-500/30 border-l-amber-500 bg-amber-500/5',
    titleClass: 'text-amber-700 dark:text-amber-400',
  },
  tip: {
    label: 'Tip',
    icon: Lightbulb,
    containerClass: 'border-emerald-500/30 border-l-emerald-500 bg-emerald-500/5',
    titleClass: 'text-accent-text',
  },
}

function Callout({ type = 'note', title, children }) {
  const variant = CALLOUT_VARIANTS[type] || CALLOUT_VARIANTS.note
  const Icon = variant.icon

  return (
    <aside
      role="note"
      className={`my-5 rounded-lg border border-l-4 px-4 py-3.5 ${variant.containerClass}`}
    >
      <div
        className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider ${variant.titleClass}`}
      >
        <Icon className="h-4 w-4 shrink-0" />
        <span>{title || variant.label}</span>
      </div>
      <div className="mt-2 space-y-2 text-sm leading-relaxed text-secondary [&>p]:my-0">
        {children}
      </div>
    </aside>
  )
}

export function Note({ title, children }) {
  return (
    <Callout type="note" title={title}>
      {children}
    </Callout>
  )
}

export function ImportantNote({ title, children }) {
  return (
    <Callout type="important" title={title}>
      {children}
    </Callout>
  )
}

export function Warning({ title, children }) {
  return (
    <Callout type="warning" title={title}>
      {children}
    </Callout>
  )
}

export function Tip({ title, children }) {
  return (
    <Callout type="tip" title={title}>
      {children}
    </Callout>
  )
}

export default Callout
