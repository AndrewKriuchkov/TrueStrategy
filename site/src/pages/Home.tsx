import { Link } from 'react-router-dom'
import CTA, { ClosingCTA } from '../components/CTA'
import ContentCard from '../components/ContentCard'
import FormulaDiagram from '../components/FormulaDiagram'
import Placeholder from '../components/Placeholder'
import Reveal from '../components/Reveal'
import RouteCards, { type RouteEntry } from '../components/RouteCard'
import Section from '../components/Section'
import SectionHeader from '../components/SectionHeader'
import { PrimarySolutionCard, SolutionRow } from '../components/SolutionCard'
import { CONTENT } from '../data/content'
import { DIFFERENTIATORS } from '../data/methodology'
import { SOLUTIONS } from '../data/solutions'

const ROUTES: RouteEntry[] = [
  {
    index: '01',
    statement: 'Я знаю, що відбувається',
    title: 'Ситуації',
    description:
      'Ви бачите симптоми, але ще не формулювали запит у термінах продукту. Почніть з опису ситуації.',
    to: '/situations',
  },
  {
    index: '02',
    statement: 'Я знаю, яке рішення шукаю',
    title: 'Рішення',
    description:
      'Запит уже сформовано. Порівняйте формати роботи, їхні межі й очікуваний управлінський результат.',
    to: '/solutions',
  },
  {
    index: '03',
    statement: 'Хочу спочатку перевірити ситуацію',
    title: 'Діагностика',
    description:
      'Коротка попередня перевірка стратегії, бізнес-моделі або стратегічного мислення команди.',
    to: '/diagnostics',
  },
]

const AUDIENCE = [
  'Власники і співвласники',
  'Генеральні директори і керівні команди',
  'Ради і акціонери',
  'Керівники стратегії та трансформації',
]

const featured = CONTENT.find((c) => c.featured) ?? CONTENT[0]
const secondary = CONTENT.filter((c) => c.id !== featured.id).slice(0, 2)

