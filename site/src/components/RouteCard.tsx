import { Link } from 'react-router-dom'
import Reveal from './Reveal'

export type RouteEntry = {
  index: string
  statement: string
  title: string
  description: string
  to: string
}

/** Три входи на головній — головна навігаційна взаємодія прототипу. */
export default function RouteCards({ routes }: { routes: RouteEntry[] }) {
  return (
    <ul className="grid gap-px border-y border-ink/12 bg-ink/12 md:grid-cols-3 md:border md:border-ink/12">
      {routes.map((r, i) => (
        <Reveal as="li" key={r.to} delay={i * 90} className="bg-paper">
          <Link
            to={r.to}
            className="group flex h-full flex-col justify-between gap-10 bg-paper p-7 transition-colors duration-300 hover:bg-paper-2 md:p-9"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="text-[0.6875rem] tabular-nums text-accent">{r.index}</span>
                <span className="block h-px w-6 bg-copper/50" aria-hidden="true" />
              </div>
              <p className="mt-6 font-serif text-[1.375rem] leading-[1.28] text-ink md:text-[1.5rem]">
                «{r.statement}»
              </p>
              <p className="mt-5 text-[0.9375rem] leading-relaxed text-ink-80">{r.description}</p>
            </div>
            <span className="flex items-center gap-2.5 text-[0.9375rem] text-ink transition-colors duration-200 group-hover:text-accent">
              {r.title}
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </span>
          </Link>
        </Reveal>
      ))}
    </ul>
  )
}
