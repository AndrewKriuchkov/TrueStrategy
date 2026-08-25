import CTA from '../components/CTA'
import NextSteps from '../components/NextSteps'
import PageHero from '../components/PageHero'
import Section from '../components/Section'
import SituationCard from '../components/SituationCard'
import { SITUATIONS } from '../data/situations'

export default function Situations() {
  return (
    <>
      <PageHero
        eyebrow="Ситуації"
        title="З чого це зазвичай починається"
        lead="Більшість стратегічних задач приходять не як запит на формат роботи, а як набір симптомів. Нижче — п’ять ситуацій, у яких власники і керівні команди звертаються найчастіше. Знайдіть ту, що ближча до вашої."
        aside={
          <div className="border-t border-ink/15 pt-6">
            <p className="text-[0.875rem] leading-relaxed text-slate">
              Ситуації не є діагнозом. Вони потрібні, щоб швидше дійти до правильного питання, а не
              щоб одразу обрати послугу.
            </p>
            <div className="mt-6">
              <CTA to="/diagnostics" variant="quiet">
                Перевірити ситуацію
              </CTA>
            </div>
          </div>
        }
      />

      <Section size="sm">
        <div className="mb-2 flex flex-wrap gap-x-6 gap-y-2 border-b border-ink/12 pb-6">
          {SITUATIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="flex items-baseline gap-2 text-[0.875rem] text-slate transition-colors duration-200 hover:text-accent"
            >
              <span className="tabular-nums text-accent">{s.index}</span>
              {s.title}
            </a>
          ))}
        </div>

        <div className="mt-10">
          {SITUATIONS.map((s) => (
            <SituationCard key={s.id} situation={s} />
          ))}
        </div>
      </Section>

      <Section tone="paper-2" size="sm">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="font-serif text-[1.5rem] leading-snug md:text-[1.75rem]">
              Жодна з ситуацій не описує вашу?
            </h2>
          </div>
          <div className="md:col-span-7">
            <p className="max-w-xl text-[1rem] leading-relaxed text-ink-80">
              Це нормально. Стратегічні задачі рідко збігаються з переліком. Опишіть ситуацію
              своїми словами — у першій розмові стане зрозуміло, чи це взагалі стратегічна задача і
              який формат роботи доречний.
            </p>
            <div className="mt-7">
              <CTA to="/contact" variant="secondary">
                Описати свою ситуацію
              </CTA>
            </div>
          </div>
        </div>
      </Section>

      <NextSteps
        steps={[
          {
            kind: 'Основний крок',
            title: 'Порівняти рішення',
            description:
              'П’ять форматів роботи: коли доречний кожен і який управлінський результат дає.',
            to: '/solutions',
          },
          {
            kind: 'Перевірка',
            title: 'Пройти діагностику',
            description:
              'Коротка попередня перевірка стратегії, бізнес-моделі або мислення команди.',
            to: '/diagnostics',
          },
          {
            kind: 'Логіка підходу',
            title: 'Методологія',
            description: 'Чому бар’єр є центральним елементом і як з нього виводиться фокус.',
            to: '/methodology',
          },
        ]}
      />
    </>
  )
}
