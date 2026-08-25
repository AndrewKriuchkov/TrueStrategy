import { Link } from 'react-router-dom'
import type { ContentItem } from '../data/content'
import Reveal from './Reveal'

export default function ContentCard({ item, index }: { item: ContentItem; index: number }) {
  return (
    <Reveal as="article" delay={index * 55} className="flex h-full flex-col border-b border-ink/12 py-7">
      <div className="flex flex-wrap items-center gap-3 text-[0.6875rem] uppercase tracking-[0.12em]">
        <span className="text-accent">{item.kind}</span>
        <span aria-hidden="true" className="block h-px w-4 bg-ink/20" />
        <span className="text-slate">{item.topic}</span>
      </div>
      <h3 className="mt-4 font-serif text-[1.25rem] leading-snug text-ink">{item.title}</h3>
      <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-ink-80">{item.excerpt}</p>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <span className="text-[0.8125rem] text-slate">{item.meta}</span>
        <Link
          to={item.link.to}
          className="group inline-flex items-center gap-2 text-[0.875rem] text-ink transition-colors duration-200 hover:text-accent"
        >
          {item.link.label}
          <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
            →
          </span>
        </Link>
      </div>
    </Reveal>
  )
}
