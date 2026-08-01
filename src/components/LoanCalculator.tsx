import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useAuth } from '../context/AuthContext'

const MONTHLY_RATE = 0.025

function fmt(n: number) {
  return 'R ' + n.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export default function LoanCalculator() {
  const { ref, isVisible } = useScrollAnimation(0.1)
  const { user, setShowLogin } = useAuth()
  const navigate = useNavigate()
  const [amount, setAmount] = useState(5000)
  const [months, setMonths] = useState(3)

  const { totalRepay, monthly, interest, dueDate } = useMemo(() => {
    const totalRepay = amount * (1 + MONTHLY_RATE * months)
    const monthly    = totalRepay / months
    const interest   = totalRepay - amount
    const due = new Date()
    due.setMonth(due.getMonth() + months)
    return {
      totalRepay, monthly, interest,
      dueDate: due.toLocaleDateString('en-ZA', { month: 'long', year: 'numeric' }),
    }
  }, [amount, months])

  const amountPct = ((amount - 500) / (20000 - 500)) * 100

  const handleApply = () => {
    if (!user) { setShowLogin(true); return }
    navigate('/app/apply')
  }

  return (
    <section id="calculator" className="py-24 px-6 lg:px-8" style={{ background: '#FFFFFF' }}>
      <div className="max-w-4xl mx-auto" ref={ref}>
        <div
          className="text-center mb-12"
          style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.6s ease' }}
        >
          <p className="brand-divider mb-3">Loan Calculator</p>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-navy mb-4">
            See What You&apos;d Repay
          </h2>
          <p className="text-navy/55 text-base max-w-lg mx-auto">
            Drag the slider to customise your loan. All calculations use our
            transparent 30% annual flat rate — no hidden extras.
          </p>
        </div>

        <div
          className="elite-card rounded-3xl p-8 lg:p-12"
          style={{
            border: '1px solid rgba(201,162,75,0.2)',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'none' : 'translateY(20px)',
            transition: 'opacity 0.7s ease 0.12s, transform 0.7s ease 0.12s',
          }}
        >
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Controls */}
            <div className="space-y-10">
              <div>
                <div className="flex justify-between items-end mb-4">
                  <label className="elite-label">Loan Amount</label>
                  <span className="font-display text-3xl font-bold text-gradient-gold">
                    R {amount.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range" min={500} max={20000} step={500} value={amount}
                  onChange={e => setAmount(Number(e.target.value))}
                  style={{ background: `linear-gradient(to right,#C9A24B ${amountPct}%,rgba(201,162,75,0.15) ${amountPct}%)` }}
                />
                <div className="flex justify-between text-navy/40 text-xs mt-2">
                  <span>R 500</span><span>R 20,000</span>
                </div>
              </div>

              <div>
                <label className="elite-label mb-3 block">Repayment Term</label>
                <div className="grid grid-cols-6 gap-2">
                  {[1,2,3,4,5,6].map(m => (
                    <button
                      key={m}
                      onClick={() => setMonths(m)}
                      className="rounded-xl py-3 text-sm font-semibold transition-all"
                      style={
                        months === m
                          ? { background: 'linear-gradient(135deg,#C9A24B,#E8C97A)', color: '#0B1E33', boxShadow: '0 4px 14px rgba(201,162,75,0.3)' }
                          : { border: '1.5px solid rgba(11,30,51,0.1)', color: 'rgba(11,30,51,0.5)' }
                      }
                    >
                      {m}m
                    </button>
                  ))}
                </div>
              </div>

              <p className="text-navy/40 text-xs leading-relaxed border-l-2 border-gold/25 pl-4">
                Calculations use a 30% flat annual rate. Actual offers depend on
                affordability assessment. NCA-compliant terms provided on approval.
              </p>
            </div>

            {/* Results */}
            <div className="flex flex-col gap-4">
              <div
                className="rounded-2xl p-6 flex flex-col gap-1"
                style={{ background: '#0B1E33' }}
              >
                <p className="elite-label" style={{ color: 'rgba(201,162,75,0.7)' }}>Total Repayable</p>
                <p className="font-display text-5xl font-bold leading-none" style={{ color: '#E8C97A' }}>{fmt(totalRepay)}</p>
                <p className="text-xs mt-1" style={{ color: 'rgba(250,248,243,0.4)' }}>Due by {dueDate}</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Monthly Payment', value: fmt(monthly) },
                  { label: 'Total Interest',  value: fmt(interest) },
                ].map(d => (
                  <div key={d.label} className="rounded-2xl p-5" style={{ background: '#FAF8F3', border: '1px solid rgba(11,30,51,0.07)' }}>
                    <p className="elite-label mb-1">{d.label}</p>
                    <p className="font-display text-xl font-bold text-navy">{d.value}</p>
                  </div>
                ))}
              </div>

              <div
                className="rounded-2xl p-4 flex items-center gap-3"
                style={{ background: 'rgba(63,166,110,0.07)', border: '1px solid rgba(63,166,110,0.2)' }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="#3FA66E" strokeWidth="1.5" className="w-8 h-8 shrink-0">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="font-semibold text-sm" style={{ color: '#2D7A54' }}>No Hidden Fees</p>
                  <p className="text-xs" style={{ color: 'rgba(45,122,84,0.7)' }}>What you see is what you pay.</p>
                </div>
              </div>

              <button onClick={handleApply} className="gold-shimmer-btn rounded-xl py-4 text-sm w-full">
                {user ? `Apply for R ${amount.toLocaleString()}` : 'Sign In to Apply'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
