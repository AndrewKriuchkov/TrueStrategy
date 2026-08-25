import { FORMULA } from '../data/methodology'

/**
 * Стратегія = Реальність × Ціль × Бар’єри × Фокус зусиль × Ритм стратегії
 * Показано як зв’язок п’яти умов на одній осі, а не як декоративна формула.
 *
 * mode="plain" — самодостатній блок (головна): під кожним елементом видно,
 *   на що перетворюється стратегія без нього.
 * mode="nav"   — навігація по детальних блоках нижче на сторінці методології.
 */
export default function FormulaDiagram({
  tone = 'ink',
  mode = 'plain',
}: {
  tone?: 'ink' | 'paper'
  mode?: 'plain' | 'nav'
}) {
  const dark = tone === 'paper'
  const line = dark ? 'bg-paper/25' : 'bg-ink/15'
  const label = dark ? 'text-paper' : 'text-ink'
  const muted = dark ? 'text-stone' : 'text-slate'

  return (
    <div>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className={`font-serif text-[1.25rem] ${label}`}>Стратегія</span>
        <span className={`text-[1.25rem] ${muted}`}>=</span>
        {mode === 'nav' && (
          <span className={`w-full text-[0.8125rem] md:ml-2 md:w-auto ${muted}`}>
            оберіть елемент, щоб перейти до опису
          </span>
        )}
      </div>

      <div className="relative mt-7">
        <div className={`absolute left-0 right-0 top-[0.3125rem] hidden h-px md:block ${line}`} />
        <ul className="grid gap-6 md:grid-cols-5 md:gap-4">
          {FORMULA.map((el, i) => {
            const isBarrier = el.key === 'barriers'
            const inner = (
              <>
                <div className="flex items-center gap-3 md:block">
                  <span
                    aria-hidden="true"
                    className={`relative z-10 block h-2.5 w-2.5 shrink-0 transition-colors duration-200 ${
                      isBarrier ? 'bg-copper' : dark ? 'bg-paper/60' : 'bg-teal'
                    }`}
                  />
                  <span className={`block text-[1rem] leading-snug md:mt-4 ${label}`}>
                    {el.title}
                  </span>
                </div>
                {mode === 'plain' && (
                  <p className={`mt-2 text-[0.8125rem] leading-relaxed ${muted}`}>{el.absence}</p>
                )}
              </>
            )

            return (
              <li key={el.key} className="relative">
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    className={`mb-4 block text-[0.875rem] md:hidden ${muted}`}
                  >
                    ×
                  </span>
                )}
                {mode === 'nav' ? (
                  <a
                    href={`#${el.key}`}
                    className="block pb-2 transition-opacity duration-200 hover:opacity-70"
                  >
                    {inner}
                    <span
                      className={`mt-2 block text-[0.8125rem] ${muted}`}
                    >
                      {isBarrier ? 'Центральний елемент' : `Елемент ${i + 1}`}
                    </span>
                  </a>
                ) : (
                  <div className="pb-1">
                    {inner}
                    {isBarrier && (
                      <span className="mt-2 inline-block text-[0.6875rem] uppercase tracking-[0.12em] text-copper">
                        Центральний елемент
                      </span>
                    )}
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
