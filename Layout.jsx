import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { ArrowRight, Menu, X } from 'lucide-react'

const links = [
  { to: '/',          label: 'Главная',   end: true },
  { to: '/services',  label: 'Услуги' },
  { to: '/solutions', label: 'Платформа' },
  { to: '/cases',     label: 'Сценарии' },
  { to: '/contact',   label: 'Контакты' },
]

function useScrollReveal() {
  const { pathname } = useLocation()
  useEffect(() => {
    const run = () => {
      const els = document.querySelectorAll('.sr:not(.in)')
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('in')
              io.unobserve(e.target)
            }
          })
        },
        { threshold: 0.1, rootMargin: '0px 0px -36px 0px' },
      )
      els.forEach((el) => io.observe(el))
      return () => io.disconnect()
    }
    const t = setTimeout(run, 80)
    return () => clearTimeout(t)
  }, [pathname])
}

export default function Layout() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const { pathname }              = useLocation()

  useScrollReveal()

  useEffect(() => {
    window.scrollTo(0, 0)
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])

  return (
    <div className="page-wrap">
      {/* ── NAV ── */}
      <header className={`nav-base ${scrolled ? 'nav-scrolled' : ''}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-16 lg:h-[72px]">

          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 border border-[rgba(59,91,219,0.5)] flex items-center justify-center group-hover:border-[#3B5BDB] transition-colors">
              <span className="font-mono text-[#748FFC] text-xs font-bold">A</span>
            </div>
            <div className="hidden sm:block leading-[1.15]">
              <span className="block text-[13px] font-display font-700 text-white tracking-wide">
                Arselgov &amp; Partners
              </span>
              <span className="block font-mono text-[9px] text-[#566082] tracking-widest">
                REAL ESTATE ANALYTICS · MSK
              </span>
            </div>
          </NavLink>

          {/* Desktop links */}
          <nav className="hidden lg:flex items-center gap-1">
            {links.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `relative px-4 py-2 text-[13px] font-medium transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-[#566082] hover:text-[#E2E8F5]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {label}
                    {isActive && (
                      <span className="absolute bottom-0 left-4 right-4 h-px bg-[#3B5BDB]" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* CTA + mobile */}
          <div className="flex items-center gap-3">
            <NavLink to="/contact" className="hidden lg:inline-flex btn-primary text-[13px] px-5 py-2.5">
              Оставить заявку
              <ArrowRight size={14} />
            </NavLink>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="lg:hidden text-[#566082] hover:text-white transition-colors p-1"
              aria-label="Меню"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden border-t border-[rgba(59,91,219,0.15)] bg-[rgba(3,5,8,0.97)] backdrop-blur-2xl px-6 py-5 space-y-1">
            {links.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `block py-2.5 text-[15px] font-medium border-l-2 pl-4 transition-colors ${
                    isActive
                      ? 'border-[#3B5BDB] text-white'
                      : 'border-transparent text-[#566082] hover:text-white hover:border-[rgba(59,91,219,0.4)]'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
            <NavLink
              to="/contact"
              className="btn-primary w-full mt-4 justify-center"
            >
              Оставить заявку
            </NavLink>
          </div>
        )}
      </header>

      {/* ── PAGE ── */}
      <main>
        <Outlet />
      </main>

      {/* ── FOOTER ── */}
      <footer className="border-t border-[rgba(59,91,219,0.12)] mt-0">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
          <div className="grid sm:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-7 h-7 border border-[rgba(59,91,219,0.4)] flex items-center justify-center">
                  <span className="font-mono text-[#748FFC] text-[10px] font-bold">A</span>
                </div>
                <span className="text-[13px] font-display font-semibold text-white">Arselgov &amp; Partners</span>
              </div>
              <p className="text-[12px] text-[#566082] leading-relaxed max-w-[200px]">
                Аналитика и проверка недвижимости в Москве. Due diligence, valuation, инвестиционная аналитика.
              </p>
            </div>
            <div>
              <p className="mono-label mb-4">Разделы</p>
              <ul className="space-y-2">
                {links.map(({ to, label }) => (
                  <li key={to}>
                    <NavLink to={to} className="text-[13px] text-[#566082] hover:text-[#748FFC] transition-colors">
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mono-label mb-4">Контакт</p>
              <ul className="space-y-2 text-[13px] text-[#566082]">
                <li><a href="mailto:info@arselgov-partners.ru" className="hover:text-[#748FFC] transition-colors">info@arselgov-partners.ru</a></li>
                <li>Москва, Пресненская наб., 1</li>
                <li className="pt-1">
                  <NavLink to="/contact" className="text-[#748FFC] hover:text-white transition-colors text-[12px] flex items-center gap-1">
                    Оставить заявку <ArrowRight size={12} />
                  </NavLink>
                </li>
              </ul>
            </div>
          </div>
          <div className="line-muted pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="font-mono text-[11px] text-[#566082]">© 2024 Arselgov &amp; Partners Solutions</span>
            <span className="font-mono text-[11px] text-[#566082]">MSK · Real Estate Analytics</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
