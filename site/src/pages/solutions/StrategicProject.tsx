import Accordion from '../../components/Accordion'
import CTA, { ClosingCTA } from '../../components/CTA'
import NextSteps from '../../components/NextSteps'
import PageHero from '../../components/PageHero'
import Placeholder from '../../components/Placeholder'
import ProcessDiagram, { type ProcessStage } from '../../components/ProcessDiagram'
import Reveal from '../../components/Reveal'
import Section from '../../components/Section'
import SectionHeader from '../../components/SectionHeader'
import { solutionBySlug } from '../../data/solutions'

const solution = solutionBySlug('strategic-project')

const STAGES: ProcessStage[] = [
  {
    title: 'Розробка стратегії',
    caption:
      'Від чесного опису поточного стану до названих бар’єрів і обраного фокусу зусиль. Стратегічна сесія — сьомий крок, а не перший і не єдиний.',
    steps: [
      { n: 1, title: 'Діагностика поточного стану', note: 'Що працює, що трималося на випадкових факторах.' },
      { n: 2, title: 'Аналіз зовнішнього і внутрішнього середовища' },
      {
        n: 3,
        title: 'Перевірка бізнес-моделі',
        note: 'Чинна модель аналізується як можлива опора або як головний бар’єр.',
        branch: { label: 'Оновлення бізнес-моделі', to: '/solutions/business-model' },
      },
      { n: 4, title: 'Сценарний аналіз', note: 'Кілька версій майбутнього середовища замість одного прогнозу.' },
      { n: 5, title: 'Аналіз стейкхолдерів', note: 'Поведінка ключових сторін у кожному зі сценаріїв.' },
      { n: 6, title: 'Підготовка керівної команди', note: 'Спільна мова і критерії до, а не під час сесії.' },
      { n: 7, title: 'Стратегічна сесія' },
      { n: 8, title: 'Цілі → бар’єри → фокус зусиль', note: 'Центральний перехід усієї роботи.' },
    ],
  },
  {
    title: 'Запуск і реалізація',
    caption:
      'Конструкція переходить у портфель проєктів і в механізм, який тримає її живою при зміні середовища.',
    steps: [
      { n: 9, title: 'Портфель стратегічних проєктів', note: 'Проєкти й гіпотези, пов’язані з бар’єрами і фокусом.' },
      {
        n: 10,
        title: 'Запуск стратегічного ритму',
        note: 'Регулярний перегляд середовища, припущень, портфеля і рішень.',
        branch: { label: 'Супровід реалізації', to: '/solutions/implementation-rhythm' },
      },
    ],
    footnote:
      'Ця стадія не завершується датою. Далі конструкція живе в циклі: середовище, припущення, портфель, бар’єри, фокус, рішення. Саме тут стратегія або починає працювати, або залишається презентацією.',
  },
]

const RESULTS = [
  {
    title: 'Спільна картина майбутньої реальності',
    body: 'Керівна команда працює з кількома сценаріями середовища, а не з одним зручним прогнозом.',
  },
  {
    title: 'Названі бар’єри',
    body: 'Критичні невідповідності між ціллю, середовищем і станом компанії сформульовані явно й узгоджені.',
  },
  {
    title: 'Обраний фокус зусиль',
    body: 'Зрозуміло, куди концентруються ресурси і від чого компанія свідомо відмовляється.',
  },
  {
    title: 'Портфель стратегічних проєктів',
    body: 'Проєкти пов’язані з бар’єрами, а не існують окремим списком ініціатив.',
  },
  {
    title: 'Запущений стратегічний ритм',
    body: 'Є місце, у якому конструкція регулярно перевіряється реальністю і перебудовується.',
  },
]

const FAQ = [
  {
    question: 'Чим це відрізняється від стратегічної сесії?',
    answer:
      'Сесія — один з етапів. До неї відбувається діагностика, аналіз середовища, перевірка бізнес-моделі, сценарна робота і підготовка команди. Після неї — портфель проєктів і запуск ритму. Сесія без цих етапів зазвичай дає узгодження настрою, а не стратегічну конструкцію.',
  },
  {
    question: 'Чи можна почати не з повного проєкту?',
    answer:
      'Так. Якщо головний бар’єр лежить у бізнес-моделі або в здатності команди мислити стратегічно, робота починається саме з цього. Іноді перший крок — коротка діагностика, щоб зрозуміти, про що взагалі йде мова.',
  },
  {
    question: 'Скільки триває робота?',
    answer:
      'Орієнтовно 3–5 місяців на стадію розробки, залежно від масштабу компанії, кількості напрямів і стану вихідних даних. Точні межі визначаються після першої розмови.',
  },
  {
    question: 'Хто має бути залучений з боку компанії?',
    answer:
      'Власник або особа, яка ухвалює стратегічні рішення, і керівна команда. Без суб’єкта, який відповідає за ціль, стратегічна робота залишається вправою.',
  },
  {
    question: 'Що відбувається, якщо під час роботи змінюється середовище?',
    answer:
      'Це нормальна ситуація, і саме тому конструкція будується перевірюваною. Змінені умови означають перегляд припущень і, за потреби, фокусу — а не повернення до початку.',
  },
]

