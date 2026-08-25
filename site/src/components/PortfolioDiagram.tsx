import Placeholder from './Placeholder'

type Node = { x: number; y: number; label: string; role: string }

/** Демонстраційне поле портфеля: осі, а не декор. Позиції умовні. */
const NODES: Node[] = [
  { x: 0.24, y: 0.72, label: 'Бізнес A', role: 'Основний генератор грошового потоку' },
  { x: 0.68, y: 0.78, label: 'Бізнес B', role: 'Новий етап росту' },
  { x: 0.78, y: 0.32, label: 'Бізнес C', role: 'Ставка з високою невизначеністю' },
  { x: 0.32, y: 0.26, label: 'Бізнес D', role: 'Потребує рішення власника' },
]

export default function PortfolioDiagram() {
  const W = 640
  const H = 420
  const pad = { l: 64, r: 24, t: 24, b: 56 }
  const px = (v: number) => pad.l + v * (W - pad.l - pad.r)
  const py = (v: number) => H - pad.b - v * (H - pad.t - pad.b)

  return (
    <figure>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label="Схема портфеля бізнесів групи: чотири умовні бізнеси розміщені за внеском у стратегію групи та потребою в ресурсах."
      >
        <rect x={pad.l} y={pad.t} width={W - pad.l - pad.r} height={H - pad.t - pad.b} fill="#EEEAE0" />
        <line
          x1={px(0.5)}
          y1={pad.t}
          x2={px(0.5)}
          y2={H - pad.b}
          stroke="#13192B"
          strokeOpacity="0.1"
          strokeDasharray="3 4"
        />
        <line
          x1={pad.l}
          y1={py(0.5)}
          x2={W - pad.r}
          y2={py(0.5)}
          stroke="#13192B"
          strokeOpacity="0.1"
          strokeDasharray="3 4"
        />
        <line x1={pad.l} y1={H - pad.b} x2={W - pad.r} y2={H - pad.b} stroke="#2E5D66" strokeWidth="1" />
        <line x1={pad.l} y1={pad.t} x2={pad.l} y2={H - pad.b} stroke="#2E5D66" strokeWidth="1" />

        {NODES.map((n) => (
          <g key={n.label}>
            <circle cx={px(n.x)} cy={py(n.y)} r="7" fill="#B87333" />
            <text
              x={px(n.x) + 14}
              y={py(n.y) + 1}
              fill="#13192B"
              fontSize="13"
              fontFamily="Inter Variable, Inter, sans-serif"
            >
              {n.label}
            </text>
            <text
              x={px(n.x) + 14}
              y={py(n.y) + 17}
              fill="#586A84"
              fontSize="11"
              fontFamily="Inter Variable, Inter, sans-serif"
            >
              {n.role}
            </text>
          </g>
        ))}

        <text
          x={W - pad.r}
          y={H - 20}
          textAnchor="end"
          fill="#586A84"
          fontSize="11.5"
          fontFamily="Inter Variable, Inter, sans-serif"
        >
          Потреба в капіталі та управлінській увазі →
        </text>
        <text
          x={-pad.t - 8}
          y={16}
          transform="rotate(-90)"
          fill="#586A84"
          fontSize="11.5"
          fontFamily="Inter Variable, Inter, sans-serif"
        >
          Внесок у стратегію групи →
        </text>
      </svg>
      <figcaption className="mt-4 flex flex-wrap items-center gap-3 text-[0.875rem] text-slate">
        <Placeholder>Демонстраційна схема</Placeholder>
        Осі й позиції бізнесів визначаються в роботі з власником і не є універсальною матрицею.
      </figcaption>
    </figure>
  )
}
