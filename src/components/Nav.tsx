import { useState, useEffect, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router'
import eliteLogo from '../imports/elite.jpeg'
import { useAuth } from '../context/AuthContext'

const SITE_LINKS = [
  { label: 'Home',         href: '#hero' },
  { label: 'About',        href: '#about' },
  { label: 'Calculator',   href: '#calculator' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Requirements', href: '#requirements' },
  { label: 'FAQ',          href: '#faq' },
  { label: 'Contact',      href: '#footer' },
]

const APP_LINKS = [
  { label: 'Dashboard',       to: '/app/dashboard' },
  { label: 'Apply for Loan',  to: '/app/apply' },
  { label: 'My Applications', to: '/app/applications' },
]

function scrollTo(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Nav() {
  const { user, setShowLogin, logout } = useAuth()
  const navigate    = useNavigate()
  const location    = useLocation()
  const isAppRoute  = location.pathname.startsWith('/app')

  const [scrolled,     setScrolled]     = useState(false)
  const [mobileOpen,   setMobileOpen]   = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node))
        setUserMenuOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [location.pathname])

  const handleApply = () => {
    setMobileOpen(false)
    if (!user) { setShowLogin(true); return }
    navigate('/app/apply')
  }

  const handleLogoClick = () => {
    setMobileOpen(false)
    navigate('/')
  }

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: '#FFFFFF',
        borderBottom: scrolled || isAppRoute ? '1px solid rgba(11,30,51,0.08)' : '1px solid transparent',
        boxShadow:   scrolled || isAppRoute ? '0 2px 20px rgba(11,30,51,0.06)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between" style={{ height: 68 }}>

          {/* Logo */}
          <button
            onClick={handleLogoClick}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/40 rounded-xl shrink-0"
            aria-label="Elite Financials home"
          >
            <img
              src={eliteLogo}
              alt="Elite Financials Cash Loans"
              className="h-10 w-auto object-contain block"
              style={{ maxWidth: 180 }}
            />
          </button>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-6">
            {isAppRoute
              ? APP_LINKS.map(l => (
                  <button
                    key={l.label}
                    onClick={() => navigate(l.to)}
                    className="nav-link"
                    style={location.pathname === l.to ? { color: '#C9A24B' } : {}}
                  >
                    {l.label}
                  </button>
                ))
              : SITE_LINKS.map(l => (
                  <button key={l.label} onClick={() => scrollTo(l.href)} className="nav-link">
                    {l.label}
                  </button>
                ))
            }
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            {user ? (
              <div className="relative" ref={menuRef}>
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl transition-all hover:bg-ivory"
                  style={{ border: '1px solid rgba(11,30,51,0.1)' }}
                >
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center font-bold text-navy text-xs shrink-0"
                    style={{ background: 'linear-gradient(135deg,#C9A24B,#E8C97A)' }}
                  >
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden sm:block text-navy text-sm font-medium">{user.name.split(' ')[0]}</span>
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"
                    strokeLinecap="round" className="w-3.5 h-3.5 text-slate">
                    <path d="M3 6l5 4 5-4" />
                  </svg>
                </button>

                {userMenuOpen && (
                  <div
                    className="absolute right-0 top-full mt-2 w-52 rounded-2xl overflow-hidden"
                    style={{
                      background: '#FFFFFF',
                      boxShadow: '0 8px 32px rgba(11,30,51,0.14)',
                      border: '1px solid rgba(11,30,51,0.07)',
                      animation: 'slide-up-fade 0.2s ease forwards',
                    }}
                  >
                    <div className="px-4 py-3 border-b" style={{ borderColor: 'rgba(11,30,51,0.07)' }}>
                      <p className="text-navy font-semibold text-sm truncate">{user.name}</p>
                      <p className="text-slate text-xs truncate">{user.email}</p>
                    </div>
                    <div className="py-1.5">
                      {[
                        { label: 'My Dashboard',    to: '/app/dashboard',     icon: <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4 text-gold"><rect x="2" y="2" width="5" height="5" rx="1"/><rect x="9" y="2" width="5" height="5" rx="1"/><rect x="2" y="9" width="5" height="5" rx="1"/><rect x="9" y="9" width="5" height="5" rx="1"/></svg> },
                        { label: 'Apply for Loan',  to: '/app/apply',         icon: <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4 text-gold"><path d="M8 3v10M3 8h10" strokeLinecap="round"/></svg> },
                        { label: 'My Applications', to: '/app/applications',  icon: <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4 text-gold"><path d="M2 5h12M2 8h8M2 11h10" strokeLinecap="round"/></svg> },
                      ].map(item => (
                        <button key={item.to}
                          onClick={() => { navigate(item.to); setUserMenuOpen(false) }}
                          className="w-full text-left px-4 py-2.5 text-sm text-navy hover:bg-ivory transition-colors flex items-center gap-2.5"
                        >
                          {item.icon}{item.label}
                        </button>
                      ))}
                    </div>
                    <div className="border-t py-1.5" style={{ borderColor: 'rgba(11,30,51,0.07)' }}>
                      <button
                        onClick={() => { logout(); navigate('/'); setUserMenuOpen(false) }}
                        className="w-full text-left px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors flex items-center gap-2.5"
                      >
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
                          <path d="M6 3H3a1 1 0 00-1 1v8a1 1 0 001 1h3M10 11l3-3-3-3M13 8H6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <button
                  onClick={() => setShowLogin(true)}
                  className="hidden sm:block text-sm font-medium text-navy hover:text-gold transition-colors"
                >
                  Sign In
                </button>
                <button
                  onClick={handleApply}
                  className="gold-shimmer-btn text-sm px-5 py-2.5 rounded-xl"
                >
                  Apply Now
                </button>
              </>
            )}

            {/* Hamburger */}
            <button
              className="lg:hidden flex flex-col gap-1.5 p-2 focus:outline-none"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation"
            >
              <span className={`block w-5 h-0.5 bg-navy transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-5 h-0.5 bg-navy transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-navy transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ${mobileOpen ? 'max-h-96 pb-6' : 'max-h-0'}`}>
          <div className="h-px mb-4" style={{ background: 'rgba(11,30,51,0.08)' }} />
          <div className="flex flex-col gap-1">
            {(isAppRoute ? APP_LINKS : SITE_LINKS).map(l => (
              'to' in l
                ? <button key={l.label} onClick={() => navigate(l.to)}
                    className="text-left text-navy/65 hover:text-gold transition-colors text-sm py-2"
                    style={location.pathname === l.to ? { color: '#C9A24B' } : {}}
                  >{l.label}</button>
                : <button key={l.label} onClick={() => { scrollTo(l.href); setMobileOpen(false) }}
                    className="text-left text-navy/65 hover:text-gold transition-colors text-sm py-2"
                  >{l.label}</button>
            ))}
            {!user && (
              <button
                onClick={() => { setShowLogin(true); setMobileOpen(false) }}
                className="text-left text-gold text-sm py-2 font-medium"
              >
                Sign In / Create Account
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
