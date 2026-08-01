import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useCountUp } from '../hooks/useCountUp'

const STATS = [
  { value: 30,   suffix: '%',  label: 'Fixed Annual Rate',     sub: 'No surprises, ever.' },
  { value: 24,   suffix: 'hr', label: 'Average Approval Time', sub: 'Often same business day.' },
  { value: 100,  suffix: '%',  label: 'Confidential',          sub: 'POPIA-protected data.' },
  { value: 1000, suffix: '+',  label: 'Clients Helped',        sub: 'And growing every month.' },
]

function StatCard({ value, suffix, label, sub, isActive }: (typeof STATS[0]) & { isActive: boolean }) {
  const count = useCountUp(value, 1800, isActive)
  return (
    <div className="elite-card card-lift rounded-2xl p-6">
      <div className="font-display text-4xl font-bold text-gradient-gold leading-none mb-2">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-navy font-semibold text-sm">{label}</div>
      <div className="text-slate text-xs mt-0.5">{sub}</div>
    </div>
  )
}

export default function About() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <section id="about" className="py-24 px-6 lg:px-8" style={{ background: '#FFFFFF' }}>
      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Copy */}
          <div
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'none' : 'translateX(-28px)',
              transition: 'opacity 0.7s ease, transform 0.7s ease',
            }}
          >
            <p className="brand-divider justify-start mb-5">Why Choose Us</p>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-navy leading-[1.1] mb-6">
              Lending that feels{' '}
              <em className="text-gradient-gold not-italic">dignified,</em>{' '}
              not desperate.
            </h2>
            <div className="hairline-rule mb-6" />
            <p className="text-navy/60 text-base leading-relaxed mb-5">
              We built Elite Financials on one idea: borrowing money shouldn&apos;t
              feel shameful. Transparent 30% rate. Clear terms from day one. A team
              that treats you like a client, not a case number.
            </p>
            <p className="text-navy/60 text-base leading-relaxed mb-8">
              Registered and compliant with the National Credit Act, every loan we
              extend is structured to be affordable, fair, and fully disclosed —
              because hidden fees aren&apos;t a business model, they&apos;re a trap
              we refuse to set.
            </p>
            <button
              onClick={() => document.querySelector('#apply')?.scrollIntoView({ behavior: 'smooth' })}
              className="gold-shimmer-btn rounded-xl px-7 py-3.5 text-sm"
            >
              Apply Now — Takes 2 Minutes
            </button>
          </div>

          {/* Stat cards */}
          <div
            className="grid grid-cols-2 gap-4"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'none' : 'translateX(28px)',
              transition: 'opacity 0.7s ease 0.15s, transform 0.7s ease 0.15s',
            }}
          >
            {STATS.map(s => <StatCard key={s.label} {...s} isActive={isVisible} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
