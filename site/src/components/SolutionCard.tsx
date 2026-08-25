import { Link } from 'react-router-dom'
import type { Solution } from '../data/solutions'
import Reveal from './Reveal'

/** Основне рішення подається інакше, ніж інші — ієрархія, а не п’ять однакових карток. */
export function PrimarySolutionCard({ solution }: { solution: Solution }) {
  return (
    <Reveal>
      <Link
        to={solution.to}
        className="group block border border-ink bg-ink p-8 text-paper transition-colors duration-300 hover:border-copper md:p-10"
      >
        <div className="grid gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <p className="eyebrow text-copper">{solution.roleLabel}</p>
            <h3 className="mt-5 font-serif text-[1.75rem] leading-[1.2] text-paper md:text-[2.125rem]">
              {solution.title}
            </h3>
            <p className="mt-5 max-w-xl text-[1rem] leading-relaxed text-stone">
              {solution.summary}
            </p>
            <span className="mt-8 inline-flex items-center gap-2.5 border-b border-copper pb-1 text-[0.9375rem] text-paper transition-colors duration-200 group-hover:text-copper">
              Детальніше про стратегічний проєкт
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </span>
          </div>
          <dl className="space-y-5 border-t border-paper/15 pt-6 md:col-span-5 md:border-l md:border-t-0 md:pl-10 md:pt-0">
            <div>
              <dt className="text-[0.6875rem] uppercase tracking-[0.12em] text-copper">
                Управлінський результат
              </dt>
              <dd className="mt-2 text-[0.9375rem] leading-relaxed text-stone">{solution.result}</dd>
            </div>
            <div>
              <dt className="text-[0.6875rem] uppercase tracking-[0.12em] text-copper">
                Орієнтовний горизонт
              </dt>
              <dd className="mt-2 text-[0.9375rem] text-stone">{solution.horizon}</dd>
            </div>
          </dl>
        </div>
      </Link>
    </Reveal>
  )
}

export function SolutionRow({ solution, index }: { solution: Solution; index: number }) {
  return (
    <Reveal as="li" delay={index * 60}>
      <Link
        to={solution.to}
        className="group grid gap-4 border-b border-ink/12 py-7 transition-colors duration-200 hover:bg-paper-2 md:grid-cols-12 md:gap-8 md:px-4"
      >
        <div className="md:col-span-5">
          <p className="text-[0.6875rem] uppercase tracking-[0.12em] text-slate">
            {solution.roleLabel}
          </p>
          <h3 className="mt-2.5 text-[1.1875rem] leading-snug text-ink transition-colors duration-200 group-hover:text-accent">
            {solution.title}
          </h3>
        </div>
        <p className="text-[0.9375rem] leading-relaxed text-ink-80 md:col-span-6">
          {solution.summary}
        </p>
        <span
          aria-hidden="true"
          className="text-slate transition-all duration-200 group-hover:translate-x-1 group-hover:text-accent md:col-span-1 md:text-right"
        >
          →
        </span>
      </Link>
    </Reveal>
  )
}
