import type { ReactNode } from 'react'

/**
 * Explicit marker for content that has no source in the project files.
 * Nothing behind this label should be read as a real client, figure or quote.
 */
export default function Placeholder({
  children,
  tone = 'ink',
}: {
  children: ReactNode
  tone?: 'ink' | 'paper'
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2 py-0.5 text-[0.6875rem] uppercase tracking-[0.12em] ${
        tone === 'paper' ? 'border-paper/30 text-stone' : 'border-ink/20 text-slate'
      }`}
    >
      <span aria-hidden="true" className="inline-block h-1 w-1 bg-copper" />
      {children}
    </span>
  )
}
