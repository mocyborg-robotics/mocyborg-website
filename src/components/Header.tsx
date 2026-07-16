import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `relative py-2 transition-colors duration-300 hover:text-white ${isActive ? 'text-white' : 'text-white/60'}`

function Dropdown({ label, items }: { label: string; items: { to: string; label: string }[] }) {
  return (
    <div className="group relative">
      <button className="flex items-center gap-1 py-2 text-white/60 transition-colors duration-300 group-hover:text-white">
        {label}
        <svg
          className="h-3 w-3 opacity-50 transition-transform duration-300 ease-out group-hover:rotate-180"
          viewBox="0 0 12 12"
          fill="none"
        >
          <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div
        className="invisible absolute left-1/2 top-full min-w-[190px] -translate-x-1/2 translate-y-0 scale-95 bg-black/90 py-2 opacity-0 shadow-2xl shadow-black/50 backdrop-blur-2xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:visible group-hover:translate-y-1 group-hover:scale-100 group-hover:opacity-100"
      >
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `block px-5 py-2.5 text-sm transition-colors duration-200 ${
                isActive ? 'text-white' : 'text-white/60 hover:text-white'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </div>
  )
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled ? 'bg-black/70 shadow-[0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-2xl' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <NavLink to="/" className="flex items-center gap-2">
          <img src="/images/mocyborg-icon-logo.png" alt="Mocyborg" className="h-6 w-6" />
          <img src="/images/mocyborg-text-logo.png" alt="Mocyborg" className="h-3.5 w-auto" />
        </NavLink>

        <nav className="hidden items-center gap-9 text-[13px] font-medium md:flex">
          <NavLink to="/" className={navLinkClass} end>
            Home
          </NavLink>
          <NavLink to="/research" className={navLinkClass}>
            Research
          </NavLink>
          <NavLink to="/stories" className={navLinkClass}>
            Stories
          </NavLink>
          <Dropdown
            label="Company"
            items={[
              { to: '/about-us', label: 'About Us' },
              { to: '/services', label: 'Services' },
            ]}
          />
          <Dropdown label="Products" items={[{ to: '/products/mo-gx100', label: 'MO-GX100' }]} />
          <NavLink to="/industries" className={navLinkClass}>
            Industries
          </NavLink>
        </nav>

        <button
          className="flex h-9 w-9 items-center justify-center text-white/80 transition-colors md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
            {menuOpen ? <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
          </svg>
        </button>
      </div>

      <div
        className={`overflow-hidden bg-black/95 backdrop-blur-2xl transition-[max-height,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col gap-1 px-6 py-4 text-sm">
          {[
            { to: '/', label: 'Home' },
            { to: '/research', label: 'Research' },
            { to: '/stories', label: 'Stories' },
            { to: '/about-us', label: 'About Us' },
            { to: '/services', label: 'Services' },
            { to: '/products/mo-gx100', label: 'MO-GX100' },
            { to: '/industries', label: 'Industries' },
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `py-2.5 transition-colors ${isActive ? 'text-white' : 'text-white/60 hover:text-white'}`
              }
              end={item.to === '/'}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>
    </header>
  )
}
