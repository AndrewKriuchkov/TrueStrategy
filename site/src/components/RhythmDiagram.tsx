const NODES = [
  { label: 'Середовище', note: 'Що змінилося зовні' },
  { label: 'Припущення', note: 'Що виявилося хибним' },
  { label: 'Портфель гіпотез', note: 'Що підтвердилося' },
  { label: 'Бар’єри', note: 'Які з’явилися нові' },
  { label: 'Фокус зусиль', note: 'Чи лишається доречним' },
  { label: 'Рішення', note: 'Що переглядаємо' },
]

/** Цикл стратегічного ритму: перевірка конструкції, а не календарна сесія. */
export default function RhythmDiagram() {
  return (
    <div>
      <ul className="grid gap-px border border-ink/12 bg-ink/12 sm:grid-cols-2 lg:grid-cols-3">
        {NODES.map((n, i) => (
          <li key={n.label} className="bg-paper p-6">
            <div className="flex items-baseline gap-3">
              <span className="text-[0.6875rem] tabular-nums text-accent">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="text-[1rem] text-ink">{n.label}</h3>
            </div>
            <p className="mt-2 text-[0.875rem] leading-relaxed text-slate">{n.note}</p>
          </li>
        ))}
      </ul>
      <p className="mt-5 flex items-center gap-3 text-[0.875rem] text-slate">
        <span aria-hidden="true" className="block h-px w-8 bg-copper" />
        Цикл повторюється не за календарем, а за подіями: зміна середовища, спростована гіпотеза,
        новий бар’єр, стан реалізації.
      </p>
    </div>
  )
}
