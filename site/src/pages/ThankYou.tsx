import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { CONTENT } from '../data/content'

const recommended = CONTENT.find((c) => c.featured) ?? CONTENT[0]

/** Технічна сторінка: не входить у меню і закрита від індексації. */
export default function ThankYou() {
  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    return () => {
      document.head.removeChild(meta)
    }
  }, [])

  return (
    <section className="bg-paper">
      <div className="shell py-20 md:py-28">
        <div className="max-w-2xl">
          <p className="eyebrow">Повідомлення надіслано</p>
          <h1 className="mt-6 font-serif text-[2rem] leading-[1.16] md:text-[2.75rem]">
            Дякую. Повідомлення отримано.
          </h1>
          <p className="mt-7 text-[1.0625rem] leading-relaxed text-ink-80">
            Відповім протягом одного–двох робочих днів. Якщо задача виглядатиме зрозумілою одразу,
            запропоную коротку розмову на 30–40 хвилин, щоб уточнити ситуацію.
          </p>

          <ol className="mt-10 space-y-4 border-t border-ink/12 pt-8">
            {[
              'Прочитаю опис ситуації і, за потреби, поставлю кілька уточнювальних питань листом.',
              'Домовимося про час короткої розмови.',
              'Після розмови скажу, який формат роботи доречний — або що зовнішня участь тут не потрібна.',
            ].map((s, i) => (
              <li key={s} className="flex gap-4">
                <span className="mt-1 text-[0.75rem] tabular-nums text-accent">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-[1rem] leading-relaxed text-ink-80">{s}</span>
              </li>
            ))}
          </ol>

          <div className="mt-12 border border-ink/12 bg-paper-2 p-7">
            <p className="text-[0.6875rem] uppercase tracking-[0.12em] text-slate">
              Поки чекаєте — один матеріал у тему
            </p>
            <h2 className="mt-4 font-serif text-[1.375rem] leading-snug">{recommended.title}</h2>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-80">
              {recommended.excerpt}
            </p>
            <Link
              to={recommended.link.to}
              className="group mt-5 inline-flex items-center gap-2 text-[0.9375rem] text-ink transition-colors duration-200 hover:text-accent"
            >
              {recommended.link.label}
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>

          <div className="mt-12">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 text-[0.9375rem] text-ink transition-colors duration-200 hover:text-accent"
            >
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-x-1">
                ←
              </span>
              Повернутися на головну
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
