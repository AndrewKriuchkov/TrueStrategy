import Accordion from '../../components/Accordion'
import CTA, { ClosingCTA } from '../../components/CTA'
import NextSteps from '../../components/NextSteps'
import PageHero from '../../components/PageHero'
import Reveal from '../../components/Reveal'
import Section from '../../components/Section'
import SectionHeader from '../../components/SectionHeader'

const AUDIENCE = [
  {
    title: 'Керівні команди',
    body: 'Які готуються до стратегічної роботи або вже помітили, що стратегічні обговорення не дають рішень.',
  },
  {
    title: 'Генеральні директори',
    body: 'Яким потрібна спільна логіка рішень у команді, а не лише власне бачення.',
  },
  {
    title: 'Керівники з розвитку людей і навчання',
    body: 'Які відповідають за управлінську якість і готують керівників до складних рішень.',
  },
]

const SUFFERING = [
  'Рішення ухвалюються за симптомом, а не за причиною.',
  'Ризики обговорюються як перелік, а не як сценарії з наслідками.',
  'Ініціативи додаються, але майже ніколи не знімаються.',
  'Аргумент «нам це потрібно» замінює аналіз бар’єра.',
  'Довгі обговорення закінчуються без критерію, за яким рішення вважається ухваленим.',
]

const FORMAT = [
  {
    n: '01',
    title: 'Основний формат: короткий практичний воркшоп',
    body: 'Підготовка керівної команди до стратегічної роботи: спільна мова, робота з реальністю і сценаріями, відділення бар’єра від симптому, вибір фокусу. Формат розрахований на реальні задачі компанії, а не на навчальні кейси.',
    accent: true,
  },
  {
    n: '02',
    title: 'Можливий наступний рівень: довша програма',
    body: 'Якщо потрібна системна робота зі здатністю команди, воркшоп може розгорнутися в програму з кількох модулів і практикою на власних задачах. Це додатковий рівень, а не основний продукт.',
    accent: false,
  },
]

const FAQ = [
  {
    question: 'Це навчання чи робота над задачею компанії?',
    answer:
      'Це робота над управлінською здатністю на матеріалі реальних задач компанії. Формат практичний: команда тренується на власному контексті, а не на абстрактних прикладах.',
  },
  {
    question: 'Чи замінює це стратегічну сесію?',
    answer:
      'Ні. Мета іншa: підготувати команду до якісної стратегічної роботи. Часто це найкращий перший крок перед стратегічним проєктом, якщо обговорення в команді регулярно скочуються в операційні питання.',
  },
  {
    question: 'Скільки людей має бути залучено?',
    answer:
      'Керівна команда цілком. Робота зі здатністю має сенс, коли спільну логіку отримують усі, хто ухвалює або готує стратегічні рішення.',
  },
]

