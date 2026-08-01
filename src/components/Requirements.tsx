import { useState } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const ITEMS = [
  { icon: '🎂', title: '18 Years or Older',       body: 'Applicants must be of legal age per South African law.' },
  { icon: '🪪', title: 'Valid South African ID',   body: 'A green bar-coded ID book or smart ID card in your name.' },
  { icon: '🏠', title: 'Proof of Residence',       body: 'A utility bill, lease, or bank statement — not older than 3 months.' },
  { icon: '💼', title: 'Proof of Income',          body: 'Your most recent payslip or 3 months of bank statements showing regular income.' },
  { icon: '🏦', title: 'Active SA Bank Account',  body: 'A registered South African bank account in your own name.' },
]

export default function Requirements() {
  const { ref, isVisible } = useScrollAnimation(0.1)
  const [checked, setChecked] = useState<Set<number>>(new Set())

  const toggle = (i: number) => setChecked(prev => {
    const next = new Set(prev)
    next.has(i) ? next.delete(i) : next.add(i)
    return next
  })

  const pct = Math.round((checked.size / ITEMS.length) * 100)

  return (
    <section id="requirements" className="py-24 px-6 lg:px-8" style={{ background: '#FFFFFF' }}>
      <div className="max-w-3xl mx-auto" ref={ref}>
        <div className="text-center mb-12"
          style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.6s ease' }}>
          <p className="brand-divider mb-3">Eligibility</p>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-navy mb-4">Do You Qualify?</h2>
          <p className="text-navy/55 text-base max-w-md mx-auto">
            Tick each item you have ready. If you have all five, you&apos;re good to go.
          </p>
        </div>

        <div
          className="elite-card rounded-3xl p-8"
          style={{
            border: '1px solid rgba(201,162,75,0.18)',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'none' : 'translateY(20px)',
            transition: 'opacity 0.7s ease 0.12s, transform 0.7s ease 0.12s',
          }}
        >
          {/* Progress */}
          <div className="flex items-center gap-4 mb-8">
            <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(201,162,75,0.12)' }}>
              <div className="h-full rounded-full transition-all duration-500"
                style={{ width: `${pct}%`, background: 'linear-gradient(90deg,#C9A24B,#E8C97A)' }} />
            </div>
            <span className="text-gold font-semibold text-sm w-12 text-right">{pct}%</span>
          </div>

          <div className="space-y-3">
            {ITEMS.map((item, i) => {
              const done = checked.has(i)
              return (
                <button
                  key={item.title}
                  onClick={() => toggle(i)}
                  className="w-full text-left flex items-center gap-4 p-4 rounded-xl transition-all"
                  style={{
                    background: done ? 'rgba(63,166,110,0.06)' : 'rgba(11,30,51,0.02)',
                    border: `1px solid ${done ? 'rgba(63,166,110,0.25)' : 'rgba(11,30,51,0.07)'}`,
                  }}
                >
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-300"
                    style={done ? { background: '#3FA66E' } : { border: '1.5px solid rgba(11,30,51,0.12)', background: '#FFFFFF' }}
                  >
                    {done ? (
                      <svg viewBox="0 0 16 16" fill="none" stroke="white" strokeWidth="2.5" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l3.5 3.5 6.5-7" />
                      </svg>
                    ) : (
                      <span className="text-base">{item.icon}</span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm" style={{ color: done ? '#2D7A54' : '#0B1E33' }}>{item.title}</p>
                    <p className="text-slate text-xs mt-0.5 leading-relaxed">{item.body}</p>
                  </div>
                </button>
              )
            })}
          </div>

          {checked.size === ITEMS.length && (
            <div className="mt-6 p-4 rounded-xl text-center"
              style={{ background: 'rgba(63,166,110,0.08)', border: '1px solid rgba(63,166,110,0.25)' }}>
              <p className="font-semibold text-sm mb-3" style={{ color: '#2D7A54' }}>You meet all requirements — you&apos;re ready!</p>
              <button
                onClick={() => document.querySelector('#apply')?.scrollIntoView({ behavior: 'smooth' })}
                className="gold-shimmer-btn rounded-xl px-6 py-2.5 text-sm"
              >
                Apply Now
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
