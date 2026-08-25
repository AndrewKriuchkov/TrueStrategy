import { Link } from 'react-router-dom'
import { KS_PATH, KS_VIEWBOX } from './ksMonogram'

export function Monogram({ className = 'h-6 w-auto' }: { className?: string }) {
  return (
    <svg
      viewBox={KS_VIEWBOX}
      className={className}
      role="img"
      aria-hidden="true"
      focusable="false"
      fill="currentColor"
    >
      <path d={KS_PATH} />
    </svg>
  )
}

export default function Logo({ tone = 'ink' }: { tone?: 'ink' | 'paper' }) {
  const color = tone === 'paper' ? 'text-paper' : 'text-ink'
  return (
    <Link
      to="/"
      className={`group inline-flex items-baseline gap-2.5 ${color}`}
      aria-label="Kriuchkov Strategy — на головну"
    >
      <Monogram className="h-[1.15rem] w-auto translate-y-[0.12rem] transition-opacity duration-200 group-hover:opacity-70" />
      <span className="flex flex-col leading-none">
        <span className="text-[0.95rem] font-medium tracking-[0.16em] uppercase">
          Kriuchkov
        </span>
        <span
          className={`mt-1 text-[0.7rem] tracking-[0.3em] uppercase ${
            tone === 'paper' ? 'text-stone' : 'text-slate'
          }`}
        >
          Strategy
        </span>
      </span>
    </Link>
  )
}
