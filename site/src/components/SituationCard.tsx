import { Link } from 'react-router-dom'
import type { Situation } from '../data/situations'
import Reveal from './Reveal'

export default function SituationCard({ situation }: { situation: Situation }) {
  return (
    <Reveal as="article" className="border-t border-ink/12 py-10 first:border-t-0 first:pt-0 md:py-12">
      <div id={situation.id} className="scroll-mt-28 grid gap-8 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <div className="flex items-baseline gap-4">
            <span className="text-[0.75rem] tabular-nums text-accent">{situation.index}</span>
            <h2 className="font-serif text-[1.5rem] leading-[1.24] md:text-[1.75rem]">
              {situation.title}
            </h2>
          </div>
          <ul className="mt-6 space-y-2.5">
            {situation.symptoms.map((s) => (
              <li key={s} className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink-80">
                <span aria-hidden="true" className="mt-2.5 block h-px w-3.5 shrink-0 bg-slate" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-7">
          <p className="text-[0.7rem] uppercase tracking-[0.14em] text-slate">Як це читається</p>
          <p className="mt-3 max-w-xl text-[1rem] leading-relaxed text-ink">{situation.reading}</p>

          <div className="mt-7 grid gap-px border border-ink/12 bg-ink/12 sm:grid-cols-2">
            {[
              { ...situation.primary, kind: 'Основний крок', accent: true },
              { ...situation.secondary, kind: 'Альтернатива', accent: false },
            ].map((route) => (
              <Link
                key={route.to + route.label}
                to={route.to}
                className="group flex flex-col justify-between gap-5 bg-paper p-5 transition-colors duration-200 hover:bg-paper-2"
              >
                <div>
                  <p
                    className={`text-[0.6875rem] uppercase tracking-[0.12em] ${
                      route.accent ? 'text-accent' : 'text-slate'
                    }`}
                  >
                    {route.kind}
                  </p>
                  <p className="mt-3 text-[1rem] leading-snug text-ink">{route.label}</p>
                  <p className="mt-2 text-[0.875rem] leading-relaxed text-slate">{route.note}</p>
                </div>
                <span
                  aria-hidden="true"
                  className="text-slate transition-all duration-200 group-hover:translate-x-1 group-hover:text-accent"
                >
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  )
}
