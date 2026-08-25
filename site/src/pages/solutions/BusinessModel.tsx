import CTA, { ClosingCTA } from '../../components/CTA'
import DecisionDiagram from '../../components/DecisionDiagram'
import NextSteps from '../../components/NextSteps'
import PageHero from '../../components/PageHero'
import Reveal from '../../components/Reveal'
import Section from '../../components/Section'
import SectionHeader from '../../components/SectionHeader'

const SIGNALS = [
  'Бізнес працює, але стара логіка росту дає все менший результат.',
  'Змінюється клієнт, технологія або структура ринку.',
  'Маржинальність знижується без очевидної операційної причини.',
  'Зростання тримається на ручному управлінні кількох людей.',
  'Стратегія спирається на припущення, які давно не перевірялися.',
]

const DIAGNOSIS = [
  {
    title: 'За що платить клієнт',
    body: 'Що саме є предметом обміну і чому клієнт обирає компанію сьогодні.',
  },
  {
    title: 'Як модель заробляє',
    body: 'Економіка моделі, її залежність від масштабу і від конкретних людей.',
  },
  {
    title: 'На яких припущеннях тримається',
    body: 'Перелік припущень, які модель вважає постійними, і перевірка їх у сценаріях.',
  },
  {
    title: 'Як модель поводиться в майбутньому',
    body: 'Що станеться з моделлю в кожному з розглянутих сценаріїв середовища.',
  },
]

const OPTIONS = [
  {
    n: '01',
    title: 'Оновити чинну модель',
    body: 'Логіка моделі залишається робочою, але потребує змін у окремих елементах: сегментах, ціннісній пропозиції, каналах або економіці.',
  },
  {
    n: '02',
    title: 'Перебудувати модель',
    body: 'Ядро моделі зберігається, але суттєво змінюється спосіб створення і доставки цінності. Це вже стратегічна зміна, а не оптимізація.',
  },
  {
    n: '03',
    title: 'Спроєктувати нову модель',
    body: 'Чинна модель не витримує майбутніх сценаріїв. Потрібна нова конструкція, і стратегія розробляється вже під неї.',
  },
]

