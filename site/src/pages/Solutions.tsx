import { Link } from 'react-router-dom'
import CTA from '../components/CTA'
import NextSteps from '../components/NextSteps'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Section from '../components/Section'
import SectionHeader from '../components/SectionHeader'
import { PrimarySolutionCard } from '../components/SolutionCard'
import { SITUATIONS } from '../data/situations'
import { SOLUTIONS } from '../data/solutions'

const MATCH = SITUATIONS.map((s) => ({
  situation: s.title,
  format: s.primary.label,
  to: s.primary.to,
  result:
    SOLUTIONS.find((sol) => sol.to === s.primary.to)?.result ??
    'Ясність щодо доречного наступного кроку.',
}))

const CONNECTIONS = [
  {
    title: 'Всередині стратегічного проєкту',
    items: ['Перевірка бізнес-моделі', 'Підготовка команди до стратегічної роботи'],
    note: 'Ці етапи входять у проєкт за замовчуванням і не потребують окремого рішення.',
  },
  {
    title: 'Може стати окремим проєктом',
    items: ['Оновлення бізнес-моделі', 'Розвиток стратегічного мислення'],
    note: 'Якщо саме тут головний бар’єр, робота починається з нього, а не зі стратегії.',
  },
  {
    title: 'Продовжує роботу',
    items: ['Супровід реалізації і стратегічний ритм'],
    note: 'Не додаток після завершення, а друга стадія тієї самої конструкції.',
  },
  {
    title: 'Спеціальна конфігурація',
    items: ['Стратегія групи компаній'],
    note: 'Той самий підхід, застосований до системи з кількох бізнесів.',
  },
]

export default function Solutions() {
  const [primary, ...rest] = SOLUTIONS

  return (
    <>
      <PageHero
        eyebrow="Рішення"
        title="П’ять форматів роботи і межі кожного"
        lead="Якщо запит уже сформований, тут можна порівняти формати між собою: коли доречний кожен, яку задачу він закриває і який управлінський результат дає. Формати не є переліком послуг однакової ваги — у них різні ролі."
        aside={
          <div className="border-t border-ink/15 pt-6">
            <p className="text-[0.875rem] leading-relaxed text-slate">
              Якщо ще не зрозуміло, який формат доречний, почніть з опису ситуації або з короткої
              перевірки.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <CTA to="/situations" variant="quiet">
                Ситуації
              </CTA>
              <CTA to="/diagnostics" variant="quiet">
                Діагностика
              </CTA>
            </div>
          </div>
        }
      />

      <Section size="sm">
        <PrimarySolutionCard solution={primary} />

        <ul className="mt-12 grid gap-px border border-ink/12 bg-ink/12 md:grid-cols-2">
          {rest.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={i * 60} className="bg-paper">
              <article className="flex h-full flex-col p-7 md:p-8">
                <p className="text-[0.6875rem] uppercase tracking-[0.12em] text-slate">
                  {s.roleLabel}
                </p>
                <h2 className="mt-3 font-serif text-[1.375rem] leading-snug">{s.title}</h2>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-80">{s.summary}</p>

                <dl className="mt-6 space-y-4 border-t border-ink/12 pt-5 text-[0.9375rem]">
                  <div>
                    <dt className="text-[0.6875rem] uppercase tracking-[0.12em] text-slate">
                      Коли доречно
                    </dt>
                    <dd className="mt-2">
                      <ul className="space-y-1.5">
                        {s.when.map((w) => (
                          <li key={w} className="flex gap-3 leading-relaxed text-ink-80">
                            <span aria-hidden="true" className="mt-2.5 block h-px w-3 shrink-0 bg-copper" />
                            {w}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[0.6875rem] uppercase tracking-[0.12em] text-slate">
                      Управлінський результат
                    </dt>
                    <dd className="mt-2 leading-relaxed text-ink-80">{s.result}</dd>
                  </div>
                </dl>

                <div className="mt-7 flex items-end justify-between gap-4 pt-1">
                  <Link
                    to={s.to}
                    className="group inline-flex items-center gap-2 text-[0.9375rem] text-ink transition-colors duration-200 hover:text-accent"
                  >
                    Детальніше
                    <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                  <span className="text-[0.8125rem] text-slate">{s.horizon}</span>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="paper-2">
        <SectionHeader
          eyebrow="Порівняння"
          title="Ситуація → доречний формат → очікуваний результат"
          lead="Таблиця показує типові переходи. Це орієнтир, а не автоматичне призначення: остаточне рішення щодо формату ухвалюється після розмови."
        />

        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[46rem] border-collapse text-left">
            <thead>
              <tr className="border-b border-ink/25">
                {['Ситуація', 'Доречний формат', 'Очікуваний результат'].map((h) => (
                  <th
                    key={h}
                    scope="col"
                    className="py-3 pr-6 text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-slate"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MATCH.map((row) => (
                <tr key={row.situation} className="border-b border-ink/12 align-top">
                  <td className="py-5 pr-6 text-[0.9375rem] leading-snug text-ink">
                    {row.situation}
                  </td>
                  <td className="py-5 pr-6">
                    <Link
                      to={row.to}
                      className="text-[0.9375rem] leading-snug text-ink transition-colors duration-200 hover:text-accent"
                    >
                      {row.format}
                    </Link>
                  </td>
                  <td className="py-5 pr-2 text-[0.9375rem] leading-relaxed text-ink-80">
                    {row.result}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Зв’язки"
          title="Як формати пов’язані між собою"
          lead="Стратегічний проєкт є основою. Решта форматів або входять у нього, або відокремлюються від нього, коли саме там знаходиться головний бар’єр."
        />
        <ul className="mt-10 grid gap-px border border-ink/12 bg-ink/12 md:grid-cols-2 lg:grid-cols-4">
          {CONNECTIONS.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 60} className="bg-paper p-6">
              <h3 className="text-[0.9375rem] text-accent">{c.title}</h3>
              <ul className="mt-4 space-y-2">
                {c.items.map((item) => (
                  <li key={item} className="text-[0.9375rem] leading-snug text-ink">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[0.875rem] leading-relaxed text-slate">{c.note}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <NextSteps
        steps={[
          {
            kind: 'Основний крок',
            title: 'Обговорити задачу',
            description: 'Коротка розмова, щоб зрозуміти ситуацію і доречний формат роботи.',
            to: '/contact',
          },
          {
            kind: 'Логіка підходу',
            title: 'Методологія',
            description: 'П’ять умов стратегічної конструкції і те, як вони розгортаються у проєкті.',
            to: '/methodology',
          },
          {
            kind: 'Докази',
            title: 'Кейси і клієнти',
            description: 'Узагальнені приклади за схемою: контекст → бар’єр → робота → рішення.',
            to: '/cases',
          },
        ]}
      />
    </>
  )
}
