import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const STATUS_CFG = {
  pending:   { label: 'Pending Review',   dot: '#F59E0B', bg: 'rgba(245,158,11,0.08)',   border: 'rgba(245,158,11,0.25)',   text: '#B45309' },
  awaiting:  { label: 'Awaiting Payment', dot: '#C9A24B', bg: 'rgba(201,162,75,0.08)',   border: 'rgba(201,162,75,0.3)',    text: '#92740A' },
  completed: { label: 'Completed',        dot: '#3FA66E', bg: 'rgba(63,166,110,0.08)',   border: 'rgba(63,166,110,0.25)',   text: '#2D7A54' },
}

function fmt(n: number) {
  return 'R ' + n.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function StatusPill({ status }: { status: keyof typeof STATUS_CFG }) {
  const c = STATUS_CFG[status]
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
      style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.text }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: c.dot }} />
      {c.label}
    </span>
  )
}

export default function DashboardPage() {
  const { user, getApplications } = useAuth()
  const { ref, isVisible } = useScrollAnimation(0.05)
  const apps = getApplications()

  const active    = apps.filter(a => a.status !== 'completed')
  const completed = apps.filter(a => a.status === 'completed')
  const totalBorrowed = apps.reduce((s, a) => s + a.amount, 0)
  const recent = [...apps].sort((a, b) => b.submittedAt.localeCompare(a.submittedAt)).slice(0, 3)

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const firstName = user?.name.split(' ')[0] ?? ''

  return (
    <div className="p-6 lg:p-10 max-w-6xl mx-auto" ref={ref}>
      {/* Header */}
      <div
        className="mb-10"
        style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.5s ease' }}
      >
        <p className="text-navy/45 text-sm mb-1">{new Date().toLocaleDateString('en-ZA', { weekday:'long', day:'numeric', month:'long', year:'numeric' })}</p>
        <h1 className="font-display text-3xl lg:text-4xl font-bold text-navy">
          {greeting}, {firstName} 👋
        </h1>
        <p className="text-navy/55 text-sm mt-1">Here's an overview of your loan activity with Elite Financials.</p>
      </div>

      {/* Summary cards */}
      <div
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10"
        style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'none' : 'translateY(16px)', transition: 'opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s' }}
      >
        {[
          { label: 'Total Applications', value: apps.length, sub: 'all time', accent: '#0B1E33' },
          { label: 'In Progress',        value: active.length,    sub: 'awaiting / pending', accent: '#C9A24B' },
          { label: 'Completed',          value: completed.length, sub: 'successfully repaid', accent: '#3FA66E' },
          { label: 'Total Borrowed',     value: fmt(totalBorrowed), sub: 'across all loans', accent: '#0B1E33', big: true },
        ].map(card => (
          <div
            key={card.label}
            className="bg-white rounded-2xl p-5"
            style={{ border: '1px solid rgba(11,30,51,0.07)', boxShadow: '0 1px 4px rgba(11,30,51,0.04)' }}
          >
            <p className="text-navy/45 text-xs font-medium mb-3 uppercase tracking-wide">{card.label}</p>
            <p className="font-display font-bold text-navy leading-none" style={{ fontSize: card.big ? '1.35rem' : '2rem', color: card.accent }}>
              {card.value}
            </p>
            <p className="text-navy/35 text-xs mt-1.5">{card.sub}</p>
          </div>
        ))}
      </div>

      <div
        className="grid lg:grid-cols-3 gap-6"
        style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'none' : 'translateY(16px)', transition: 'opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s' }}
      >
        {/* Recent applications */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6" style={{ border: '1px solid rgba(11,30,51,0.07)' }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-bold text-navy text-lg">Recent Applications</h2>
            <Link to="/app/applications" className="text-gold text-xs font-semibold hover:text-gold/70 transition-colors">
              View all →
            </Link>
          </div>

          {recent.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center" style={{ background: 'rgba(201,162,75,0.08)' }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="#C9A24B" strokeWidth="1.5" className="w-7 h-7">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <p className="text-navy font-semibold text-sm mb-1">No applications yet</p>
              <p className="text-navy/45 text-xs mb-4">Apply for your first loan to get started.</p>
              <Link to="/app/apply" className="gold-shimmer-btn rounded-xl px-5 py-2.5 text-sm inline-block">Apply Now</Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recent.map(app => (
                <div key={app.id} className="flex items-center justify-between gap-4 p-4 rounded-xl"
                  style={{ background: 'rgba(11,30,51,0.02)', border: '1px solid rgba(11,30,51,0.05)' }}>
                  <div>
                    <p className="text-navy font-semibold text-sm">{app.id}</p>
                    <p className="text-navy/45 text-xs mt-0.5">{app.submittedAt} · {app.months}m term</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-display font-bold text-navy text-base">{fmt(app.amount)}</p>
                    <p className="text-navy/40 text-xs">{fmt(app.repayable)} repayable</p>
                  </div>
                  <StatusPill status={app.status} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick actions */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-6" style={{ border: '1px solid rgba(11,30,51,0.07)' }}>
            <h2 className="font-display font-bold text-navy text-lg mb-5">Quick Actions</h2>
            <div className="space-y-3">
              <Link
                to="/app/apply"
                className="gold-shimmer-btn rounded-xl px-5 py-3.5 text-sm w-full flex items-center gap-3"
              >
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <path strokeLinecap="round" d="M10 4v12M4 10h12" />
                </svg>
                Apply for a New Loan
              </Link>
              <Link
                to="/app/applications"
                className="ghost-btn rounded-xl px-5 py-3.5 text-sm w-full flex items-center gap-3"
              >
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h12M4 10h8M4 14h10" />
                </svg>
                View All Applications
              </Link>
            </div>
          </div>

          {/* Loan limits */}
          <div className="rounded-2xl p-6" style={{ background: '#0B1E33', border: '1px solid rgba(201,162,75,0.12)' }}>
            <h3 className="font-display text-ivory font-bold text-base mb-4">Loan Details</h3>
            <div className="space-y-3">
              {[
                { label: 'Min Amount', value: 'R 500' },
                { label: 'Max Amount', value: 'R 20,000' },
                { label: 'Interest Rate', value: '30% p.a.' },
                { label: 'Max Term', value: '6 months' },
              ].map(item => (
                <div key={item.label} className="flex justify-between items-center">
                  <span className="text-ivory/45 text-xs">{item.label}</span>
                  <span className="text-gold font-semibold text-sm">{item.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 pt-4 border-t" style={{ borderColor: 'rgba(201,162,75,0.1)' }}>
              <p className="text-ivory/30 text-xs leading-relaxed">All loans are subject to affordability assessment per the NCA.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
