import type { ReactNode } from 'react'

export default function SectionHeader({
  eyebrow,
  title,
  lead,
  tone = 'ink',
  align = 'left',
  className = '',
}: {
  eyebrow?: string
  title: ReactNode
  lead?: ReactNode
  tone?: 'ink' | 'paper'
  align?: 'left' | 'center'
  className?: string
}) {
  const dark = tone === 'paper'
  return (
    <div
      className={`${align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'} ${className}`}
    >
      {eyebrow && (
        <p className={`eyebrow ${dark ? 'text-copper' : ''}`}>{eyebrow}</p>
      )}
      <h2
        className={`mt-4 font-serif text-[1.75rem] leading-[1.2] md:text-[2.25rem] ${
          dark ? 'text-paper' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {lead && (
        <div
          className={`prose-body mt-5 max-w-2xl text-[1.0625rem] leading-relaxed ${
            dark ? 'text-stone' : 'text-ink-80'
          } ${align === 'center' ? 'mx-auto' : ''}`}
        >
          {typeof lead === 'string' ? <p>{lead}</p> : lead}
        </div>
      )}
    </div>
  )
}
