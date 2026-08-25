import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export default function PageHero({
  eyebrow,
  title,
  lead,
  aside,
  breadcrumb,
}: {
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  aside?: ReactNode
  breadcrumb?: { label: string; to: string }
}) {
  return (
    <section className="bg-paper">
      <div className="shell pb-14 pt-12 md:pb-20 md:pt-16">
        {breadcrumb && (
          <Link
            to={breadcrumb.to}
            className="group mb-8 inline-flex items-center gap-2 text-[0.8125rem] text-slate transition-colors duration-200 hover:text-accent"
          >
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-x-1">
              ←
            </span>
            {breadcrumb.label}
          </Link>
        )}
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-8">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-5 max-w-3xl font-serif text-[2.125rem] leading-[1.14] md:text-[3.25rem]">
              {title}
            </h1>
            {lead && (
              <div className="prose-body mt-7 max-w-2xl text-[1.125rem] leading-relaxed text-ink-80">
                {typeof lead === 'string' ? <p>{lead}</p> : lead}
              </div>
            )}
          </div>
          {aside && <div className="md:col-span-4 md:pt-14">{aside}</div>}
        </div>
      </div>
    </section>
  )
}
