import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'quiet' | 'on-dark'

const STYLES: Record<Variant, string> = {
  primary:
    'inline-flex items-center gap-2.5 border border-ink bg-ink px-6 py-3.5 text-paper transition-colors duration-200 hover:border-accent hover:bg-accent',
  secondary:
    'inline-flex items-center gap-2.5 border border-ink/25 px-6 py-3.5 text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper',
  'on-dark':
    'inline-flex items-center gap-2.5 border border-accent bg-accent px-6 py-3.5 text-paper transition-colors duration-200 hover:border-paper hover:bg-paper hover:text-ink',
  quiet:
    'group inline-flex items-center gap-2 text-[0.9375rem] text-ink transition-colors duration-200 hover:text-accent',
}

export default function CTA({
  to,
  children,
  variant = 'primary',
  className = '',
}: {
  to: string
  children: ReactNode
  variant?: Variant
  className?: string
}) {
  return (
    <Link to={to} className={`${STYLES[variant]} ${className}`}>
      <span>{children}</span>
      <span
        aria-hidden="true"
        className={variant === 'quiet' ? 'transition-transform duration-200 group-hover:translate-x-1' : ''}
      >
        →
      </span>
    </Link>
  )
}

/** One primary action, optional single secondary — used to close a page. */
export function ClosingCTA({
  eyebrow = 'Наступний крок',
  title,
  lead,
  primary,
  secondary,
}: {
  eyebrow?: string
  title: ReactNode
  lead?: string
  primary: { to: string; label: string }
  secondary?: { to: string; label: string }
}) {
  return (
    <section className="bg-ink text-paper">
      <div className="shell py-20 md:py-24">
        <div className="max-w-2xl">
          <p className="eyebrow text-copper">{eyebrow}</p>
          <h2 className="mt-5 font-serif text-[1.875rem] leading-[1.22] text-paper md:text-[2.5rem]">
            {title}
          </h2>
          {lead && <p className="mt-5 text-[1.0625rem] leading-relaxed text-stone">{lead}</p>}
          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <CTA to={primary.to} variant="on-dark">
              {primary.label}
            </CTA>
            {secondary && (
              <Link
                to={secondary.to}
                className="group inline-flex items-center gap-2 text-[0.9375rem] text-stone transition-colors duration-200 hover:text-paper sm:ml-2"
              >
                {secondary.label}
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