export default function BusinessModel() {
  return (
    <>
      <PageHero
        breadcrumb={{ label: 'Усі рішення', to: '/solutions' }}
        eyebrow="Частина проєкту або окремий проєкт"
        title="Оновлення бізнес-моделі"
        lead="Робота починається з питання, на яке багато компаній не мають чіткої відповіді: чи можна будувати стратегію під чинний двигун бізнесу — чи спершу потрібно змінити сам двигун."
        aside={
          <div className="border-t border-ink/15 pt-6">
            <p className="text-[0.875rem] leading-relaxed text-slate">
              Бізнес-модель аналізується не як опис компанії, а як механізм, який або витримує
              майбутнє середовище, або стає головним бар’єром.
            </p>
            <div className="mt-6">
              <CTA to="/diagnostics" variant="quiet">
                Перевірка бізнес-моделі
              </CTA>
            </div>
          </div>
        }
      />

      <Section tone="paper-2" size="sm">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <SectionHeader
              eyebrow="Сигнали"
              title="Коли чинна модель починає втрачати силу"
              lead="Зазвичай це помітно не за різким падінням, а за тим, що звичні дії дають дедалі слабший результат."
            />
          </div>
          <ul className="md:col-span-7">
            {SIGNALS.map((s, i) => (
              <Reveal as="li" key={s} delay={i * 45} className="flex gap-4 border-b border-ink/12 py-4">
                <span aria-hidden="true" className="mt-3 block h-px w-5 shrink-0 bg-copper" />
                <span className="text-[1rem] leading-relaxed text-ink">{s}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Діагностика"
          title="Що саме перевіряється в моделі"
          lead="Мета — не описати модель у канві, а зрозуміти, які її елементи є опорою майбутньої стратегії, а які вже працюють проти неї."
        />
        <ul className="mt-10 grid gap-px border border-ink/12 bg-ink/12 sm:grid-cols-2">
          {DIAGNOSIS.map((d, i) => (
            <Reveal as="li" key={d.title} delay={i * 55} className="bg-paper p-7">
              <h3 className="text-[1.0625rem] leading-snug text-ink">{d.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-80">{d.body}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="paper-2">
        <SectionHeader
          eyebrow="Три можливі результати"
          title="Оновлення, перебудова або нова модель"
          lead="Рішення ухвалюється за результатами діагностики, а не обирається заздалегідь. Різниця між цими трьома варіантами — у глибині зміни і в тому, що відбувається зі стратегією."
        />
        <ol className="mt-10 grid gap-px border border-ink/12 bg-ink/12 md:grid-cols-3">
          {OPTIONS.map((o) => (
            <Reveal as="li" key={o.n} className="bg-paper-2 p-7">
              <span className="text-[0.75rem] tabular-nums text-accent">{o.n}</span>
              <h3 className="mt-4 font-serif text-[1.25rem] leading-snug">{o.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-80">{o.body}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Зв’язок зі стратегією"
          title="Що вирішується першим"
          lead="Це головна розвилка. Від неї залежить, чи буде стратегія розроблятися під чинну модель, чи спершу зміниться сама модель."
        />
        <div className="mt-10">
          <DecisionDiagram
            question="Чи витримує чинна бізнес-модель майбутні сценарії середовища?"
            branches={[
              {
                condition: 'Так, модель залишається опорою',
                outcome: 'Стратегія розробляється під чинний двигун бізнесу',
                note: 'Робота з моделлю залишається одним з етапів стратегічного проєкту: припущення фіксуються і переходять у портфель гіпотез.',
                link: { label: 'Стратегічний проєкт', to: '/solutions/strategic-project' },
              },
              {
                condition: 'Ні, модель сама є бар’єром',
                outcome: 'Робота зміщується в оновлення або перебудову моделі',
                note: 'Оновлення бізнес-моделі стає окремим проєктом. Стратегія розробляється після того, як визначено нову логіку створення цінності.',
                accent: true,
              },
            ]}
          />
        </div>
      </Section>

      <Section tone="ink" size="sm">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <SectionHeader tone="paper" eyebrow="Результат" title="Рішення з обґрунтуванням" />
          </div>
          <div className="md:col-span-7">
            <ul className="space-y-4">
              {[
                'Ясність, у якому стані перебуває чинна модель і що саме в ній слабшає.',
                'Рішення: оновлювати, перебудовувати або проєктувати нову модель.',
                'Перелік припущень, які потребують перевірки, і спосіб їх перевіряти.',
                'Розуміння, чи можна переходити до розробки стратегії вже зараз.',
              ].map((r) => (
                <li key={r} className="flex gap-4 border-b border-paper/15 pb-4">
                  <span aria-hidden="true" className="mt-3 block h-px w-5 shrink-0 bg-copper" />
                  <span className="text-[1rem] leading-relaxed text-stone">{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <ClosingCTA
        title="Обговорити бізнес-модель"
        lead="У першій розмові важливо зрозуміти, що саме слабшає: модель, її виконання чи середовище навколо неї."
        primary={{ to: '/contact', label: 'Обговорити бізнес-модель' }}
        secondary={{ to: '/diagnostics', label: 'Спочатку коротка перевірка' }}
      />

      <NextSteps
        steps={[
          {
            kind: 'Перевірка',
            title: 'Перевірка бізнес-моделі',
            description: 'Чотири питання, які показують, де модель тримається на припущеннях.',
            to: '/diagnostics',
          },
          {
            kind: 'Основне рішення',
            title: 'Стратегічний проєкт',
            description: 'Якщо модель витримує майбутнє, робота переходить до стратегії.',
            to: '/solutions/strategic-project',
          },
          {
            kind: 'Матеріали',
            title: 'Коли модель стає бар’єром',
            description: 'Аналітичний матеріал про ознаки вичерпання чинної моделі.',
            to: '/analytics',
          },
        ]}
      />
    </>
  )
}
