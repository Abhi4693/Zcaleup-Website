import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { logoUrl, logoAlt } from '@/assets/logo'

const SECTION_IDS = ['home', 'solutions', 'industries', 'support', 'contact'] as const

const navLinks = [
  { hash: 'home', label: 'Home' },
  { hash: 'solutions', label: 'Solutions' },
  { hash: 'industries', label: 'Industry Solutions' },
  { hash: 'support', label: 'Support' },
  { hash: 'contact', label: 'Contact' },
]

function getScrollTarget(hash: string) {
  if (hash === 'home') return '#home'
  return `#${hash}`
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('home')
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    if (!isHome) return
    const updateActiveSection = () => {
      const navbarHeight = 72
      let active: string = 'home'
      let bestTop = -Infinity
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top
        if (top <= navbarHeight + 100 && top > bestTop) {
          bestTop = top
          active = id
        }
      }
      setActiveSection(active)
    }
    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    return () => window.removeEventListener('scroll', updateActiveSection)
  }, [isHome])

  const handleNavClick = () => {
    setMobileOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <nav className="container-narrow section-padding flex items-center justify-between py-4" aria-label="Main navigation">
        {isHome ? (
          <a href="#home" className="flex items-center shrink-0 h-[30px] md:h-[40px] w-auto max-w-[160px] md:max-w-[200px]">
            <img src={logoUrl} alt={logoAlt} className="h-full w-full object-contain object-left" />
          </a>
        ) : (
          <Link to="/" className="flex items-center shrink-0 h-[30px] md:h-[40px] w-auto max-w-[160px] md:max-w-[200px]">
            <img src={logoUrl} alt={logoAlt} className="h-full w-full object-contain object-left" />
          </Link>
        )}

        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map(({ hash, label }) => {
            const isActive = isHome && activeSection === hash
            const href = getScrollTarget(hash)
            return (
              <li key={hash}>
                {isHome ? (
                  <a
                    href={href}
                    onClick={handleNavClick}
                    className={`text-sm font-medium transition-colors ${
                      isActive ? 'text-primary-600' : 'text-gray-600 hover:text-primary-600'
                    }`}
                  >
                    {label}
                  </a>
                ) : (
                  <Link
                    to={`/#${hash}`}
                    className={`text-sm font-medium transition-colors ${
                      isActive ? 'text-primary-600' : 'text-gray-600 hover:text-primary-600'
                    }`}
                  >
                    {label}
                  </Link>
                )}
              </li>
            )
          })}
        </ul>

        <div className="hidden md:block shrink-0">
          {isHome ? (
            <a href="#contact">
              <Button variant="primary" size="sm">Book Demo</Button>
            </a>
          ) : (
            <Link to="/#contact">
              <Button variant="primary" size="sm">Book Demo</Button>
            </Link>
          )}
        </div>

        <button
          type="button"
          className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {mobileOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white px-4 py-4 shadow-lg">
          <ul className="flex flex-col gap-2">
            {navLinks.map(({ hash, label }) => {
              const href = getScrollTarget(hash)
              return (
                <li key={hash}>
                  {isHome ? (
                    <a
                      href={href}
                      onClick={handleNavClick}
                      className={`block py-2 font-medium transition-colors ${
                        activeSection === hash ? 'text-primary-600' : 'text-gray-700 hover:text-primary-600'
                      }`}
                    >
                      {label}
                    </a>
                  ) : (
                    <Link to={`/#${hash}`} onClick={handleNavClick} className="block py-2 text-gray-700 font-medium hover:text-primary-600">
                      {label}
                    </Link>
                  )}
                </li>
              )
            })}
            <li className="pt-2">
              {isHome ? (
                <a href="#contact" onClick={handleNavClick}>
                  <Button variant="primary" size="md" className="w-full">Book Demo</Button>
                </a>
              ) : (
                <Link to="/#contact" onClick={handleNavClick}>
                  <Button variant="primary" size="md" className="w-full">Book Demo</Button>
                </Link>
              )}
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
