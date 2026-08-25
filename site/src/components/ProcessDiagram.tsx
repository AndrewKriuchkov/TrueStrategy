import { Link } from 'react-router-dom'

export type ProcessStep = {
  n: number
  title: string
  note?: string
  branch?: { label: string; to: string }
}

export type ProcessStage = {
  title: string
  caption: string
  steps: ProcessStep[]
  footnote?: string
}

/**
 * Карта процесу стратегічного проєкту: дві великі стадії на одній осі.
 * Реалізація не є додатком — це друга стадія тієї самої роботи.
 */
export default function ProcessDiagram({ stages }: { stages: ProcessStage[] }) {
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
      {stages.map((stage, si) => (
        <div key={stage.title} className="relative">
          <div className="flex items-baseline gap-4 border-b border-ink/12 pb-4">
            <span className="text-[0.7rem] uppercase tracking-[0.14em] text-accent">
              Стадія {si + 1}
            </span>
            <h3 className="font-serif text-[1.375rem] leading-snug">{stage.title}</h3>
          </div>
          <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-ink-80">
            {stage.caption}
          </p>

          <ol className="relative mt-8">
            <span
              aria-hidden="true"
              className="absolute bottom-6 left-[0.6875rem] top-2 w-px bg-ink/12"
            />
            {stage.steps.map((step) => (
              <li key={step.n} className="relative flex gap-5 pb-7 last:pb-0">
                <span
                  className={`relative z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border text-[0.6875rem] ${
                    step.branch
                      ? 'border-copper bg-copper text-paper'
                      : 'border-ink/20 bg-paper text-slate'
                  }`}
                >
                  {step.n}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[1rem] leading-snug text-ink">{step.title}</p>
                  {step.note && (
                    <p className="mt-1.5 text-[0.875rem] leading-relaxed text-slate">{step.note}</p>
                  )}
                  {step.branch && (
                    <Link
                      to={step.branch.to}
                      className="group mt-3 inline-flex items-center gap-2 border border-copper/40 px-3 py-1.5 text-[0.8125rem] text-accent transition-colors duration-200 hover:bg-accent hover:text-paper"
                    >
                      {step.branch.label}
                      <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
                        →
                      </span>
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ol>

          {stage.footnote && (
            <p className="mt-6 flex gap-3 border-t border-ink/12 pt-6 text-[0.9375rem] leading-relaxed text-slate">
              <span aria-hidden="true" className="mt-3 block h-px w-6 shrink-0 bg-copper" />
              {stage.footnote}
            </p>
          )}
        </div>
      ))}
    </div>
  )
}
