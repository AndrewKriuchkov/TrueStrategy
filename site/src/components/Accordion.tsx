import { useId, useState, type ReactNode } from 'react'

export type AccordionItem = {
  question: string
  answer: ReactNode
}

export default function Accordion({
  items,
  tone = 'ink',
}: {
  items: AccordionItem[]
  tone?: 'ink' | 'paper'
}) {
  const [open, setOpen] = useState<number | null>(null)
  const baseId = useId()
  const dark = tone === 'paper'

  return (
    <div className={`border-t ${dark ? 'border-paper/20' : 'border-ink/12'}`}>
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.question} className={`border-b ${dark ? 'border-paper/20' : 'border-ink/12'}`}>
            <h3>
              <button
                type="button"
                className={`flex w-full items-start justify-between gap-6 py-5 text-left transition-colors duration-200 ${
                  dark ? 'text-paper hover:text-copper' : 'text-ink hover:text-accent'
                }`}
                aria-expanded={isOpen}
                aria-controls={`${baseId}-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span className="text-[1.0625rem] leading-snug">{item.question}</span>
                <span
                  aria-hidden="true"
                  className={`mt-1.5 block h-3 w-3 shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-45' : ''
                  }`}
                >
                  <svg viewBox="0 0 12 12" className="h-3 w-3">
                    <path d="M6 0v12M0 6h12" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={`${baseId}-${i}`}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                <div
                  className={`prose-body max-w-2xl pb-6 pr-8 text-[0.9375rem] leading-relaxed ${
                    dark ? 'text-stone' : 'text-ink-80'
                  }`}
                >
                  {typeof item.answer === 'string' ? <p>{item.answer}</p> : item.answer}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
