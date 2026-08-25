import { useState } from 'react'
import { Link } from 'react-router-dom'
import ContentCard from '../components/ContentCard'
import NextSteps from '../components/NextSteps'
import PageHero from '../components/PageHero'
import Placeholder from '../components/Placeholder'
import Section from '../components/Section'
import { CONTENT, CONTENT_TOPICS, type ContentTopic } from '../data/content'

export default function Analytics() {
  const [topic, setTopic] = useState<ContentTopic | 'all'>('all')
  const featured = CONTENT.find((c) => c.featured) ?? CONTENT[0]
  const list = CONTENT.filter((c) => c.id !== featured.id)
  const items = topic === 'all' ? list : list.filter((c) => c.topic === topic)

  return (
    <>
      <PageHero
        eyebrow="Аналітика і подкаст"
        title="Один архів мислення"
        lead="Статті, аналітичні нотатки й випуски подкасту зібрані в одному місці. Матеріали показують спосіб мислення до того, як у компанії дозріє конкретний запит."
        aside={
          <div className="border-t border-ink/15 pt-6">
            <Placeholder>Демонстраційні матеріали</Placeholder>
            <p className="mt-4 text-[0.875rem] leading-relaxed text-slate">
              Теми відповідають контентним напрямам з брендбуку. Тексти, тривалість випусків і
              посилання у прототипі умовні.
            </p>
          </div>
        }
      />

      <Section size="sm">
        <article className="border border-ink/12 bg-paper-2 p-8 md:p-10">
          <div className="grid gap-8 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-8">
              <div className="flex flex-wrap items-center gap-3 text-[0.6875rem] uppercase tracking-[0.12em]">
                <span className="text-accent">{featured.kind}</span>
                <span aria-hidden="true" className="block h-px w-4 bg-ink/20" />
                <span className="text-slate">{featured.topic}</span>
              </div>
              <h2 className="mt-5 font-serif text-[1.75rem] leading-snug md:text-[2.125rem]">
                {featured.title}
              </h2>
              <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-ink-80">
                {featured.excerpt}
              </p>
            </div>
            <div className="flex flex-col justify-between gap-6 border-t border-ink/12 pt-6 md:col-span-4 md:border-l md:border-t-0 md:pl-10 md:pt-0">
              <p className="text-[0.875rem] text-slate">{featured.meta}</p>
              <Link
                to={featured.link.to}
                className="group inline-flex items-center gap-2 border-b border-copper pb-1 text-[0.9375rem] text-ink transition-colors duration-200 hover:text-accent"
              >
                {featured.link.label}
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>
        </article>
      </Section>

      <Section tone="paper-2">
        <div className="flex flex-wrap items-center gap-2 border-b border-ink/12 pb-6">
          <span className="mr-2 text-[0.6875rem] uppercase tracking-[0.12em] text-slate">Теми</span>
          {(['all', ...CONTENT_TOPICS] as const).map((t) => {
            const active = topic === t
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTopic(t as ContentTopic | 'all')}
                aria-pressed={active}
                className={`border px-3.5 py-1.5 text-[0.875rem] transition-colors duration-200 ${
                  active
                    ? 'border-ink bg-ink text-paper'
                    : 'border-ink/20 text-ink-80 hover:border-ink hover:text-ink'
                }`}
              >
                {t === 'all' ? 'Усі' : t}
              </button>
            )
          })}
        </div>

        <div className="mt-4 grid gap-x-12 md:grid-cols-2">
          {items.map((item, i) => (
            <ContentCard key={item.id} item={item} index={i} />
          ))}
        </div>

        {items.length === 0 && (
          <p className="mt-10 text-[0.9375rem] text-slate">
            У цій темі поки немає матеріалів. Оберіть іншу тему або перегляньте всі.
          </p>
        )}
      </Section>

      <NextSteps
        steps={[
          {
            kind: 'Логіка підходу',
            title: 'Методологія',
            description: 'Канонічний опис формули стратегії та її п’яти елементів.',
            to: '/methodology',
          },
          {
            kind: 'Перевірка',
            title: 'Діагностика',
            description: 'Коротка перевірка стратегії, бізнес-моделі або мислення команди.',
            to: '/diagnostics',
          },
          {
            kind: 'Основний крок',
            title: 'Обговорити задачу',
            description: 'Якщо матеріал збігся з вашою ситуацією — почніть з розмови.',
            to: '/contact',
          },
        ]}
      />
    </>
  )
}
