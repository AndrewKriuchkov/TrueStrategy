import { ClosingCTA } from '../components/CTA'
import NextSteps from '../components/NextSteps'
import PageHero from '../components/PageHero'
import Placeholder from '../components/Placeholder'
import Reveal from '../components/Reveal'
import Section from '../components/Section'
import SectionHeader from '../components/SectionHeader'

const WORKS_ON = [
  {
    title: 'Стратегія',
    body: 'Стратегічні проєкти для компаній і груп: від бачення майбутньої реальності до портфеля проєктів і ритму реалізації.',
  },
  {
    title: 'Бізнес-моделі',
    body: 'Перевірка чинної моделі як опори або бар’єра майбутньої стратегії; оновлення, перебудова або нова конструкція.',
  },
  {
    title: 'Стратегічне мислення',
    body: 'Робота зі здатністю керівних команд ухвалювати стратегічні рішення в умовах невизначеності.',
  },
  {
    title: 'Дослідження і методологія',
    body: 'Формула стратегії, сценарна робота, портфель гіпотез, роль ШІ у стратегуванні.',
  },
]

const PRINCIPLES = [
  'Починати з чесного опису реальності, навіть якщо він незручний.',
  'Не вести команду до згоди заради згоди.',
  'Називати припущення припущеннями.',
  'Виводити фокус із бар’єра, а не з переліку бажань.',
  'Залишати компанії механізм, а не залежність від консультанта.',
]

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="Про Андрія"
        title="Незалежний стратег, дослідник і методолог"
        lead="Андрій Крючков працює з власниками, генеральними директорами, радами і керівними командами середнього та середньо-великого українського бізнесу — компаній, які не перебувають у стані виживання, але відчувають, що стара логіка розвитку може перестати працювати."
        aside={
          <div className="border-t border-ink/15 pt-6">
            <Placeholder>Фото і біографія</Placeholder>
            <p className="mt-4 text-[0.875rem] leading-relaxed text-slate">
              Портрет, професійний шлях, перелік виступів і публікацій додаються після узгодження.
              У прототипі вони не вигадуються.
            </p>
          </div>
        }
      />

      <Section size="sm">
        <SectionHeader eyebrow="Напрями роботи" title="Над чим Андрій працює" />
        <ul className="mt-10 grid gap-px border border-ink/12 bg-ink/12 sm:grid-cols-2">
          {WORKS_ON.map((w, i) => (
            <Reveal as="li" key={w.title} delay={i * 55} className="bg-paper p-7">
              <h3 className="text-[1.0625rem] text-ink">{w.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-80">{w.body}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="ink">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <SectionHeader tone="paper" eyebrow="Спосіб роботи" title="Як Андрій мислить і працює" />
          </div>
          <div className="md:col-span-7">
            <p className="max-w-xl font-serif text-[1.375rem] leading-snug text-paper">
              Стратегія народжується з бар’єра. Тому робота починається не з переліку цілей, а з
              питання, що саме не дає їх досягти.
            </p>
            <ul className="mt-9 space-y-4">
              {PRINCIPLES.map((p) => (
                <li key={p} className="flex gap-4 border-b border-paper/15 pb-4">
                  <span aria-hidden="true" className="mt-3 block h-px w-5 shrink-0 bg-copper" />
                  <span className="text-[1rem] leading-relaxed text-stone">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <SectionHeader
              eyebrow="Позиція"
              title="Експерт зі стратегування, а не фасилітатор"
            />
          </div>
          <div className="md:col-span-7">
            <p className="max-w-xl text-[1rem] leading-relaxed text-ink-80">
              Фасилітація — потрібна професія. Вона відповідає за якість процесу обговорення і за
              те, щоб група дійшла спільного рішення. У багатьох задачах цього достатньо.
            </p>
            <p className="mt-5 max-w-xl text-[1rem] leading-relaxed text-ink-80">
              Стратегічна робота ставить інше питання: чи витримує логіка рішення зіткнення з
              майбутньою реальністю. Тут потрібен не нейтральний ведучий, а людина, яка має власну
              позицію щодо якості конструкції та готова її аргументувати.
            </p>
            <p className="mt-5 max-w-xl text-[1rem] leading-relaxed text-ink-80">
              Тому Андрій не описує себе як ведучого стратегічних сесій. Сесія — один з
              інструментів у ширшій роботі.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="paper-2" size="sm">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <SectionHeader eyebrow="Досвід і довіра" title="Публічні матеріали" />
          </div>
          <div className="md:col-span-7">
            <div className="border border-dashed border-ink/25 bg-paper p-7">
              <Placeholder>Розділ очікує реальних даних</Placeholder>
              <p className="mt-4 text-[1rem] leading-relaxed text-ink-80">
                Тут будуть подкаст, публікації, виступи й досвід у конкретних цифрах і назвах.
                У прототипі показано лише структуру: перелік каналів, у яких видно спосіб мислення
                Андрія до першої розмови.
              </p>
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem] text-slate">
                {['Подкаст', 'Аналітичні статті', 'Виступи', 'LinkedIn', 'YouTube'].map((c) => (
                  <li key={c} className="flex items-center gap-2.5">
                    <span aria-hidden="true" className="block h-1.5 w-1.5 bg-stone" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <ClosingCTA
        title="Почнемо з розмови на рівних"
        lead="Перша розмова не є презентацією послуг. Це спроба разом зрозуміти, у чому справжня задача і чи потрібна тут зовнішня участь узагалі."
        primary={{ to: '/contact', label: 'Обговорити задачу' }}
        secondary={{ to: '/analytics', label: 'Спочатку подивитися матеріали' }}
      />

      <NextSteps
        steps={[
          {
            kind: 'Логіка підходу',
            title: 'Методологія',
            description: 'П’ять умов, на яких тримається вся робота.',
            to: '/methodology',
          },
          {
            kind: 'Рішення',
            title: 'Формати роботи',
            description: 'Що саме можна замовити і чим формати відрізняються.',
            to: '/solutions',
          },
          {
            kind: 'Матеріали',
            title: 'Аналітика і подкаст',
            description: 'Спосіб мислення в текстах і розмовах.',
            to: '/analytics',
          },
        ]}
      />
    </>
  )
}
