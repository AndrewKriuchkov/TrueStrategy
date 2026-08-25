export type NavItem = {
  label: string
  to: string
  children?: { label: string; to: string; note?: string }[]
}

export const SOLUTION_LINKS = [
  {
    label: 'Стратегічний проєкт',
    to: '/solutions/strategic-project',
    note: 'Основне рішення',
  },
  { label: 'Стратегія групи компаній', to: '/solutions/group-strategy' },
  { label: 'Оновлення бізнес-моделі', to: '/solutions/business-model' },
  { label: 'Розвиток стратегічного мислення', to: '/solutions/strategic-thinking' },
  { label: 'Супровід реалізації і стратегічний ритм', to: '/solutions/implementation-rhythm' },
]

export const NAV: NavItem[] = [
  { label: 'Ситуації', to: '/situations' },
  { label: 'Рішення', to: '/solutions', children: SOLUTION_LINKS },
  { label: 'Діагностика', to: '/diagnostics' },
  { label: 'Методологія', to: '/methodology' },
  {
    label: 'Матеріали',
    to: '/analytics',
    children: [
      { label: 'Кейси і клієнти', to: '/cases' },
      { label: 'Аналітика і подкаст', to: '/analytics' },
    ],
  },
  { label: 'Про Андрія', to: '/about' },
]

export const CTA_LABEL = 'Обговорити задачу'
export const CTA_TO = '/contact'
