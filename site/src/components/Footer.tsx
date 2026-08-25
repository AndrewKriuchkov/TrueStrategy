import { Link } from 'react-router-dom'
import { Monogram } from './Logo'
import { SOLUTION_LINKS } from '../data/nav'

const COLUMNS = [
  {
    title: 'Маршрути',
    links: [
      { label: 'Ситуації', to: '/situations' },
      { label: 'Рішення', to: '/solutions' },
      { label: 'Діагностика', to: '/diagnostics' },
      { label: 'Методологія', to: '/methodology' },
    ],
  },
  {
    title: 'Рішення',
    links: SOLUTION_LINKS.map(({ label, to }) => ({ label, to })),
  },
  {
    title: 'Матеріали',
    links: [
      { label: 'Кейси і клієнти', to: '/cases' },
      { label: 'Аналітика і подкаст', to: '/analytics' },
      { label: 'Про Андрія', to: '/about' },
      { label: 'Контакт', to: '/contact' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="shell py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-baseline gap-2.5">
              <Monogram className="h-5 w-auto translate-y-[0.1rem] text-paper" />
              <span className="flex flex-col leading-none">
                <span className="text-[0.95rem] font-medium uppercase tracking-[0.16em]">
                  Kriuchkov
                </span>
                <span className="mt-1 text-[0.7rem] uppercase tracking-[0.3em] text-stone">
                  Strategy
                </span>
              </span>
            </div>
            <p className="mt-6 max-w-xs text-[0.9375rem] leading-relaxed text-stone">
              Андрій Крючков — незалежний стратег і експерт зі стратегування для власників,
              генеральних директорів, рад і керівних команд.
            </p>
            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2 border-b border-copper pb-1 text-[0.9375rem] text-paper transition-colors duration-200 hover:text-copper"
            >
              Обговорити задачу
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h2 className="text-[0.7rem] uppercase tracking-[0.16em] text-copper">
                  {col.title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.to}>
                      <Link
                        to={l.to}
                        className="text-[0.9375rem] leading-snug text-stone transition-colors duration-200 hover:text-paper"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-paper/15 pt-6 text-[0.8125rem] text-stone sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Kriuchkov Strategy. Прототип сайту для тестування структури.</p>
          <p className="text-stone/80">
            Контактні дані, кейси і матеріали — демонстраційні заповнювачі.
          </p>
        </div>
      </div>
    </footer>
  )
}
