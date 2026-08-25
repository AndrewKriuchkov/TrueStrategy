const GROUP_LEVEL = [
  'Логіка портфеля',
  'Стратегічна роль кожного бізнесу',
  'Розподіл капіталу і ресурсів',
  'Спільні спроможності',
  'Синергії',
  'Стратегічні пріоритети',
  'Управління і governance',
]

const BUSINESS_LEVEL = [
  'Ринок',
  'Клієнти',
  'Конкурентна стратегія',
  'Бізнес-модель',
  'Власні стратегічні пріоритети',
]

/** Два рівні стратегії групи і те, як вони з’єднані. */
export default function LayerDiagram() {
  return (
    <div>
      <div className="border border-ink/12 bg-paper">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-ink/12 bg-paper-2 px-6 py-4">
          <h3 className="text-[1.0625rem] text-ink">Рівень групи</h3>
          <p className="text-[0.8125rem] text-slate">Що вирішується один раз для всіх</p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-3 px-6 py-6">
          {GROUP_LEVEL.map((item) => (
            <li key={item} className="flex items-center gap-2.5 text-[0.9375rem] text-ink-80">
              <span aria-hidden="true" className="block h-1.5 w-1.5 shrink-0 bg-copper" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative flex items-stretch justify-center py-1" aria-hidden="true">
        <div className="flex w-full max-w-md items-center justify-between px-10">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="block h-8 w-px bg-teal/50" />
          ))}
        </div>
      </div>

      <div className="border border-ink/12 bg-paper">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-ink/12 bg-paper-2 px-6 py-4">
          <h3 className="text-[1.0625rem] text-ink">Рівень окремого бізнесу</h3>
          <p className="text-[0.8125rem] text-slate">Що залишається в автономії бізнесу</p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-3 px-6 py-6">
          {BUSINESS_LEVEL.map((item) => (
            <li key={item} className="flex items-center gap-2.5 text-[0.9375rem] text-ink-80">
              <span aria-hidden="true" className="block h-1.5 w-1.5 shrink-0 bg-teal" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-5 flex gap-3 text-[0.875rem] leading-relaxed text-slate">
        <span aria-hidden="true" className="mt-2.5 block h-px w-8 shrink-0 bg-copper" />
        Головне питання стратегії групи — не «яка стратегія в кожного бізнесу», а де проходить межа
        між цими двома рівнями.
      </p>
    </div>
  )
}
