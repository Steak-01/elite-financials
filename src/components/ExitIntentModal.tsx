import { useState, useEffect, useMemo } from 'react'

const MONTHLY_RATE = 0.025

function fmt(n: number) {
  return 'R ' + n.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export default function ExitIntentModal() {
  const [visible, setVisible] = useState(false)
  const [shown, setShown]     = useState(false)
  const [amount, setAmount]   = useState(5000)
  const [months, setMonths]   = useState(3)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!shown && e.clientY < 10) {
        setVisible(true)
        setShown(true)
      }
    }
    document.addEventListener('mouseleave', handler)
    return () => document.removeEventListener('mouseleave', handler)
  }, [shown])

  const repayable = useMemo(() => amount * (1 + MONTHLY_RATE * months), [amount, months])
  const amountPct = ((amount - 500) / (20000 - 500)) * 100

  if (!visible) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(7,18,32,0.88)', backdropFilter: 'blur(12px)' }}
      onClick={() => setVisible(false)}
    >
      <div
        className="glass-card rounded-3xl p-8 max-w-md w-full"
        style={{ animation: 'scale-in 0.4s ease forwards' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-full mx-auto mb-4 flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg,#C9A24B,#E8C97A)' }}>
            <span className="font-display font-bold text-navy text-lg">EF</span>
          </div>
          <h3 className="font-display text-2xl font-bold text-gold mb-2">Wait — see what you&apos;d repay</h3>
          <p className="text-slate text-sm">Use our calculator before you go. No commitment.</p>
        </div>

        <div className="space-y-6">
          <div>
            <div className="flex justify-between items-end mb-3">
              <label className="elite-label">Loan Amount</label>
              <span className="font-display text-2xl font-bold text-gradient-gold">R {amount.toLocaleString()}</span>
            </div>
            <input type="range" min={500} max={20000} step={500} value={amount}
              onChange={e => setAmount(Number(e.target.value))}
              style={{ background: `linear-gradient(to right,#C9A24B ${amountPct}%,rgba(201,162,75,0.15) ${amountPct}%)` }}
            />
          </div>

          <div>
            <label className="elite-label mb-2 block">Term</label>
            <div className="grid grid-cols-6 gap-2">
              {[1,2,3,4,5,6].map(m => (
                <button key={m} onClick={() => setMonths(m)}
                  className={`rounded-xl py-2.5 text-xs font-semibold transition-all ${
                    months === m ? 'bg-gold text-navy' : 'border border-gold/20 text-slate hover:border-gold/50 hover:text-ivory'
                  }`}>
                  {m}m
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl p-4 text-center" style={{ background: 'rgba(11,30,51,0.8)', border: '1px solid rgba(201,162,75,0.25)' }}>
            <p className="elite-label mb-1">Total Repayable</p>
            <p className="font-display text-4xl font-bold text-gold">{fmt(repayable)}</p>
            <p className="text-slate text-xs mt-1">30% flat rate · No hidden fees</p>
          </div>

          <button
            onClick={() => {
              setVisible(false)
              document.querySelector('#apply')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="gold-shimmer-btn rounded-xl py-3.5 w-full text-sm"
          >
            Apply for R {amount.toLocaleString()} Now
          </button>

          <button onClick={() => setVisible(false)} className="w-full text-slate/60 text-xs hover:text-slate transition-colors">
            No thanks, I&apos;ll continue browsing
          </button>
        </div>
      </div>
    </div>
  )
}
