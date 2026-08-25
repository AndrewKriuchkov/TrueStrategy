import { Link } from 'react-router-dom'

export type DecisionBranch = {
  condition: string
  outcome: string
  note: string
  link?: { label: string; to: string }
  accent?: boolean
}

/** Розвилка рішення: одне питання — два наслідки. */
export default function DecisionDiagram({
  question,
  branches,
}: {
  question: string
  branches: DecisionBranch[]
}) {
  return (
    <div>
      <div className="border border-ink/15 bg-paper px-6 py-5">
        <p className="text-[0.7rem] uppercase tracking-[0.14em] text-accent">Питання рішення</p>
        <p className="mt-3 font-serif text-[1.25rem] leading-snug text-ink">{question}</p>
      </div>

      <div className="flex justify-center py-1" aria-hidden="true">
        <span className="block h-8 w-px bg-teal/50" />
      </div>

      <div className="grid gap-px border border-ink/12 bg-ink/12 md:grid-cols-2">
        {branches.map((b) => (
          <div key={b.condition} className="bg-paper p-6">
            <p
              className={`text-[0.8125rem] ${b.accent ? 'text-accent' : 'text-teal'}`}
            >
              {b.condition}
            </p>
            <h3 className="mt-3 text-[1.0625rem] leading-snug text-ink">{b.outcome}</h3>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-80">{b.note}</p>
            {b.link && (
              <Link
                to={b.link.to}
                className="group mt-4 inline-flex items-center gap-2 text-[0.9375rem] text-ink transition-colors duration-200 hover:text-accent"
              >
                {b.link.label}
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
