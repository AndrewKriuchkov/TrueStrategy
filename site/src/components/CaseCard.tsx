import { Link } from 'react-router-dom'
import type { CaseItem } from '../data/cases'
import Placeholder from './Placeholder'
import Reveal from './Reveal'

const ROWS: { key: keyof CaseItem; label: string }[] = [
  { key: 'context', label: 'Контекст' },
  { key: 'barrier', label: 'Стратегічний бар’єр' },
  { key: 'work', label: 'Робота' },
  { key: 'decision', label: 'Рішення' },
  { key: 'change', label: 'Управлінська зміна' },
]

export default function CaseCard({ item, index }: { item: CaseItem; index: number }) {
  return (
    <Reveal as="article" delay={index * 60} className="border border-ink/12 bg-paper">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/12 bg-paper-2 px-6 py-4">
        <p className="text-[0.6875rem] uppercase tracking-[0.12em] text-accent">{item.category}</p>
        <Placeholder>Узагальнений приклад</Placeholder>
      </div>
      <div className="px-6 py-7">
        <h3 className="font-serif text-[1.25rem] leading-snug">{item.profile}</h3>
        <dl className="mt-6 space-y-4">
          {ROWS.map((row) => (
            <div key={row.key} className="grid gap-1.5 sm:grid-cols-12 sm:gap-4">
              <dt className="text-[0.75rem] uppercase tracking-[0.1em] text-slate sm:col-span-4">
                {row.label}
              </dt>
              <dd className="text-[0.9375rem] leading-relaxed text-ink-80 sm:col-span-8">
                {item[row.key] as string}
              </dd>
            </div>
          ))}
        </dl>
        <Link
          to={item.relatedTo}
          className="group mt-7 inline-flex items-center gap-2 text-[0.9375rem] text-ink transition-colors duration-200 hover:text-accent"
        >
          {item.relatedLabel}
          <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
            →
          </span>
        </Link>
      </div>
    </Reveal>
  )
}
