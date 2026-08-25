import type { ReactNode } from 'react'

type Tone = 'paper' | 'paper-2' | 'ink' | 'teal'

const TONES: Record<Tone, string> = {
  paper: 'bg-paper text-ink',
  'paper-2': 'bg-paper-2 text-ink',
  ink: 'bg-ink text-paper',
  teal: 'bg-teal text-paper',
}

export default function Section({
  children,
  tone = 'paper',
  divider = false,
  size = 'md',
  id,
  className = '',
}: {
  children: ReactNode
  tone?: Tone
  divider?: boolean
  size?: 'sm' | 'md' | 'lg'
  id?: string
  className?: string
}) {
  const pad = size === 'sm' ? 'py-14 md:py-16' : size === 'lg' ? 'py-20 md:py-28' : 'py-16 md:py-24'
  return (
    <section id={id} className={`${TONES[tone]} ${className}`}>
      <div className={`shell ${pad} ${divider ? 'border-t border-ink/12' : ''}`}>{children}</div>
    </section>
  )
}
