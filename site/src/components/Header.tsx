import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo'
import { CTA_LABEL, CTA_TO, NAV } from '../data/nav'

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={`h-2.5 w-2.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
      aria-hidden="true"
    >
      <path d="M2 4.25 6 8.25 10 4.25" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

export default function Header() {
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const location = useLocation()

  useEffect(() => {
    setOpenMenu(null)
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null)
        setMobileOpen(false)
      }
    }
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative whitespace-nowrap py-2 text-[0.875rem] transition-colors duration-200 xl:text-[0.9375rem] ${
      isActive ? 'text-ink' : 'text-slate hover:text-ink'
    }`

  return (
    <>
      <header
        className={`sticky top-0 z-50 bg-paper/92 backdrop-blur-[6px] transition-shadow duration-300 ${
          scrolled ? 'border-b border-ink/10' : 'border-b border-transparent'
        }`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-ink focus:px-3 focus:py-2 focus:text-sm focus:text-paper"
        >
          Перейти до змісту
        </a>

        <div className="shell flex h-[4.5rem] items-center justify-between gap-6 md:h-[5rem]">
          <Logo />

          <nav ref={navRef} className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="Основна навігація">
            {NAV.map((item) =>
              item.children ? (
                <div key={item.label} className="relative">
                  <button
                    type="button"
                    className={`flex items-center gap-1.5 whitespace-nowrap py-2 text-[0.875rem] transition-colors duration-200 xl:text-[0.9375rem] ${
                      openMenu === item.label ||
                      item.children.some((c) => location.pathname === c.to) ||
                      location.pathname === item.to
                        ? 'text-ink'
                        : 'text-slate hover:text-ink'
                    }`}
                    aria-expanded={openMenu === item.label}
                    aria-haspopup="true"
                    onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}
                  >
                    {item.label}
                    <Chevron open={openMenu === item.label} />
                  </button>

                  {openMenu === item.label && (
                    <div className="absolute left-[-1rem] top-full w-[22rem] border border-ink/10 bg-paper p-2 shadow-[0_18px_50px_-24px_rgba(19,25,43,0.45)]">
                      {item.label === 'Рішення' && (
                        <Link
                          to="/solutions"
                          className="block px-4 pb-2 pt-3 text-[0.7rem] uppercase tracking-[0.14em] text-slate hover:text-accent"
                        >
                          Усі рішення →
                        </Link>
                      )}
                      <ul>
                        {item.children.map((child) => (
                          <li key={child.to}>
                            <NavLink
                              to={child.to}
                              className={({ isActive }) =>
                                `block px-4 py-2.5 text-[0.9375rem] leading-snug transition-colors duration-150 ${
                                  isActive ? 'text-accent' : 'text-ink hover:bg-paper-2'
                                }`
                              }
                            >
                              {child.label}
                              {child.note && (
                                <span className="mt-0.5 block text-[0.7rem] uppercase tracking-[0.12em] text-accent">
                                  {child.note}
                                </span>
                              )}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                <NavLink key={item.to} to={item.to} className={linkClass}>
                  {({ isActive }) => (
                    <>
                      {item.label}
                      <span
                        className={`absolute -bottom-0.5 left-0 h-px bg-copper transition-all duration-300 ${
                          isActive ? 'w-full' : 'w-0'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              ),
            )}
          </nav>

          <div className="hidden lg:block">
            <Link
              to={CTA_TO}
              className="inline-flex items-center whitespace-nowrap border border-ink bg-ink px-4 py-2.5 text-[0.875rem] text-paper transition-colors duration-200 hover:border-accent hover:bg-accent xl:px-5"
            >
              {CTA_LABEL}
            </Link>
          </div>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen(true)}
          >
            <span className="sr-only">Відкрити меню</span>
            <span aria-hidden="true" className="relative block h-4 w-6">
              <span className="absolute left-0 top-0.5 block h-px w-6 bg-ink" />
              <span className="absolute left-0 top-2 block h-px w-6 bg-ink" />
              <span className="absolute left-0 top-3.5 block h-px w-6 bg-ink" />
            </span>
          </button>
        </div>
      </header>

      {/* Мобільне меню — окремий шар поза header: backdrop-filter у header
          створює containing block і ламає position: fixed усередині нього. */}
      {mobileOpen && (
        <div id="mobile-nav" className="fixed inset-0 z-[60] flex flex-col bg-paper lg:hidden">
          <div className="shell flex h-[4.5rem] shrink-0 items-center justify-between border-b border-ink/10">
            <Logo />
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center"
              onClick={() => setMobileOpen(false)}
            >
              <span className="sr-only">Закрити меню</span>
              <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
                <path d="M2 2 18 18M18 2 2 18" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </button>
          </div>

          <nav className="shell flex-1 overflow-y-auto py-6" aria-label="Мобільна навігація">
            <ul className="divide-y divide-ink/10">
              {NAV.map((item) => (
                <li key={item.label} className="py-4">
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `block text-lg ${isActive ? 'text-accent' : 'text-ink'}`
                    }
                  >
                    {item.label}
                  </NavLink>
                  {item.children && (
                    <ul className="mt-3 space-y-2.5 border-l border-ink/15 pl-4">
                      {item.children.map((child) => (
                        <li key={child.to}>
                          <NavLink
                            to={child.to}
                            className={({ isActive }) =>
                              `block text-[0.95rem] leading-snug ${
                                isActive ? 'text-accent' : 'text-slate'
                              }`
                            }
                          >
                            {child.label}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>

            <Link
              to={CTA_TO}
              className="mt-8 flex w-full items-center justify-center bg-ink px-6 py-4 text-paper"
            >
              {CTA_LABEL}
            </Link>
          </nav>
        </div>
      )}
    </>
  )
}
