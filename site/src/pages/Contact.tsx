import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Placeholder from '../components/Placeholder'
import Section from '../components/Section'

const FIELD =
  'mt-2 w-full border border-ink/20 bg-paper px-4 py-3 text-[1rem] text-ink transition-colors duration-200 placeholder:text-slate/70 focus:border-copper focus:outline-none'

const LABEL = 'block text-[0.8125rem] uppercase tracking-[0.1em] text-slate'

const AFTER = [
  'Відповідь протягом одного–двох робочих днів.',
  'Коротка розмова на 30–40 хвилин, щоб зрозуміти ситуацію.',
  'Чесна відповідь про те, який формат роботи доречний — або що зовнішня участь тут не потрібна.',
]

const CHANNELS = ['Email', 'Телефон', 'LinkedIn']

export default function Contact() {
  const navigate = useNavigate()
  const [channel, setChannel] = useState('Email')

  // Прототип: жодного бекенду, лише локальний перехід на сторінку підтвердження.
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    navigate('/thank-you')
  }

  return (
    <>
      <PageHero
        eyebrow="Контакт"
        title="Обговорити задачу"
        lead="Не потрібно готувати бриф чи формулювати запит у термінах послуги. Достатньо кількох речень про ситуацію — решту з’ясуємо в розмові."
      />

      <Section size="sm">
        <div className="grid gap-12 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-7">
            <form onSubmit={handleSubmit} noValidate={false}>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className={LABEL} htmlFor="name">
                    Ім’я
                  </label>
                  <input id="name" name="name" type="text" required className={FIELD} autoComplete="name" />
                </div>
                <div>
                  <label className={LABEL} htmlFor="role">
                    Роль
                  </label>
                  <input
                    id="role"
                    name="role"
                    type="text"
                    className={FIELD}
                    placeholder="Власник, CEO, HRD…"
                  />
                </div>
              </div>

              <div className="mt-6">
                <label className={LABEL} htmlFor="company">
                  Компанія
                </label>
                <input id="company" name="company" type="text" className={FIELD} autoComplete="organization" />
              </div>

              <div className="mt-6">
                <label className={LABEL} htmlFor="situation">
                  Коротко про ситуацію
                </label>
                <textarea
                  id="situation"
                  name="situation"
                  rows={5}
                  className={`${FIELD} resize-y`}
                  placeholder="Що відбувається і що зараз здається головною складністю"
                />
              </div>

              <div className="mt-6">
                <label className={LABEL} htmlFor="contact">
                  Email або телефон
                </label>
                <input id="contact" name="contact" type="text" required className={FIELD} />
              </div>

              <fieldset className="mt-7">
                <legend className={LABEL}>Зручний спосіб зв’язку</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {CHANNELS.map((c) => (
                    <label
                      key={c}
                      className={`cursor-pointer border px-4 py-2 text-[0.9375rem] transition-colors duration-200 ${
                        channel === c
                          ? 'border-ink bg-ink text-paper'
                          : 'border-ink/20 text-ink-80 hover:border-ink'
                      }`}
                    >
                      <input
                        type="radio"
                        name="channel"
                        value={c}
                        checked={channel === c}
                        onChange={() => setChannel(c)}
                        className="sr-only"
                      />
                      {c}
                    </label>
                  ))}
                </div>
              </fieldset>

              <button
                type="submit"
                className="mt-9 inline-flex items-center gap-2.5 border border-ink bg-ink px-7 py-3.5 text-paper transition-colors duration-200 hover:border-accent hover:bg-accent"
              >
                Надіслати
                <span aria-hidden="true">→</span>
              </button>

              <p className="mt-5 text-[0.8125rem] leading-relaxed text-slate">
                Прототип: форма нічого не надсилає й нічого не зберігає. Після натискання
                відкриється сторінка підтвердження.
              </p>
            </form>
          </div>

          <aside className="md:col-span-5">
            <div className="border-t border-ink/15 pt-6">
              <h2 className="text-[0.6875rem] uppercase tracking-[0.12em] text-accent">
                Що буде після відправки
              </h2>
              <ol className="mt-5 space-y-4">
                {AFTER.map((a, i) => (
                  <li key={a} className="flex gap-4">
                    <span className="mt-0.5 text-[0.75rem] tabular-nums text-slate">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[0.9375rem] leading-relaxed text-ink-80">{a}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-10 border-t border-ink/15 pt-6">
              <h2 className="text-[0.6875rem] uppercase tracking-[0.12em] text-slate">
                Інші способи зв’язку
              </h2>
              <div className="mt-4">
                <Placeholder>Контакти будуть додані</Placeholder>
              </div>
              <ul className="mt-4 space-y-2 text-[0.9375rem] text-ink-80">
                {['Email', 'Телефон', 'LinkedIn', 'Подкаст'].map((c) => (
                  <li key={c} className="flex items-center gap-3">
                    <span aria-hidden="true" className="block h-px w-4 bg-stone" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 border-t border-ink/15 pt-6">
              <h2 className="text-[0.6875rem] uppercase tracking-[0.12em] text-slate">
                Конфіденційність
              </h2>
              <p className="mt-4 text-[0.875rem] leading-relaxed text-slate">
                Інформація про ситуацію компанії не передається третім сторонам і не
                використовується в публічних матеріалах без окремої згоди.
              </p>
            </div>
          </aside>
        </div>
      </Section>
    </>
  )
}
