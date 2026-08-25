import CTA, { ClosingCTA } from '../../components/CTA'
import NextSteps from '../../components/NextSteps'
import PageHero from '../../components/PageHero'
import Placeholder from '../../components/Placeholder'
import Reveal from '../../components/Reveal'
import RhythmDiagram from '../../components/RhythmDiagram'
import Section from '../../components/Section'
import SectionHeader from '../../components/SectionHeader'

const WHY_DIES = [
  {
    title: 'Немає місця, де стратегію перевіряють',
    body: 'Операційні зустрічі не є стратегічними. Якщо конструкція ніде не переглядається, вона застигає в тому вигляді, у якому була на сесії.',
  },
  {
    title: 'Проєкти живуть окремо від логіки',
    body: 'Портфель ініціатив поступово наповнюється тим, що виглядає корисним, а не тим, що долає бар’єр.',
  },
  {
    title: 'Припущення не позначені як припущення',
    body: 'Те, що було гіпотезою, через два місяці сприймається як факт — і ніхто не помічає, коли реальність його спростувала.',
  },
  {
    title: 'Середовище змінюється, а рішення — ні',
    body: 'Зміни фіксуються в новинах, але не переводяться в перегляд бар’єрів і фокусу.',
  },
]

const INSTRUMENTS = [
  {
    title: 'Портфель проєктів і гіпотез',
    body: 'Кожен стратегічний проєкт пов’язаний з бар’єром, який він долає. Кожна гіпотеза має спосіб перевірки й ознаку спростування.',
  },
  {
    title: 'Моніторинг середовища',
    body: 'Перелік сигналів, за якими компанія стежить, бо саме вони змінюють картину майбутньої реальності.',
  },
  {
    title: 'Дашборд реалізації',
    body: 'Стан портфеля: що рухається, що зупинилося, які рішення чекають на власника.',
  },
  {
    title: 'Дашборд середовища',
    body: 'Що змінилося зовні і які припущення це ставить під сумнів.',
  },
  {
    title: 'Регулярні стратегічні перегляди',
    body: 'Зустріч, предметом якої є конструкція, а не статус завдань.',
  },
  {
    title: 'Умови для коригуючої сесії',
    body: 'Заздалегідь визначено, що саме має статися, щоб знадобився повноцінний перегляд стратегії.',
  },
]

