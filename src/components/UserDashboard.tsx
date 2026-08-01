import { useState } from 'react'
import { useAuth, type Application } from '../context/AuthContext'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

type StatusKey = Application['status']

const STATUS_CFG: Record<StatusKey, { label: string; color: string; bg: string; border: string; dot: string }> = {
  pending: {
    label: 'Pending Review',
    color: '#B07D12', bg: 'rgba(217,164,65,0.1)', border: 'rgba(217,164,65,0.3)', dot: '#D9A441',
  },
  awaiting: {
    label: 'Awaiting Payment',
    color: '#A8832A', bg: 'rgba(201,162,75,0.12)', border: 'rgba(201,162,75,0.35)', dot: '#C9A24B',
  },
  completed: {
    label: 'Paid & Completed',
    color: '#2D7A54', bg: 'rgba(63,166,110,0.1)', border: 'rgba(63,166,110,0.3)', dot: '#3FA66E',
  },
}

function StatusPill({ status }: { status: StatusKey }) {
  const c = STATUS_CFG[status]
  return (
    <span
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold"
      style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.color }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: c.dot }} />
      {c.label}
    </span>
  )
}

function fmt(n: number) {
  return 'R ' + n.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export default function UserDashboard() {
  const { user, getApplications, updateStatus } = useAuth()
  const { ref, isVisible } = useScrollAnimation(0.05)
  const [activeApp, setActiveApp] = useState<string | null>(null)
  const [tab, setTab] = useState<'current' | 'history'>('current')

  if (!user) return null

  const apps       = getApplications()
  const current    = apps.filter(a => a.status !== 'completed')
  const past       = apps.filter(a => a.status === 'completed')
  const displayed  = tab === 'current' ? current : past

  return (
    <section id="dashboard" className="py-24 px-6 lg:px-8" style={{ background: '#FAF8F3' }}>
      <div className="max-w-5xl mx-auto" ref={ref}>
        {/* Header */}
        <div
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
          style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.6s ease' }}
        >
          <div>
            <p className="brand-divider justify-start mb-3">My Dashboard</p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-navy">
              Welcome back,{' '}
              <span className="text-gradient-gold">{user.name.split(' ')[0]}</span>
            </h2>
            <p className="text-slate text-sm mt-2">
              {apps.length === 0
                ? 'You have no applications yet. Apply for your first loan below.'
                : `You have ${apps.length} application${apps.length > 1 ? 's' : ''} on record.`}
            </p>
          </div>
          <button
            onClick={() => document.querySelector('#apply')?.scrollIntoView({ behavior: 'smooth' })}
            className="gold-shimmer-btn rounded-xl px-6 py-3 text-sm shrink-0"
          >
            + Apply for New Loan
          </button>
        </div>

        {/* Summary cards */}
        <div
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'none' : 'translateY(16px)',
            transition: 'opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s',
          }}
        >
          {[
            { label: 'Total Applications', value: apps.length },
            { label: 'In Progress',        value: current.length },
            { label: 'Completed',          value: past.length },
            { label: 'Total Borrowed',     value: 'R ' + apps.reduce((s,a) => s+a.amount, 0).toLocaleString() },
          ].map(s => (
            <div key={s.label} className="elite-card rounded-2xl p-5">
              <p className="elite-label mb-1">{s.label}</p>
              <p className="font-display text-2xl font-bold text-navy">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Tab toggle */}
        <div
          className="flex gap-1 p-1 rounded-xl mb-6 w-fit"
          style={{
            background: 'rgba(11,30,51,0.06)',
            opacity: isVisible ? 1 : 0,
            transition: 'opacity 0.6s ease 0.2s',
          }}
        >
          {(['current', 'history'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="px-5 py-2 rounded-lg text-sm font-semibold transition-all"
              style={
                tab === t
                  ? { background: '#FFFFFF', color: '#0B1E33', boxShadow: '0 1px 6px rgba(11,30,51,0.08)' }
                  : { color: 'rgba(11,30,51,0.5)' }
              }
            >
              {t === 'current' ? `Active (${current.length})` : `History (${past.length})`}
            </button>
          ))}
        </div>

        {/* Application list */}
        {displayed.length === 0 ? (
          <div
            className="elite-card rounded-2xl p-12 text-center"
            style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.6s ease 0.25s' }}
          >
            <div className="w-14 h-14 rounded-full mx-auto mb-4 flex items-center justify-center"
              style={{ background: 'rgba(201,162,75,0.1)' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#C9A24B" strokeWidth="1.5" className="w-7 h-7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
              </svg>
            </div>
            <p className="text-navy font-semibold mb-1">
              {tab === 'current' ? 'No active applications' : 'No completed applications yet'}
            </p>
            <p className="text-slate text-sm">
              {tab === 'current'
                ? 'Apply for a loan above to get started.'
                : 'Completed loans will appear here.'}
            </p>
          </div>
        ) : (
          <div
            className="space-y-3"
            style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.6s ease 0.25s' }}
          >
            {displayed.map(app => {
              const isExpanded = activeApp === app.id
              return (
                <div
                  key={app.id}
                  className="elite-card rounded-2xl overflow-hidden transition-all duration-200"
                  style={{ border: isExpanded ? `1px solid rgba(201,162,75,0.3)` : undefined }}
                >
                  {/* Row */}
                  <button
                    className="w-full flex flex-wrap items-center gap-4 p-5 text-left"
                    onClick={() => setActiveApp(isExpanded ? null : app.id)}
                  >
                    {/* ID + date */}
                    <div className="min-w-[140px]">
                      <p className="font-semibold text-navy text-sm">{app.id}</p>
                      <p className="text-slate text-xs mt-0.5">{app.submittedAt}</p>
                    </div>

                    {/* Amount */}
                    <div className="min-w-[100px]">
                      <p className="elite-label">Amount</p>
                      <p className="font-display font-bold text-navy">{fmt(app.amount)}</p>
                    </div>

                    {/* Repayable */}
                    <div className="min-w-[110px]">
                      <p className="elite-label">Repayable</p>
                      <p className="font-semibold text-navy text-sm">{fmt(app.repayable)}</p>
                    </div>

                    {/* Term */}
                    <div className="min-w-[60px]">
                      <p className="elite-label">Term</p>
                      <p className="text-navy text-sm font-medium">{app.months}m</p>
                    </div>

                    {/* Status */}
                    <div className="flex-1 flex justify-between items-center gap-3">
                      <StatusPill status={app.status} />
                      <svg
                        viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"
                        strokeLinecap="round" className="w-4 h-4 text-slate shrink-0 transition-transform duration-300"
                        style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0)' }}
                      >
                        <path d="M3 6l5 4 5-4" />
                      </svg>
                    </div>
                  </button>

                  {/* Expanded detail */}
                  {isExpanded && (
                    <div className="px-5 pb-5 border-t" style={{ borderColor: 'rgba(11,30,51,0.07)' }}>
                      <div className="pt-4 grid sm:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <div>
                            <p className="elite-label">Applicant</p>
                            <p className="text-navy font-medium text-sm">{app.firstName} {app.surname}</p>
                          </div>
                          <div>
                            <p className="elite-label">Bank</p>
                            <p className="text-navy font-medium text-sm">{app.bankName}</p>
                          </div>
                          <div>
                            <p className="elite-label">Monthly Payment</p>
                            <p className="text-navy font-medium text-sm">{fmt(app.repayable / app.months)}</p>
                          </div>
                        </div>

                        {/* Status update (in-progress only) */}
                        {app.status !== 'completed' && (
                          <div>
                            <p className="elite-label mb-3">Update Status</p>
                            <div className="space-y-2">
                              {(Object.entries(STATUS_CFG) as [StatusKey, typeof STATUS_CFG[StatusKey]][]).map(([key, c]) => (
                                <button
                                  key={key}
                                  onClick={() => updateStatus(app.id, key)}
                                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-left transition-all"
                                  style={{
                                    background: app.status === key ? c.bg : 'rgba(11,30,51,0.03)',
                                    border: `1px solid ${app.status === key ? c.border : 'rgba(11,30,51,0.07)'}`,
                                    color: app.status === key ? c.color : 'rgba(11,30,51,0.55)',
                                  }}
                                >
                                  <span className="w-2 h-2 rounded-full shrink-0" style={{ background: c.dot }} />
                                  {c.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {app.status === 'completed' && (
                          <div className="flex items-center gap-3 p-4 rounded-xl" style={{ background: 'rgba(63,166,110,0.08)', border: '1px solid rgba(63,166,110,0.25)' }}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="#3FA66E" strokeWidth="2" className="w-8 h-8 shrink-0">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <div>
                              <p className="text-green font-semibold text-sm">Loan Settled</p>
                              <p className="text-green/70 text-xs">Thank you for choosing Elite Financials.</p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Timeline */}
                      <div className="mt-6 pt-4 border-t" style={{ borderColor: 'rgba(11,30,51,0.07)' }}>
                        <div className="flex items-center">
                          {(['pending', 'awaiting', 'completed'] as StatusKey[]).map((s, i, arr) => {
                            const reached = ['pending','awaiting','completed'].indexOf(app.status) >= i
                            const label   = ['Pending','Awaiting Payment','Completed']
                            return (
                              <div key={s} className="flex items-center flex-1 last:flex-none">
                                <div className="flex flex-col items-center gap-1">
                                  <div
                                    className="w-4 h-4 rounded-full border-2 transition-all duration-300"
                                    style={reached
                                      ? { background: STATUS_CFG[s].dot, borderColor: STATUS_CFG[s].dot }
                                      : { background: 'transparent', borderColor: 'rgba(11,30,51,0.15)' }
                                    }
                                  />
                                  <span className="text-[9px] text-slate whitespace-nowrap">{label[i]}</span>
                                </div>
                                {i < arr.length - 1 && (
                                  <div
                                    className="flex-1 h-px mx-1 mb-4 transition-all duration-300"
                                    style={{
                                      background: ['pending','awaiting','completed'].indexOf(app.status) > i
                                        ? '#C9A24B' : 'rgba(11,30,51,0.1)',
                                    }}
                                  />
                                )}
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
