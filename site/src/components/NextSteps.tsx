import { Link } from 'react-router-dom'
import Reveal from './Reveal'

export type NextStep = {
  kind: string
  title: string
  description: string
  to: string
}

/** "Що далі?" — never more than three routes, per the cognitive-load rules. */
export default function NextSteps({
  steps,
  title = 'Що далі?',
}: {
  steps: NextStep[]
  title?: string
}) {
  return (
    <section className="bg-paper-2">
      <div className="shell py-16 md:py-20">
        <h2 className="font-serif text-[1.5rem] md:text-[1.75rem]">{title}</h2>
        <ul className="mt-8 grid gap-px border border-ink/12 bg-ink/12 lg:grid-cols-3">
          {steps.slice(0, 3).map((step, i) => (
            <Reveal as="li" key={step.to + step.title} delay={i * 70} className="bg-paper-2">
              <Link
                to={step.to}
                className="group flex h-full flex-col justify-between gap-8 bg-paper-2 p-7 transition-colors duration-200 hover:bg-paper"
              >
                <div>
                  <p className="text-[0.7rem] uppercase tracking-[0.14em] text-accent">
                    {step.kind}
                  </p>
                  <h3 className="mt-4 text-[1.125rem] leading-snug text-ink">{step.title}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-80">
                    {step.description}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="text-slate transition-all duration-200 group-hover:translate-x-1 group-hover:text-accent"
                >
                  →
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
