    import { useState } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

type Status = 'pending' | 'awaiting' | 'completed'

const STATUS_CONFIG: Record<Status, { label: string; color: string; bg: string; border: string; dot: string }> = {
  pending: {
    label:  'Pending Review',
    color:  '#D9A441',
    bg:     'rgba(217,164,65,0.1)',
    border: 'rgba(217,164,65,0.35)',
    dot:    '#D9A441',
  },
  awaiting: {
    label:  'Awaiting Client Payment',
    color:  '#C9A24B',
    bg:     'rgba(201,162,75,0.1)',
    border: 'rgba(201,162,75,0.35)',
    dot:    '#C9A24B',
  },
  completed: {
    label:  'Paid and Completed',
    color:  '#3FA66E',
    bg:     'rgba(63,166,110,0.1)',
    border: 'rgba(63,166,110,0.35)',
    dot:    '#3FA66E',
  },
}

export default function StatusDashboard() {
  const { ref, isVisible } = useScrollAnimation(0.1)
  const [status, setStatus] = useState<Status>('pending')

  const cfg = STATUS_CONFIG[status]

  return (
    <section className="py-24 px-6 lg:px-8 bg-navy">
      <div className="max-w-3xl mx-auto" ref={ref}>
        <div className="text-center mb-12"
          style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.6s ease' }}>
          <p className="elite-label mb-3">Client Portal</p>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-ivory mb-4">
            Track Your Application
          </h2>
          <p className="text-slate text-base max-w-md mx-auto">
            Every application gets a transparent status — no phone calls needed
            to know where you stand.
          </p>
        </div>

        <div
          className="glass-card rounded-3xl p-8"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'none' : 'translateY(24px)',
            transition: 'opacity 0.7s ease 0.15s, transform 0.7s ease 0.15s',
          }}
        >
          {/* Card header */}
          <div className="flex items-start justify-between mb-6 pb-6 border-b border-gold/10">
            <div>
              <p className="elite-label mb-1">Application</p>
              <p className="font-display text-xl font-bold text-ivory">#EF-2025-04817</p>
              <p className="text-slate text-xs mt-1">Submitted: 14 July 2025</p>
            </div>
            <div className="w-11 h-11 rounded-full flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg,#C9A24B,#E8C97A)' }}>
              <span className="font-display font-bold text-navy text-sm">EF</span>
            </div>
          </div>

          {/* Applicant details */}
          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            {[
              { label: 'Applicant',      value: 'Nomvula Dlamini' },
              { label: 'Loan Amount',    value: 'R 8,000' },
              { label: 'Total Repayable',value: 'R 8,600' },
            ].map(d => (
              <div key={d.label}>
                <p className="elite-label mb-1">{d.label}</p>
                <p className="text-ivory font-semibold">{d.value}</p>
              </div>
            ))}
          </div>

          {/* Status control */}
          <div>
            <p className="elite-label mb-3">Application Status</p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <select
                className="elite-select flex-1"
                value={status}
                onChange={e => setStatus(e.target.value as Status)}
              >
                <option value="pending">Pending Review</option>
                <option value="awaiting">Awaiting Client Payment</option>
                <option value="completed">Paid and Completed</option>
              </select>

              {/* Status pill */}
              <div
                className="flex items-center gap-2.5 px-5 py-3 rounded-full shrink-0 font-semibold text-sm transition-all duration-500"
                style={{ background: cfg.bg, border: `1px solid ${cfg.border}`, color: cfg.color }}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ background: cfg.dot, boxShadow: `0 0 6px ${cfg.dot}` }}
                />
                {cfg.label}
              </div>
            </div>
          </div>

          {/* Status descriptions */}
          <div className="mt-6 p-4 rounded-xl text-sm transition-all duration-300"
            style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}>
            {status === 'pending' && (
              <p style={{ color: cfg.color }}>
                Your application is in the review queue. Our team will assess your affordability
                and contact you within one business day.
              </p>
            )}
            {status === 'awaiting' && (
              <p style={{ color: cfg.color }}>
                Your loan has been approved! Please make your agreed repayment by the due
                date. Contact us if you need assistance.
              </p>
            )}
            {status === 'completed' && (
              <p style={{ color: cfg.color }}>
                Your loan has been fully settled. Thank you for choosing Elite Financials.
                You&apos;re welcome to apply for a new loan at any time.
              </p>
            )}
          </div>

          {/* Timeline dots */}
          <div className="flex items-center gap-0 mt-8">
            {(['pending','awaiting','completed'] as Status[]).map((s, i, arr) => {
              const active = ['pending','awaiting','completed'].indexOf(status) >= i
              return (
                <div key={s} className="flex items-center flex-1 last:flex-none">
                  <div className={`w-4 h-4 rounded-full border-2 transition-all duration-500 ${
                    active ? 'border-gold bg-gold' : 'border-slate/30 bg-transparent'
                  }`} />
                  {i < arr.length - 1 && (
                    <div className="flex-1 h-px transition-all duration-500"
                      style={{ background: active && ['pending','awaiting','completed'].indexOf(status) > i ? '#C9A24B' : 'rgba(138,148,166,0.2)' }} />
                  )}
                </div>
              )
            })}
          </div>
          <div className="flex justify-between mt-2">
            {['Pending Review','Awaiting Payment','Completed'].map(l => (
              <span key={l} className="text-slate text-[10px]">{l}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
