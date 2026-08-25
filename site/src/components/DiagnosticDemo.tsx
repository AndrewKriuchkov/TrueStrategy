import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ANSWER_OPTIONS, DIAG_TOOLS, type DiagTool } from '../data/diagnostics'
import Placeholder from './Placeholder'

type Answers = Record<string, number>

function band(score: number, max: number) {
  const ratio = score / max
  if (ratio >= 0.75)
    return {
      title: 'Конструкція виглядає цілісною',
      body: 'За відповідями ключові елементи присутні. Це не означає, що стратегія сильна — коротка перевірка не бачить якості змісту, лише наявність опор.',
    }
  if (ratio >= 0.4)
    return {
      title: 'Є розриви, які варто назвати',
      body: 'Частина опор присутня, частина тримається на припущеннях. Такі розриви зазвичай стають помітними на першій же серйозній зміні середовища.',
    }
  return {
    title: 'Конструкція під питанням',
    body: 'За відповідями бракує кількох базових елементів. У цій ситуації робота зазвичай починається не з сесії, а з відновлення логіки.',
  }
}

export default function DiagnosticDemo({ initialTool }: { initialTool?: string }) {
  const [toolId, setToolId] = useState<string | null>(initialTool ?? null)
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})

  const tool: DiagTool | null = toolId ? (DIAG_TOOLS.find((t) => t.id === toolId) ?? null) : null

  const reset = () => {
    setStep(0)
    setAnswers({})
  }

  const select = (tid: string) => {
    setToolId(tid)
    reset()
  }

  if (!tool) {
    return (
      <div>
        <ul className="grid gap-px border border-ink/12 bg-ink/12 md:grid-cols-3">
          {DIAG_TOOLS.map((t) => (
            <li key={t.id} className="bg-paper">
              <button
                type="button"
                onClick={() => select(t.id)}
                className="group flex h-full w-full flex-col justify-between gap-8 p-7 text-left transition-colors duration-200 hover:bg-paper-2"
              >
                <div>
                  <h3 className="font-serif text-[1.25rem] leading-snug text-ink">{t.title}</h3>
                  <p className="mt-2 text-[0.8125rem] text-accent">{t.subtitle}</p>
                  <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-80">{t.purpose}</p>
                </div>
                <span className="flex items-center justify-between gap-3 text-[0.8125rem] text-slate">
                  {t.duration}
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  const total = tool.questions.length
  const finished = step >= total

  if (!finished) {
    const q = tool.questions[step]
    return (
      <div className="border border-ink/15 bg-paper">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/12 px-6 py-4">
          <div className="flex items-center gap-4">
            <h3 className="text-[0.9375rem] text-ink">{tool.title}</h3>
            <span className="text-[0.8125rem] tabular-nums text-slate">
              {step + 1} / {total}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setToolId(null)}
            className="text-[0.8125rem] text-slate transition-colors duration-200 hover:text-accent"
          >
            Обрати інший інструмент
          </button>
        </div>

        <div className="h-px w-full bg-ink/10">
          <div
            className="h-px bg-copper transition-all duration-300"
            style={{ width: `${(step / total) * 100}%` }}
          />
        </div>

        <div className="px-6 py-8 md:px-9 md:py-10">
          <p className="text-[0.6875rem] uppercase tracking-[0.12em] text-slate">{q.dimension}</p>
          <p className="mt-4 max-w-2xl font-serif text-[1.375rem] leading-snug text-ink md:text-[1.5rem]">
            {q.text}
          </p>

          <div className="mt-8 grid gap-px border border-ink/12 bg-ink/12 sm:grid-cols-3">
            {ANSWER_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  setAnswers((a) => ({ ...a, [q.id]: opt.value }))
                  setStep((s) => s + 1)
                }}
                className="bg-paper px-5 py-4 text-left text-[0.9375rem] text-ink transition-colors duration-200 hover:bg-ink hover:text-paper"
              >
                {opt.label}
              </button>
            ))}
          </div>

          {step > 0 && (
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              className="mt-6 text-[0.875rem] text-slate transition-colors duration-200 hover:text-accent"
            >
              ← Попереднє питання
            </button>
          )}
        </div>
      </div>
    )
  }

  const max = total * 2
  const score = tool.questions.reduce((sum, q) => sum + (answers[q.id] ?? 0), 0)
  const result = band(score, max)
  const weakest = [...tool.questions].sort(
    (a, b) => (answers[a.id] ?? 0) - (answers[b.id] ?? 0),
  )[0]
  const route = tool.routes[weakest.dimension] ?? tool.fallback

  return (
    <div className="border border-ink/15 bg-paper">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/12 px-6 py-4">
        <h3 className="text-[0.9375rem] text-ink">{tool.title}</h3>
        <Placeholder>Демонстраційний результат</Placeholder>
      </div>

      <div className="px-6 py-8 md:px-9 md:py-10">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow">Попередній зріз</p>
            <h4 className="mt-4 font-serif text-[1.5rem] leading-snug text-ink md:text-[1.75rem]">
              {result.title}
            </h4>
            <p className="mt-4 max-w-xl text-[1rem] leading-relaxed text-ink-80">{result.body}</p>

            <div className="mt-8">
              <p className="text-[0.6875rem] uppercase tracking-[0.12em] text-slate">
                Найслабша опора за відповідями
              </p>
              <p className="mt-2 text-[1.125rem] text-accent">{weakest.dimension}</p>
            </div>
          </div>

          <div className="md:col-span-5">
            <ul className="space-y-3 border-t border-ink/12 pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              {tool.questions.map((q) => {
                const v = answers[q.id] ?? 0
                return (
                  <li key={q.id} className="flex items-center justify-between gap-4">
                    <span className="text-[0.875rem] text-ink-80">{q.dimension}</span>
                    <span className="flex gap-1" aria-label={`${v} з 2`}>
                      {[0, 1].map((i) => (
                        <span
                          key={i}
                          className={`block h-1.5 w-6 ${
                            v > i ? 'bg-copper' : 'bg-ink/12'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <div className="mt-9 border-t border-ink/12 pt-7">
          <p className="text-[0.6875rem] uppercase tracking-[0.12em] text-slate">
            Доречний наступний крок
          </p>
          <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-lg">
              <p className="text-[1.0625rem] text-ink">{route.label}</p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-80">{route.note}</p>
            </div>
            <Link
              to={route.to}
              className="inline-flex shrink-0 items-center gap-2.5 border border-ink bg-ink px-5 py-3 text-[0.9375rem] text-paper transition-colors duration-200 hover:border-accent hover:bg-accent"
            >
              Перейти
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-ink/12 pt-6 text-[0.875rem]">
          <button
            type="button"
            onClick={reset}
            className="text-slate transition-colors duration-200 hover:text-accent"
          >
            Пройти ще раз
          </button>
          <button
            type="button"
            onClick={() => setToolId(null)}
            className="text-slate transition-colors duration-200 hover:text-accent"
          >
            Інший інструмент
          </button>
          <Link to="/contact" className="text-ink transition-colors duration-200 hover:text-accent">
            Обговорити результат у розмові →
          </Link>
        </div>
      </div>
    </div>
  )
}
