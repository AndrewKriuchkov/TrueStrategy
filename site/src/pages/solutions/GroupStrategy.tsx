import CTA, { ClosingCTA } from '../../components/CTA'
import LayerDiagram from '../../components/LayerDiagram'
import NextSteps from '../../components/NextSteps'
import PageHero from '../../components/PageHero'
import PortfolioDiagram from '../../components/PortfolioDiagram'
import Reveal from '../../components/Reveal'
import Section from '../../components/Section'
import SectionHeader from '../../components/SectionHeader'

const WHEN = [
  'Власник керує кількома бізнесами з різними траєкторіями розвитку.',
  'Група входить у новий етап: масштаб, ринок або зміна структури.',
  'Бізнеси конкурують за той самий капітал і управлінську увагу.',
  'Роль керуючої компанії або корпоративного центру нечітка.',
  'Синергії існують у теорії, але не перетворюються на стратегічну перевагу.',
  'Групі потрібна спільна логіка при збереженні автономії бізнесів.',
]

const ROLES = [
  {
    title: 'Роль власника і співвласників',
    points: [
      'Визначає, навіщо ці бізнеси існують разом.',
      'Ухвалює рішення про розподіл капіталу між напрямами.',
      'Задає межу між тим, що вирішується на рівні групи, і тим, що залишається бізнесам.',
    ],
  },
  {
    title: 'Роль корпоративного центру',
    points: [
      'Утримує портфельну логіку і стратегічні пріоритети групи.',
      'Розвиває спільні спроможності, які окремий бізнес не витягне сам.',
      'Відповідає за те, щоб синергії були керованими, а не декларативними.',
    ],
  },
]

const RESULT = [
  'Чому саме ці бізнеси належать одній групі.',
  'Де група створює додаткову цінність порівняно з окремими бізнесами.',
  'Куди концентруються капітал і управлінська увага.',
  'Що залишається на рівні бізнесу.',
  'Що керується на рівні групи.',
  'Як стратегія групи узгоджується зі стратегіями окремих бізнесів.',
]

export default function GroupStrategy() {
  return (
    <>
      <PageHero
        breadcrumb={{ label: 'Усі рішення', to: '/solutions' }}
        eyebrow="Спеціальна конфігурація"
        title="Стратегія групи компаній"
        lead="Стратегія групи не є сумою стратегій окремих бізнесів. Це окремий управлінський рівень: логіка портфеля, розподіл ресурсів, спільні спроможності й межа автономії кожного бізнесу."
        aside={
          <div className="border-t border-ink/15 pt-6">
            <p className="text-[0.875rem] leading-relaxed text-slate">
              Для власників, співвласників, рад і керівних команд груп, холдингів і компаній з
              кількома бізнес-напрямами.
            </p>
            <div className="mt-6">
              <CTA to="/contact" variant="quiet">
                Обговорити задачу групи
              </CTA>
            </div>
          </div>
        }
      />

      <Section tone="paper-2" size="sm">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <SectionHeader eyebrow="Коли це потрібно" title="Ознаки задачі рівня групи" />
          </div>
          <ul className="grid gap-x-10 gap-y-4 md:col-span-7">
            {WHEN.map((w, i) => (
              <Reveal as="li" key={w} delay={i * 40} className="flex gap-4 border-b border-ink/12 pb-4">
                <span aria-hidden="true" className="mt-3 block h-px w-5 shrink-0 bg-copper" />
                <span className="text-[1rem] leading-relaxed text-ink">{w}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Два рівні"
          title="Стратегія групи і стратегії окремих бізнесів"
          lead="Найчастіша помилка — вважати, що стратегія групи є узагальненням стратегій бізнесів. Насправді це різні предмети рішення, і плутанина між ними створює конфлікти за ресурси."
        />
        <div className="mt-12">
          <LayerDiagram />
        </div>
      </Section>

      <Section tone="paper-2">
        <SectionHeader eyebrow="Ролі" title="Хто що вирішує" />
        <div className="mt-10 grid gap-px border border-ink/12 bg-ink/12 md:grid-cols-2">
          {ROLES.map((role) => (
            <Reveal key={role.title} className="bg-paper-2 p-7 md:p-8">
              <h3 className="font-serif text-[1.25rem] leading-snug">{role.title}</h3>
              <ul className="mt-5 space-y-3">
                {role.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink-80">
                    <span aria-hidden="true" className="mt-2.5 block h-px w-3.5 shrink-0 bg-teal" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Портфель"
              title="Бізнеси як портфель, а не як перелік"
              lead="Кожен бізнес має стратегічну роль у групі. Без цієї ролі рішення про інвестиції ухвалюються ситуативно, а бізнеси конкурують за увагу власника."
            />
            <div className="mt-8 border-t border-ink/12 pt-6">
              <p className="text-[0.6875rem] uppercase tracking-[0.12em] text-slate">
                Синергії і конфлікти
              </p>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-80">
                Синергія стає стратегічною перевагою лише тоді, коли хтось відповідає за її
                реалізацію. Інакше вона залишається аргументом на слайді, а на практиці бізнеси
                конкурують за спільні ресурси.
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <PortfolioDiagram />
          </div>
        </div>
      </Section>

      <Section tone="ink">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <SectionHeader
              tone="paper"
              eyebrow="Зв’язок зі стратегічним проєктом"
              title="Це не окрема методологія"
            />
          </div>
          <div className="md:col-span-7">
            <p className="max-w-xl text-[1.0625rem] leading-relaxed text-stone">
              Стратегія групи використовує ту саму логіку: реальність, ціль, бар’єри, фокус зусиль
              і ритм. Різниця в тому, що суб’єктом стратегії є не одна компанія, а система з
              кількох бізнесів і власник, який ухвалює рішення про їхні межі та ресурси.
            </p>
            <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-stone">
              Робота може бути окремим стратегічним проєктом рівня групи або спеціальною
              конфігурацією проєкту, у якій частина етапів виконується на рівні групи, а частина —
              на рівні окремих бізнесів.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <CTA to="/solutions/strategic-project" variant="on-dark">
                Стратегічний проєкт
              </CTA>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="paper-2" size="sm">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <SectionHeader eyebrow="Результат" title="Цілісна стратегічна логіка групи" />
          </div>
          <ul className="grid gap-3 md:col-span-7">
            {RESULT.map((r, i) => (
              <Reveal as="li" key={r} delay={i * 40} className="flex gap-4 border-b border-ink/12 pb-3">
                <span aria-hidden="true" className="mt-3 block h-px w-5 shrink-0 bg-copper" />
                <span className="text-[1rem] leading-relaxed text-ink">{r}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      <ClosingCTA
        title="Обговорити задачу групи компаній"
        lead="У першій розмові важливо зрозуміти структуру групи, роль власника і те, які рішення сьогодні ухвалюються на якому рівні."
        primary={{ to: '/contact', label: 'Обговорити задачу групи компаній' }}
        secondary={{ to: '/methodology', label: 'Методологія' }}
      />

      <NextSteps
        steps={[
          {
            kind: 'Основне рішення',
            title: 'Стратегічний проєкт',
            description: 'Повний цикл роботи, на якому будується конфігурація для групи.',
            to: '/solutions/strategic-project',
          },
          {
            kind: 'Логіка підходу',
            title: 'Методологія',
            description: 'П’ять умов стратегічної конструкції незалежно від масштабу суб’єкта.',
            to: '/methodology',
          },
          {
            kind: 'Докази',
            title: 'Кейси і клієнти',
            description: 'Узагальнений приклад роботи з групою кількох бізнесів.',
            to: '/cases',
          },
        ]}
      />
    </>
  )
}
