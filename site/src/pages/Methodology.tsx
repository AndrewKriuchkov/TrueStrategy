import CTA, { ClosingCTA } from '../components/CTA'
import FormulaDiagram from '../components/FormulaDiagram'
import NextSteps from '../components/NextSteps'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Section from '../components/Section'
import SectionHeader from '../components/SectionHeader'
import { FORMULA } from '../data/methodology'

const DEGRADATION = [
  { missing: 'Без реальності', becomes: 'Дрейф', note: 'Рішення спираються на застарілу картину світу.' },
  { missing: 'Без цілі', becomes: 'Ритуал', note: 'Планування відбувається, але нічого не змінює.' },
  { missing: 'Без бар’єрів', becomes: 'Карго-культ', note: 'Правильні на вигляд ініціативи без причини.' },
  { missing: 'Без фокусу', becomes: 'Розпорошення', note: 'Ресурси розподілені між усім одразу.' },
  { missing: 'Без ритму', becomes: 'Застиглий план', note: 'Стратегія завершується документом.' },
]

const TOOL_FACTORS = [
  'ситуація компанії',
  'домен і галузь',
  'бізнес-модель',
  'тип бар’єра',
  'горизонт рішення',
]

const AI_CAN = [
  'аналіз великих обсягів матеріалу',
  'сценарна робота і перевірка припущень',
  'пошук суперечностей у логіці',
  'формулювання незручних питань',
]