export default function Implementation() {
  return (
    <>
      <PageHero
        breadcrumb={{ label: 'Усі рішення', to: '/solutions' }}
        eyebrow="Продовження після розробки"
        title="Супровід реалізації і стратегічний ритм"
        lead="Стратегія не завершується разом із сесією. Далі потрібен механізм, у якому конструкція регулярно перевіряється реальністю: портфель гіпотез, моніторинг середовища, перегляд бар’єрів і фокусу."
        aside={
          <div className="border-t border-ink/15 pt-6">
            <p className="text-[0.875rem] leading-relaxed text-slate">
              Мета супроводу — щоб компанія отримала власний механізм стратегічного управління, а
              не постійну залежність від зовнішнього консультанта.
            </p>
            <div className="mt-6">
              <CTA to="/methodology" variant="quiet">
                Ритм у формулі стратегії
              </CTA>
            </div>
          </div>
        }
      />

      <Section tone="paper-2" size="sm">
        <SectionHeader
          eyebrow="Причини"
          title="Чому стратегія зупиняється після сесії"
          lead="Це майже ніколи не питання мотивації команди. Це питання відсутнього механізму."
        />
        <ul className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {WHY_DIES.map((w, i) => (
            <Reveal as="li" key={w.title} delay={i * 55} className="border-t border-ink/12 pt-5">
              <h3 className="text-[1.0625rem] leading-snug text-ink">{w.title}</h3>
              <p className="mt-2.5 max-w-md text-[0.9375rem] leading-relaxed text-ink-80">{w.body}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Стратегічний ритм"
          title="Що саме перевіряється в кожному циклі"
          lead="Ритм — це не календар зустрічей. Це предмет перевірки: середовище, припущення, портфель, бар’єри, фокус і рішення."
        />
        <div className="mt-10">
          <RhythmDiagram />
        </div>
      </Section>

      <Section tone="paper-2">
        <SectionHeader
          eyebrow="Інструменти"
          title="Що допомагаю запустити"
          lead="Інструменти прості за формою. Складність не в них, а в дисципліні регулярного повернення до конструкції."
        />
        <ul className="mt-10 grid gap-px border border-ink/12 bg-ink/12 sm:grid-cols-2 lg:grid-cols-3">
          {INSTRUMENTS.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 45} className="bg-paper-2 p-7">
              <h3 className="text-[1rem] leading-snug text-ink">{item.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-80">{item.body}</p>
            </Reveal>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Placeholder>Заповнювач</Placeholder>
          <span className="text-[0.875rem] text-slate">
            У прототипі дашборди показані описом, без демонстраційного інтерфейсу.
          </span>
        </div>
      </Section>

      <Section tone="ink">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <SectionHeader
              tone="paper"
              eyebrow="Коли потрібна коригуюча сесія"
              title="За подіями, а не за календарем"
            />
          </div>
          <div className="md:col-span-7">
            <p className="max-w-xl text-[1.0625rem] leading-relaxed text-stone">
              Регулярна стратегічна сесія двічі на рік без підстав — це ритуал. Повноцінний
              перегляд потрібен тоді, коли для нього є причина.
            </p>
            <ul className="mt-7 space-y-4">
              {[
                'Суттєво змінилося середовище або поведінка ключових стейкхолдерів.',
                'Спростовано припущення, на якому трималася частина конструкції.',
                'З’явився новий бар’єр, який робить чинний фокус недоречним.',
                'Портфель проєктів реалізовано, а бар’єр залишився.',
              ].map((c) => (
                <li key={c} className="flex gap-4 border-b border-paper/15 pb-4">
                  <span aria-hidden="true" className="mt-3 block h-px w-5 shrink-0 bg-copper" />
                  <span className="text-[1rem] leading-relaxed text-stone">{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section size="sm">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <SectionHeader eyebrow="Межі супроводу" title="Що залишається всередині компанії" />
          </div>
          <div className="md:col-span-7">
            <p className="max-w-xl text-[1rem] leading-relaxed text-ink-80">
              Супровід має завершення. Ознака успішної роботи — коли стратегічний ритм тримається
              без зовнішньої участі: команда сама готує перегляд, сама помічає спростовані
              припущення і сама виносить рішення власнику.
            </p>
            <p className="mt-5 max-w-xl text-[1rem] leading-relaxed text-ink-80">
              Рішення завжди залишаються за компанією. Зовнішня роль — утримувати якість логіки й
              ставити незручні питання, а не керувати реалізацією.
            </p>
          </div>
        </div>
      </Section>

      <ClosingCTA
        title="Обговорити супровід реалізації"
        lead="У розмові важливо зрозуміти, що вже є: чи існує стратегічна конструкція, чи потрібно спершу відновити її логіку."
        primary={{ to: '/contact', label: 'Обговорити задачу' }}
        secondary={{ to: '/diagnostics', label: 'Перевірити стратегію' }}
      />

      <NextSteps
        steps={[
          {
            kind: 'Основне рішення',
            title: 'Стратегічний проєкт',
            description: 'Якщо конструкції ще немає, ритм запускати немає з чого.',
            to: '/solutions/strategic-project',
          },
          {
            kind: 'Перевірка',
            title: 'Перевірка стратегії',
            description: 'Чотири питання про те, чи присутні всі п’ять опор конструкції.',
            to: '/diagnostics',
          },
          {
            kind: 'Матеріали',
            title: 'Що відбувається зі стратегією через півроку',
            description: 'Випуск подкасту про портфель гіпотез і умови коригуючої сесії.',
            to: '/analytics',
          },
        ]}
      />
    </>
  )
}
