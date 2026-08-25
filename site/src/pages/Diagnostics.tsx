import DiagnosticDemo from '../components/DiagnosticDemo'
import NextSteps from '../components/NextSteps'
import PageHero from '../components/PageHero'
import Placeholder from '../components/Placeholder'
import Section from '../components/Section'
import SectionHeader from '../components/SectionHeader'

const CAN = [
  'Показати, яких опор бракує в чинній конструкції.',
  'Дати спільну мову для розмови всередині команди.',
  'Підготувати до змістовної першої розмови.',
]

const CANNOT = [
  'Оцінити якість змісту стратегії.',
  'Замінити діагностику в межах стратегічного проєкту.',
  'Дати рішення, яке можна одразу впроваджувати.',
]

export default function Diagnostics() {
  return (
    <>
      <PageHero
        eyebrow="Діагностика"
        title="Перше дзеркало, а не заміна стратегічної роботи"
        lead="Три короткі інструменти, які допомагають побачити можливі розриви до серйозної розмови. Вони не оцінюють якість стратегії — вони показують, чи присутні опори, без яких конструкція не тримається."
        aside={
          <div className="border-t border-ink/15 pt-6">
            <Placeholder>Демонстраційна логіка</Placeholder>
            <p className="mt-4 text-[0.875rem] leading-relaxed text-slate">
              У прототипі інструменти працюють спрощено: по чотири питання і легкий результат.
              Реальна модель оцінювання визначатиметься окремо.
            </p>
          </div>
        }
      />

      <Section size="sm">
        <div className="grid gap-px border border-ink/12 bg-ink/12 md:grid-cols-2">
          <div className="bg-paper p-7">
            <h2 className="text-[0.6875rem] uppercase tracking-[0.12em] text-accent">
              Що попередня перевірка може дати
            </h2>
            <ul className="mt-5 space-y-3">
              {CAN.map((c) => (
                <li key={c} className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink-80">
                  <span aria-hidden="true" className="mt-2.5 block h-px w-3.5 shrink-0 bg-copper" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-paper p-7">
            <h2 className="text-[0.6875rem] uppercase tracking-[0.12em] text-slate">
              Чого вона дати не може
            </h2>
            <ul className="mt-5 space-y-3">
              {CANNOT.map((c) => (
                <li key={c} className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink-80">
                  <span aria-hidden="true" className="mt-2.5 block h-px w-3.5 shrink-0 bg-slate" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="paper-2" id="tools">
        <SectionHeader
          eyebrow="Інструменти"
          title="Оберіть, що перевіряємо"
          lead="Кожен інструмент — чотири питання і короткий зріз. Результат позначено як демонстраційний і не є оцінкою компанії."
        />
        <div className="mt-10">
          <DiagnosticDemo />
        </div>
      </Section>

      <Section size="sm">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <SectionHeader eyebrow="Що далі" title="Як користуватися результатом" />
          </div>
          <div className="md:col-span-7">
            <p className="max-w-xl text-[1rem] leading-relaxed text-ink-80">
              Результат короткої перевірки корисний як предмет розмови всередині команди: чи
              погоджуються керівники з тим, що саме названо слабкою опорою. Розбіжність у
              відповідях часто інформативніша за сам результат.
            </p>
            <p className="mt-5 max-w-xl text-[1rem] leading-relaxed text-ink-80">
              Далі є два розумні маршрути: перейти до відповідного формату роботи або почати з
              розмови, у якій ситуація описується словами, а не пунктами анкети.
            </p>
          </div>
        </div>
      </Section>

      <NextSteps
        steps={[
          {
            kind: 'Основний крок',
            title: 'Обговорити результат',
            description: 'Коротка розмова про те, що показала перевірка і що з цим робити.',
            to: '/contact',
          },
          {
            kind: 'Ситуації',
            title: 'Знайти свою ситуацію',
            description: 'П’ять типових ситуацій із симптомами і доречними маршрутами.',
            to: '/situations',
          },
          {
            kind: 'Логіка підходу',
            title: 'Методологія',
            description: 'Чому саме ці п’ять опор перевіряються і як вони пов’язані.',
            to: '/methodology',
          },
        ]}
      />
    </>
  )
}