export default function Methodology() {
  return (
    <>
      <PageHero
        eyebrow="Методологія"
        title="Чому стратегія часто не є стратегією"
        lead="Більшість документів, які називають стратегією, є переліком цілей, бажань або проєктів. Різниця не в оформленні, а в тому, чи присутні п’ять умов, без яких конструкція не тримається."
        aside={
          <div className="border-t border-ink/15 pt-6">
            <p className="text-[0.875rem] leading-relaxed text-slate">
              Це канонічна методологічна сторінка. На продуктових сторінках методологія не
              повторюється — там лише те, що стосується конкретного формату роботи.
            </p>
          </div>
        }
      />

      <Section tone="ink" size="lg">
        <SectionHeader
          tone="paper"
          eyebrow="Формула стратегії"
          title="Стратегія = Реальність × Ціль × Бар’єри × Фокус зусиль × Ритм стратегії"
          lead="Це множення, а не додавання. Якщо один елемент дорівнює нулю, уся конструкція перестає бути стратегією — вона перетворюється на іншу діяльність."
        />
        <div className="mt-14">
          <FormulaDiagram tone="paper" mode="nav" />
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="П’ять елементів"
          title="Що означає кожен з них"
          lead="Елементи описані простою мовою навмисно: методологія має бути придатною для управлінської розмови, а не для академічного тексту."
        />
        <div className="mt-12 space-y-px border border-ink/12 bg-ink/12">
          {FORMULA.map((el, i) => (
            <Reveal key={el.key} className="bg-paper p-7 md:p-9">
              <div id={el.key} className="scroll-mt-28 grid gap-6 md:grid-cols-12 md:gap-10">
                <div className="md:col-span-4">
                  <div className="flex items-baseline gap-3">
                    <span className="text-[0.75rem] tabular-nums text-accent">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-serif text-[1.5rem] leading-snug">{el.title}</h3>
                  </div>
                  {el.key === 'barriers' && (
                    <p className="mt-3 text-[0.6875rem] uppercase tracking-[0.12em] text-accent">
                      Центральний елемент
                    </p>
                  )}
                </div>
                <div className="md:col-span-8">
                  <p className="max-w-xl text-[1.0625rem] leading-relaxed text-ink">{el.meaning}</p>
                  <p className="mt-3 max-w-xl text-[0.9375rem] leading-relaxed text-slate">
                    {el.absence}
                  </p>
                  <ul className="mt-6 space-y-2">
                    {el.questions.map((q) => (
                      <li key={q} className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink-80">
                        <span aria-hidden="true" className="mt-2.5 block h-px w-3.5 shrink-0 bg-teal" />
                        {q}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="paper-2">
        <SectionHeader
          eyebrow="Що відбувається без елемента"
          title="Конструкція не слабшає — вона стає іншою діяльністю"
        />
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-left">
            <thead>
              <tr className="border-b border-ink/25">
                {['Відсутній елемент', 'На що перетворюється', 'Як це виглядає'].map((h) => (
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
              {DEGRADATION.map((d) => (
                <tr key={d.missing} className="border-b border-ink/12">
                  <td className="py-4 pr-6 text-[0.9375rem] text-ink">{d.missing}</td>
                  <td className="py-4 pr-6 text-[0.9375rem] text-accent">{d.becomes}</td>
                  <td className="py-4 pr-2 text-[0.9375rem] leading-relaxed text-ink-80">{d.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-6">
            <SectionHeader
              eyebrow="Статус формули"
              title="Це логіка, а не інструмент"
              lead="Формула не є ще одним фреймворком поруч з іншими. Вона описує умови існування стратегії. Інструменти ж добираються під конкретну роботу."
            />
            <div className="mt-8 border-t border-ink/12 pt-6">
              <p className="text-[0.6875rem] uppercase tracking-[0.12em] text-slate">
                Від чого залежить вибір інструментів
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                {TOOL_FACTORS.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-[0.9375rem] text-ink-80">
                    <span aria-hidden="true" className="block h-1.5 w-1.5 bg-copper" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="md:col-span-6">
            <div id="ai" className="scroll-mt-28 border border-ink/12 bg-paper-2 p-7 md:p-8">
              <h2 className="text-[0.6875rem] uppercase tracking-[0.12em] text-accent">
                Роль штучного інтелекту
              </h2>
              <p className="mt-4 text-[1rem] leading-relaxed text-ink">
                ШІ підсилює аналіз і допомагає швидше знаходити слабкі місця в логіці. Він корисний
                як критичний помічник.
              </p>
              <ul className="mt-5 space-y-2.5">
                {AI_CAN.map((a) => (
                  <li key={a} className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink-80">
                    <span aria-hidden="true" className="mt-2.5 block h-px w-3.5 shrink-0 bg-teal" />
                    {a}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-ink/12 pt-5 font-serif text-[1.125rem] leading-snug text-ink">
                Стратегічне судження ШІ не замінює. Рішення про ціль, бар’єр і фокус залишається за
                людьми, які за нього відповідають.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="paper-2" size="sm">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <SectionHeader eyebrow="Відмінність" title="Стратег, а не ведучий сесії" />
          </div>
          <div className="md:col-span-7">
            <p className="max-w-xl text-[1rem] leading-relaxed text-ink-80">
              Фасилітація відповідає за процес обговорення і за те, щоб команда дійшла згоди.
              Це корисна робота, але вона не тримає якість логіки.
            </p>
            <p className="mt-5 max-w-xl text-[1rem] leading-relaxed text-ink-80">
              Робота стратега — інша: ставити під сумнів припущення, називати слабкі місця
              конструкції й утримувати зв’язок між реальністю, бар’єром і фокусом. Згода команди не
              є метою, якщо вона побудована на хибній картині світу.
            </p>
            <div className="mt-8">
              <CTA to="/about" variant="secondary">
                Як Андрій працює
              </CTA>
            </div>
          </div>
        </div>
      </Section>

      <ClosingCTA
        eyebrow="Наступний крок"
        title="Перевірити свою стратегію"
        lead="Коротка перевірка показує, які з п’яти опор уже присутні у вашій конструкції, а яких бракує."
        primary={{ to: '/diagnostics', label: 'Перевірити свою стратегію' }}
        secondary={{ to: '/contact', label: 'Обговорити задачу' }}
      />

      <NextSteps
        steps={[
          {
            kind: 'Основне рішення',
            title: 'Стратегічний проєкт',
            description: 'Як п’ять елементів розгортаються в повний цикл роботи.',
            to: '/solutions/strategic-project',
          },
          {
            kind: 'Продовження',
            title: 'Стратегічний ритм',
            description: 'П’ятий елемент формули як окремий формат роботи.',
            to: '/solutions/implementation-rhythm',
          },
          {
            kind: 'Матеріали',
            title: 'Аналітика і подкаст',
            description: 'Розгорнуті тексти й розмови про бар’єри, сценарії та реалізацію.',
            to: '/analytics',
          },
        ]}
      />
    </>
  )
}