export default function StrategicThinking() {
  return (
    <>
      <PageHero
        breadcrumb={{ label: 'Усі рішення', to: '/solutions' }}
        eyebrow="Управлінська здатність"
        title="Розвиток стратегічного мислення"
        lead="Якість стратегічних рішень обмежена не браком даних, а способом мислення команди. Це робота зі здатністю керівників бачити реальність, працювати з невизначеністю і відрізняти бар’єр від його прояву."
        aside={
          <div className="border-t border-ink/15 pt-6">
            <p className="text-[0.875rem] leading-relaxed text-slate">
              Це не загальний тренінг з менеджменту і не мотиваційний формат. Предмет роботи —
              якість стратегічних рішень конкретної команди.
            </p>
            <div className="mt-6">
              <CTA to="/diagnostics" variant="quiet">
                Діагностика мислення команди
              </CTA>
            </div>
          </div>
        }
      />

      <Section tone="paper-2" size="sm">
        <SectionHeader eyebrow="Для кого" title="Кому це потрібно" />
        <ul className="mt-10 grid gap-px border border-ink/12 bg-ink/12 md:grid-cols-3">
          {AUDIENCE.map((a, i) => (
            <Reveal as="li" key={a.title} delay={i * 55} className="bg-paper-2 p-7">
              <h3 className="text-[1.0625rem] leading-snug text-ink">{a.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-80">{a.body}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <SectionHeader
              eyebrow="Ціна слабкої здатності"
              title="Які рішення страждають першими"
              lead="Слабке стратегічне мислення рідко помітне напряму. Воно проявляється через якість конкретних рішень."
            />
          </div>
          <ul className="md:col-span-7">
            {SUFFERING.map((s, i) => (
              <Reveal as="li" key={s} delay={i * 45} className="flex gap-4 border-b border-ink/12 py-4">
                <span aria-hidden="true" className="mt-3 block h-px w-5 shrink-0 bg-copper" />
                <span className="text-[1rem] leading-relaxed text-ink">{s}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="paper-2">
        <SectionHeader eyebrow="Формати" title="З чого починається робота" />
        <div className="mt-10 space-y-px border border-ink/12 bg-ink/12">
          {FORMAT.map((f) => (
            <Reveal key={f.n} className={f.accent ? 'bg-ink p-8 text-paper md:p-10' : 'bg-paper-2 p-8 md:p-10'}>
              <div className="grid gap-6 md:grid-cols-12">
                <div className="md:col-span-4">
                  <span
                    className={`text-[0.75rem] tabular-nums ${f.accent ? 'text-copper' : 'text-slate'}`}
                  >
                    {f.n}
                  </span>
                  <h3
                    className={`mt-3 font-serif text-[1.375rem] leading-snug ${
                      f.accent ? 'text-paper' : 'text-ink'
                    }`}
                  >
                    {f.title}
                  </h3>
                </div>
                <p
                  className={`text-[1rem] leading-relaxed md:col-span-8 ${
                    f.accent ? 'text-stone' : 'text-ink-80'
                  }`}
                >
                  {f.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-6">
            <SectionHeader
              eyebrow="Зв’язок зі стратегічним проєктом"
              title="Коли це перший крок, а коли — етап усередині проєкту"
            />
            <p className="mt-6 max-w-xl text-[1rem] leading-relaxed text-ink-80">
              Підготовка керівної команди входить у стратегічний проєкт як окремий етап перед
              сесією. Якщо ж головний бар’єр компанії лежить саме у здатності команди мислити
              стратегічно, робота починається з цього напряму і може бути окремим проєктом.
            </p>
            <div className="mt-8">
              <CTA to="/solutions/strategic-project" variant="secondary">
                Стратегічний проєкт
              </CTA>
            </div>
          </div>
          <div className="md:col-span-6">
            <div className="border border-ink/12 bg-paper-2 p-7 md:p-8">
              <h3 className="text-[0.6875rem] uppercase tracking-[0.12em] text-accent">
                Результат для керівної команди
              </h3>
              <ul className="mt-5 space-y-3">
                {[
                  'Спільна мова для стратегічних обговорень.',
                  'Спільні критерії, за якими рішення вважається обґрунтованим.',
                  'Здатність працювати з кількома сценаріями замість одного прогнозу.',
                  'Уміння відділяти бар’єр від симптому і виводити фокус із бар’єра.',
                ].map((r) => (
                  <li key={r} className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink-80">
                    <span aria-hidden="true" className="mt-2.5 block h-px w-3.5 shrink-0 bg-teal" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="paper-2" size="sm">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <SectionHeader eyebrow="Запитання" title="Що уточнюють найчастіше" />
          </div>
          <div className="md:col-span-7">
            <Accordion items={FAQ} />
          </div>
        </div>
      </Section>

      <ClosingCTA
        title="Обговорити підготовку команди"
        lead="У розмові важливо зрозуміти, що саме не працює в стратегічних обговореннях команди сьогодні."
        primary={{ to: '/contact', label: 'Обговорити задачу' }}
        secondary={{ to: '/diagnostics', label: 'Пройти діагностику мислення' }}
      />

      <NextSteps
        steps={[
          {
            kind: 'Перевірка',
            title: 'Діагностика стратегічного мислення',
            description: 'Чотири питання про те, як команда працює з невизначеністю і бар’єрами.',
            to: '/diagnostics',
          },
          {
            kind: 'Логіка підходу',
            title: 'Методологія',
            description: 'Логіка, якою користується команда після роботи над мисленням.',
            to: '/methodology',
          },
          {
            kind: 'Основне рішення',
            title: 'Стратегічний проєкт',
            description: 'Наступний крок, коли команда готова до повноцінної стратегічної роботи.',
            to: '/solutions/strategic-project',
          },
        ]}
      />
    </>
  )
}
