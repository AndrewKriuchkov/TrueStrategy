import { Link } from 'react-router-dom'

const ROUTES = [
  { label: 'Ситуації', to: '/situations' },
  { label: 'Рішення', to: '/solutions' },
  { label: 'Діагностика', to: '/diagnostics' },
  { label: 'Методологія', to: '/methodology' },
]

export default function NotFound() {
  return (
    <section className="bg-paper">
      <div className="shell py-24 md:py-32">
        <div className="max-w-xl">
          <p className="eyebrow">Сторінку не знайдено</p>
          <h1 className="mt-6 font-serif text-[2rem] leading-tight md:text-[2.5rem]">
            Такої сторінки немає
          </h1>
          <p className="mt-6 text-[1.0625rem] leading-relaxed text-ink-80">
            Можливо, адреса змінилася. Нижче — основні маршрути сайту.
          </p>
          <ul className="mt-8 space-y-3">
            {ROUTES.map((r) => (
              <li key={r.to}>
                <Link
                  to={r.to}
                  className="group inline-flex items-center gap-2 text-[1rem] text-ink transition-colors duration-200 hover:text-accent"
                >
                  {r.label}
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
