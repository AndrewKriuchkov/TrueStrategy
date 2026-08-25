import { useState } from 'react'
import CaseCard from '../components/CaseCard'
import NextSteps from '../components/NextSteps'
import PageHero from '../components/PageHero'
import Placeholder from '../components/Placeholder'
import Section from '../components/Section'
import { CASES, CASE_CATEGORIES, type CaseCategory } from '../data/cases'

export default function Cases() {
  const [filter, setFilter] = useState<CaseCategory | 'all'>('all')
  const items = filter === 'all' ? CASES : CASES.filter((c) => c.category === filter)

  return (
    <>
      <PageHero
        eyebrow="Кейси і клієнти"
        title="Приклади за схемою: контекст → бар’єр → робота → рішення"
        lead="Стратегічна робота власників і топкоманд рідко може бути описана публічно в деталях. Тому приклади подаються узагальнено: важлива логіка розриву і управлінська зміна, а не назви компаній."
        aside={
          <div className="border-t border-ink/15 pt-6">
            <h2 className="text-[0.6875rem] uppercase tracking-[0.12em] text-accent">
              Конфіденційність
            </h2>
            <p className="mt-4 text-[0.875rem] leading-relaxed text-slate">
              Назви компаній, показники і відгуки не публікуються без прямої згоди. У цьому
              прототипі вони не наводяться взагалі: у вихідних матеріалах їх немає, а вигадувати
              докази не можна.
            </p>
            <div className="mt-5">
              <Placeholder>Заповнювач</Placeholder>
            </div>
          </div>
        }
      />

      <Section size="sm">
        <div className="flex flex-wrap items-center gap-2 border-b border-ink/12 pb-6">
          <span className="mr-2 text-[0.6875rem] uppercase tracking-[0.12em] text-slate">
            Фільтр
          </span>
          {(['all', ...CASE_CATEGORIES] as const).map((c) => {
            const active = filter === c
            return (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c as CaseCategory | 'all')}
                aria-pressed={active}
                className={`border px-3.5 py-1.5 text-[0.875rem] transition-colors duration-200 ${
                  active
                    ? 'border-ink bg-ink text-paper'
                    : 'border-ink/20 text-ink-80 hover:border-ink hover:text-ink'
                }`}
              >
                {c === 'all' ? 'Усі' : c}
              </button>
            )
          })}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {items.map((item, i) => (
            <CaseCard key={item.id} item={item} index={i} />
          ))}
        </div>

        {items.length === 0 && (
          <p className="mt-10 text-[0.9375rem] text-slate">
            У цій категорії поки немає прикладів.
          </p>
        )}
      </Section>

      <Section tone="paper-2" size="sm">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <h2 className="font-serif text-[1.5rem] leading-snug md:text-[1.75rem]">
              Клієнти і рекомендації
            </h2>
          </div>
          <div className="md:col-span-7">
            <div className="border border-dashed border-ink/25 bg-paper p-7">
              <Placeholder>Розділ очікує реальних даних</Placeholder>
              <p className="mt-4 text-[1rem] leading-relaxed text-ink-80">
                Тут розміститься перелік клієнтів і рекомендації — у тому обсязі, який дозволяють
                домовленості про конфіденційність. У прототипі логотипи, назви й цитати не
                створюються.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <NextSteps
        steps={[
          {
            kind: 'Основний крок',
            title: 'Обговорити задачу',
            description: 'Розмова про вашу ситуацію, а не про чужі приклади.',
            to: '/contact',
          },
          {
            kind: 'Рішення',
            title: 'Порівняти формати роботи',
            description: 'Коли доречний кожен формат і який результат він дає.',
            to: '/solutions',
          },
          {
            kind: 'Логіка підходу',
            title: 'Методологія',
            description: 'Логіка, яка стоїть за кожним із наведених прикладів.',
            to: '/methodology',
          },
        ]}
      />
    </>
  )
}
