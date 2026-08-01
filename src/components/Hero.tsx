import { useNavigate } from 'react-router'
import eliteLogo from '../imports/elite.jpeg'
import { useAuth } from '../context/AuthContext'

export default function Hero() {
  const { user, setShowLogin } = useAuth()
  const navigate = useNavigate()

  const handleApply = () => {
    if (!user) { setShowLogin(true); return }
    navigate('/app/apply')
  }

  return (
    <section
      id="hero"
      className="relative overflow-hidden"
      style={{ background: '#FFFFFF', paddingTop: '72px' }}
    >
      {/* Subtle gold gradient wash — top right */}
      <div
        className="absolute top-0 right-0 pointer-events-none"
        style={{
          width: '50%', height: '100%',
          background: 'radial-gradient(ellipse at 80% 30%, rgba(201,162,75,0.08) 0%, transparent 65%)',
        }}
      />

      {/* Very fine dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(201,162,75,0.18) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          opacity: 0.5,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[88vh] py-16 lg:py-20">

          {/* ── Left: Copy ── */}
          <div>
            {/* Brand tagline pill */}
            <div
              className="inline-flex items-center gap-2.5 mb-8 px-4 py-2 rounded-full"
              style={{
                background: 'rgba(201,162,75,0.08)',
                border: '1px solid rgba(201,162,75,0.25)',
                animation: 'fade-in 0.7s ease forwards',
              }}
            >
              <span
                className="w-2 h-2 rounded-full bg-gold"
                style={{ animation: 'pulse-ring 2s ease-out infinite' }}
              />
              <span className="text-gold text-[11px] font-semibold tracking-[0.2em] uppercase">
                South Africa&apos;s Trusted Cash Lender
              </span>
            </div>

            {/* Headline */}
            <h1
              className="font-display font-bold text-navy leading-[1.06] mb-5"
              style={{
                fontSize: 'clamp(2.4rem, 5vw, 4rem)',
                animation: 'fade-in-up 0.85s ease 0.1s forwards',
                opacity: 0,
              }}
            >
              Where Trust Meets{' '}
              <span className="text-gradient-gold italic">Speed</span>
            </h1>

            {/* Em-dash divider matching the logo's FINANCIALS treatment */}
            <div
              className="flex items-center gap-3 mb-6"
              style={{ animation: 'fade-in-up 0.85s ease 0.2s forwards', opacity: 0 }}
            >
              <span style={{ color: 'rgba(201,162,75,0.4)', fontSize: '0.85rem' }}>——</span>
              <span className="text-gold text-[11px] font-semibold tracking-[0.2em] uppercase">
                Quick Cash · Easy Process · Better Tomorrow
              </span>
              <span style={{ color: 'rgba(201,162,75,0.4)', fontSize: '0.85rem' }}>——</span>
            </div>

            <p
              className="text-navy/60 text-base leading-relaxed max-w-lg mb-8"
              style={{ animation: 'fade-in-up 0.85s ease 0.28s forwards', opacity: 0 }}
            >
              Life doesn&apos;t wait for payday. Neither do we. Get a fair,
              transparent cash loan approved in as little as 24&nbsp;hours —
              no hidden fees, no runaround, just Elite service.
            </p>

            {/* CTAs */}
            <div
              className="flex flex-wrap gap-4 mb-10"
              style={{ animation: 'fade-in-up 0.85s ease 0.36s forwards', opacity: 0 }}
            >
              <button
                onClick={handleApply}
                className="gold-shimmer-btn rounded-xl px-7 py-3.5 text-sm"
              >
                {user ? 'Apply for a Loan' : 'Sign In to Apply'}
                {' '}— Takes 2 Minutes
              </button>
              <button
                onClick={() => document.querySelector('#calculator')?.scrollIntoView({ behavior: 'smooth' })}
                className="ghost-btn rounded-xl px-7 py-3.5 text-sm"
              >
                Calculate Repayments
              </button>
            </div>

            {/* Trust row */}
            <div
              className="flex flex-wrap gap-x-5 gap-y-2"
              style={{ animation: 'fade-in-up 0.85s ease 0.46s forwards', opacity: 0 }}
            >
              {['FSP Registered', 'POPIA Compliant', 'NCA Aligned', '1,000+ Clients'].map((b, i) => (
                <span key={b} className="flex items-center gap-1.5 text-[11px] font-medium text-navy/50">
                  {i > 0 && <span className="text-gold/30">·</span>}
                  <svg viewBox="0 0 12 12" fill="none" stroke="#C9A24B" strokeWidth="1.5" className="w-3 h-3 opacity-70">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2 6l2.5 2.5 5.5-5" />
                  </svg>
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* ── Right: Logo showcase ── */}
          <div
            className="flex flex-col items-center justify-center"
            style={{ animation: 'fade-in 1s ease 0.3s forwards', opacity: 0 }}
          >
            {/*
              ┌────────────────────────────────────────┐
              │  LOGO DISPLAY AREA                     │
              │  Swap the <img> below for a            │
              │  high-resolution version when ready.   │
              └────────────────────────────────────────┘
            */}
            <div
              className="w-full rounded-2xl overflow-hidden"
              style={{
                maxWidth: 480,
                border: '1.5px solid rgba(201,162,75,0.28)',
                boxShadow: '0 16px 48px rgba(11,30,51,0.1), 0 4px 12px rgba(201,162,75,0.12)',
              }}
            >
              <div
                className="h-1"
                style={{ background: 'linear-gradient(90deg,#C9A24B,#E8C97A,#C9A24B)' }}
              />
              <div className="flex items-center justify-center bg-white p-10 sm:p-14">
                <img
                  src={eliteLogo}
                  alt="Elite Financials Cash Loans — Official Logo"
                  className="w-full h-auto object-contain block"
                  style={{ maxHeight: 210 }}
                />
              </div>
              <div
                className="h-1"
                style={{ background: 'linear-gradient(90deg,#C9A24B,#E8C97A,#C9A24B)' }}
              />
            </div>

            {/* Caption */}
            <p className="brand-divider mt-5 text-[10px]">Elite Financials (Pty) Ltd</p>

            {/* Key stats */}
            <div
              className="flex gap-8 mt-7 pt-7 border-t w-full max-w-sm justify-center"
              style={{ borderColor: 'rgba(11,30,51,0.08)' }}
            >
              {[
                { value: '30%',  label: 'Fixed Rate' },
                { value: '24hr', label: 'Approval' },
                { value: '100%', label: 'Transparent' },
              ].map(s => (
                <div key={s.label} className="text-center">
                  <div className="font-display text-2xl font-bold text-gradient-gold">{s.value}</div>
                  <div className="text-navy/50 text-[11px] tracking-wide mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom border */}
      <div className="hairline-rule" />
    </section>
  )
}