export default function Home() {
  const [primary, ...rest] = SOLUTIONS

  return (
    <>
      {/* 1 — Перший екран */}
      <section className="bg-paper">
        <div className="shell pb-16 pt-14 md:pb-24 md:pt-20">
          <div className="grid gap-12 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-8">
              <p className="eyebrow">Незалежний стратег і експерт зі стратегування</p>
              <h1 className="mt-6 max-w-3xl font-serif text-[2.375rem] leading-[1.1] md:text-[3.75rem]">
                Стратегія, яка витримує реальність
              </h1>
              <p className="mt-8 max-w-2xl text-[1.1875rem] leading-relaxed text-ink-80">
                Допомагаю власникам і керівним командам розробляти стратегію, яка бачить майбутню
                реальність, називає бар’єри, обирає фокус зусиль і тримається в ритмі реалізації.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <CTA to="/contact">Обговорити задачу</CTA>
                <a
                  href="#routes"
                  className="group inline-flex items-center gap-2 px-1 py-3 text-[0.9375rem] text-ink transition-colors duration-200 hover:text-accent sm:ml-3"
                >
                  Знайти свій маршрут
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-y-0.5">
                    ↓
                  </span>
                </a>
              </div>
            </div>

            <div className="md:col-span-4 md:pt-3">
              <div className="border-t border-ink/15 pt-6">
                <p className="text-[0.6875rem] uppercase tracking-[0.14em] text-slate">
                  З ким працюю
                </p>
                <ul className="mt-4 space-y-2">
                  {AUDIENCE.map((a) => (
                    <li key={a} className="flex gap-3 text-[0.9375rem] leading-snug text-ink-80">
                      <span aria-hidden="true" className="mt-2.5 block h-px w-3 shrink-0 bg-copper" />
                      {a}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-[0.875rem] leading-relaxed text-slate">
                  Середній і середньо-великий український бізнес, який не перебуває в стані
                  виживання, але відчуває, що стара логіка розвитку може перестати працювати.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2 — Три входи */}
      <section id="routes" className="scroll-mt-24 bg-paper">
        <div className="shell pb-16 md:pb-24">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-serif text-[1.5rem] md:text-[1.75rem]">З чого почати</h2>
            <p className="text-[0.9375rem] text-slate">Три входи в роботу</p>
          </div>
          <RouteCards routes={ROUTES} />
        </div>
      </section>

      {/* 3 — Основні рішення */}
      <Section tone="paper-2">
        <SectionHeader
          eyebrow="Рішення"
          title="П’ять форматів роботи з різними ролями"
          lead="Стратегічний проєкт є основним рішенням. Решта форматів або входять у нього як етапи, або продовжують його, або працюють з окремою управлінською задачею."
        />
        <div className="mt-10">
          <PrimarySolutionCard solution={primary} />
          <ul className="mt-10 border-t border-ink/12">
            {rest.map((s, i) => (
              <SolutionRow key={s.slug} solution={s} index={i} />
            ))}
          </ul>
          <div className="mt-8">
            <CTA to="/solutions" variant="quiet">
              Порівняти рішення між собою
            </CTA>
          </div>
        </div>
      </Section>

      {/* 4 — Методологічна ідея */}
      <Section tone="ink" size="lg">
        <SectionHeader
          tone="paper"
          eyebrow="Методологія"
          title="П’ять умов, без яких стратегія перестає бути стратегією"
          lead="Це не ще один інструмент і не шаблон для презентації. Це фундаментальна логіка: якщо один елемент відсутній, конструкція не просто слабшає, а перетворюється на іншу діяльність — дрейф, ритуал або застиглий план."
        />
        <div className="mt-14">
          <FormulaDiagram tone="paper" />
        </div>
        <div className="mt-12">
          <CTA to="/methodology" variant="on-dark">
            Як працює методологія
          </CTA>
        </div>
      </Section>

      {/* 5 — Чим підхід відрізняється */}
      <Section>
        <SectionHeader
          eyebrow="Підхід"
          title="Чим ця робота відрізняється від разової стратегічної сесії"
        />
        <ul className="mt-10 grid gap-x-12 gap-y-9 md:grid-cols-2">
          {DIFFERENTIATORS.map((d, i) => (
            <Reveal as="li" key={d.title} delay={i * 50} className="border-t border-ink/12 pt-5">
              <h3 className="text-[1.0625rem] leading-snug text-ink">{d.title}</h3>
              <p className="mt-2.5 max-w-md text-[0.9375rem] leading-relaxed text-ink-80">
                {d.body}
              </p>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* 6 — Докази */}
      <Section tone="paper-2" size="sm">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <SectionHeader
              eyebrow="Докази"
              title="Досвід і підстави довіряти"
              lead="У прототипі доказовий шар показано структурою. Назви клієнтів, показники і відгуки не наводяться: у вихідних матеріалах їх немає, а частина роботи закрита умовами конфіденційності."
            />
          </div>
          <div className="md:col-span-7">
            <dl className="grid gap-px border border-ink/12 bg-ink/12 sm:grid-cols-2">
              {[
                { t: 'Стратегічні проєкти', d: 'Компанії середнього і середньо-великого бізнесу' },
                { t: 'Групи компаній', d: 'Власники кількох бізнес-напрямів' },
                { t: 'Подкаст і аналітика', d: 'Публічний архів мислення' },
                { t: 'Конфіденційність', d: 'Кейси подаються в узагальненому вигляді' },
              ].map((item) => (
                <div key={item.t} className="bg-paper-2 p-6">
                  <dt className="text-[1rem] text-ink">{item.t}</dt>
                  <dd className="mt-2 text-[0.875rem] leading-relaxed text-slate">{item.d}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Placeholder>Заповнювач</Placeholder>
              <Link
                to="/cases"
                className="group inline-flex items-center gap-2 text-[0.9375rem] text-ink transition-colors duration-200 hover:text-accent"
              >
                Кейси і клієнти
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* 7 — Останній матеріал */}
      <Section>
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <SectionHeader eyebrow="Аналітика і подкаст" title="Останнє мислення" />
          <CTA to="/analytics" variant="quiet">
            Усі матеріали
          </CTA>
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-12 md:gap-12">
          <Reveal className="md:col-span-7">
            <article className="border border-ink/12 bg-paper-2 p-8 md:p-10">
              <div className="flex flex-wrap items-center gap-3 text-[0.6875rem] uppercase tracking-[0.12em]">
                <span className="text-accent">{featured.kind}</span>
                <span aria-hidden="true" className="block h-px w-4 bg-ink/20" />
                <span className="text-slate">{featured.topic}</span>
              </div>
              <h3 className="mt-5 font-serif text-[1.625rem] leading-snug md:text-[1.875rem]">
                {featured.title}
              </h3>
              <p className="mt-4 max-w-xl text-[1rem] leading-relaxed text-ink-80">
                {featured.excerpt}
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <span className="text-[0.875rem] text-slate">{featured.meta}</span>
                <Link
                  to={featured.link.to}
                  className="group inline-flex items-center gap-2 text-[0.9375rem] text-ink transition-colors duration-200 hover:text-accent"
                >
                  {featured.link.label}
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </article>
          </Reveal>

          <div className="md:col-span-5">
            <div className="border-t border-ink/12">
              {secondary.map((item, i) => (
                <ContentCard key={item.id} item={item} index={i} />
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* 8 — Заклик до розмови */}
      <ClosingCTA
        title="Є задача, яку складно сформулювати? Почнемо з розмови."
        lead="Перша розмова потрібна, щоб зрозуміти ситуацію і чесно сказати, який формат роботи доречний — і чи доречний він узагалі."
        primary={{ to: '/contact', label: 'Обговорити задачу' }}
        secondary={{ to: '/about', label: 'Спочатку про Андрія' }}
      />
    </>
  )
}