export default function StrategicProject() {
  return (
    <>
      <PageHero
        breadcrumb={{ label: 'Усі рішення', to: '/solutions' }}
        eyebrow="Основне рішення"
        title="Стратегічний проєкт"
        lead="Коли компанії потрібна не чергова зустріч, а цілісна стратегічна конструкція: від чесного бачення майбутньої реальності до портфеля проєктів і ритму, у якому стратегія живе далі."
        aside={
          <div className="border-t border-ink/15 pt-6">
            <dl className="space-y-5 text-[0.9375rem]">
              <div>
                <dt className="text-[0.6875rem] uppercase tracking-[0.12em] text-slate">
                  Орієнтовний горизонт
                </dt>
                <dd className="mt-1.5 text-ink">{solution.horizon} на розробку</dd>
              </div>
              <div>
                <dt className="text-[0.6875rem] uppercase tracking-[0.12em] text-slate">
                  Хто залучений
                </dt>
                <dd className="mt-1.5 text-ink-80">Власник і керівна команда</dd>
              </div>
            </dl>
            <div className="mt-6">
              <CTA to="/contact" variant="quiet">
                Обговорити стратегічну задачу
              </CTA>
            </div>
          </div>
        }
      />

      <Section tone="paper-2" size="sm">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <SectionHeader eyebrow="Коли доречно" title="Ознаки, за яких потрібен саме проєкт" />
          </div>
          <ul className="space-y-5 md:col-span-7">
            {[
              'Керівна команда по-різному описує, куди рухається компанія.',
              'Цілей багато, але немає названого бар’єра, з якого виводиться фокус.',
              'Стара траєкторія росту вичерпується, потрібен новий етап.',
              'Попередні стратегічні сесії не перетворилися на управлінські рішення.',
              'Компанія входить у новий масштаб, ринок або структуру бізнесу.',
            ].map((item, i) => (
              <Reveal as="li" key={item} delay={i * 50} className="flex gap-4 border-b border-ink/12 pb-5">
                <span aria-hidden="true" className="mt-3 block h-px w-5 shrink-0 bg-copper" />
                <span className="text-[1rem] leading-relaxed text-ink">{item}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Результат"
          title="Що компанія отримує на виході"
          lead="Результат вимірюється не обсягом документа, а тим, чи може команда після роботи пояснити свої рішення й перевіряти їх у часі."
        />
        <ul className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {RESULTS.map((r, i) => (
            <Reveal as="li" key={r.title} delay={i * 50} className="border-t border-ink/12 pt-5">
              <h3 className="text-[1.0625rem] leading-snug text-ink">{r.title}</h3>
              <p className="mt-2.5 max-w-md text-[0.9375rem] leading-relaxed text-ink-80">{r.body}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="paper-2">
        <SectionHeader
          eyebrow="Процес"
          title="Дві стадії однієї роботи"
          lead="Розробка і реалізація не є окремими продуктами. Стратегія, яка завершується на восьмому кроці, залишається презентацією."
        />
        <div className="mt-12">
          <ProcessDiagram stages={STAGES} />
        </div>
      </Section>

      <Section tone="ink">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <SectionHeader
              tone="paper"
              eyebrow="Бізнес-модель усередині проєкту"
              title="Модель перевіряється на старті, а не наприкінці"
            />
          </div>
          <div className="md:col-span-7">
            <p className="max-w-xl text-[1.0625rem] leading-relaxed text-stone">
              Чинна бізнес-модель аналізується як можлива опора майбутньої стратегії або як її
              головний бар’єр. Це третій крок процесу, і він змінює все подальше.
            </p>
            <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-stone">
              Якщо модель витримує майбутні сценарії, стратегія розробляється під чинний двигун
              бізнесу. Якщо саме модель є бар’єром, робота зміщується в її оновлення або
              перебудову — і стратегія будується вже під нову логіку.
            </p>
            <div className="mt-8">
              <CTA to="/solutions/business-model" variant="on-dark">
                Оновлення бізнес-моделі
              </CTA>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <SectionHeader eyebrow="Запитання" title="Що зазвичай уточнюють до початку" />
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Placeholder>Заповнювач</Placeholder>
              <span className="text-[0.875rem] text-slate">
                Докази і приклади наведені в узагальненому вигляді.
              </span>
            </div>
          </div>
          <div className="md:col-span-7">
            <Accordion items={FAQ} />
          </div>
        </div>
      </Section>

      <ClosingCTA
        title="Обговорити стратегічну задачу"
        lead="Перша розмова потрібна, щоб зрозуміти масштаб задачі й чесно сказати, чи потрібен повний проєкт, чи достатньо іншого формату."
        primary={{ to: '/contact', label: 'Обговорити стратегічну задачу' }}
        secondary={{ to: '/methodology', label: 'Спочатку методологія' }}
      />

      <NextSteps
        steps={[
          {
            kind: 'Пов’язане рішення',
            title: 'Стратегія групи компаній',
            description: 'Якщо мова про кілька бізнесів одного власника, а не про одну компанію.',
            to: '/solutions/group-strategy',
          },
          {
            kind: 'Перевірка',
            title: 'Перевірка стратегії',
            description: 'Коротка діагностика: які з п’яти опор уже присутні, а яких бракує.',
            to: '/diagnostics',
          },
          {
            kind: 'Докази',
            title: 'Кейси і клієнти',
            description: 'Узагальнені приклади стратегічних проєктів і управлінських змін.',
            to: '/cases',
          },
        ]}
      />
    </>
  )
}
