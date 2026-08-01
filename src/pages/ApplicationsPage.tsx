import { useState } from 'react'
import { useAuth, type Application } from '../context/AuthContext'
import { Link } from 'react-router'

type StatusKey = Application['status']

const STATUS_CFG: Record<StatusKey, { label: string; dot: string; bg: string; border: string; text: string; color: string }> = {
  pending:   { label: 'Pending Review',   dot: '#F59E0B', bg: 'rgba(245,158,11,0.08)',   border: 'rgba(245,158,11,0.25)',   text: '#B45309', color: '#B45309' },
  awaiting:  { label: 'Awaiting Payment', dot: '#C9A24B', bg: 'rgba(201,162,75,0.08)',   border: 'rgba(201,162,75,0.3)',    text: '#92740A', color: '#92740A' },
  completed: { label: 'Completed',        dot: '#3FA66E', bg: 'rgba(63,166,110,0.08)',   border: 'rgba(63,166,110,0.25)',   text: '#2D7A54', color: '#2D7A54' },
}

function fmt(n: number) {
  return 'R ' + n.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function StatusPill({ status }: { status: StatusKey }) {
  const c = STATUS_CFG[status]
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
      style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.text }}>
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: c.dot }} />
      {c.label}
    </span>
  )
}

const TABS: { key: 'all' | StatusKey; label: string }[] = [
  { key: 'all',       label: 'All' },
  { key: 'pending',   label: 'Pending' },
  { key: 'awaiting',  label: 'Awaiting' },
  { key: 'completed', label: 'Completed' },
]

export default function ApplicationsPage() {
  const { getApplications, updateStatus } = useAuth()
  const [tab, setTab] = useState<'all' | StatusKey>('all')
  const [expanded, setExpanded] = useState<string | null>(null)

  const all  = getApplications()
  const list = tab === 'all' ? all : all.filter(a => a.status === tab)

  return (
    <div className="p-6 lg:p-10 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-navy">My Applications</h1>
          <p className="text-navy/45 text-sm mt-1">{all.length} application{all.length !== 1 ? 's' : ''} in total</p>
        </div>
        <Link to="/app/apply" className="gold-shimmer-btn rounded-xl px-5 py-3 text-sm shrink-0">
          + New Application
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {TABS.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className="shrink-0 rounded-xl px-4 py-2 text-sm font-semibold transition-all"
            style={
              tab === t.key
                ? { background: '#0B1E33', color: '#FAF8F3' }
                : { background: '#FFFFFF', border: '1px solid rgba(11,30,51,0.1)', color: 'rgba(11,30,51,0.55)' }
            }
          >
            {t.label}
            {t.key !== 'all' && (
              <span
                className="ml-2 rounded-full px-1.5 py-0.5 text-[10px] font-bold"
                style={{ background: tab === t.key ? 'rgba(201,162,75,0.25)' : 'rgba(11,30,51,0.06)', color: tab === t.key ? '#C9A24B' : 'rgba(11,30,51,0.4)' }}
              >
                {all.filter(a => a.status === t.key).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* List */}
      {list.length === 0 ? (
        <div className="bg-white rounded-2xl p-16 text-center" style={{ border: '1px solid rgba(11,30,51,0.07)' }}>
          <p className="text-navy font-semibold mb-2">No applications here yet</p>
          <p className="text-navy/45 text-sm mb-5">
            {tab === 'all' ? 'Start by applying for your first loan.' : `No ${tab} applications.`}
          </p>
          <Link to="/app/apply" className="gold-shimmer-btn rounded-xl px-5 py-3 text-sm inline-block">Apply Now</Link>
        </div>
      ) : (
        <div className="space-y-3">
          {list.map(app => (
            <div
              key={app.id}
              className="bg-white rounded-2xl overflow-hidden transition-all"
              style={{ border: `1px solid ${expanded === app.id ? 'rgba(201,162,75,0.3)' : 'rgba(11,30,51,0.07)'}` }}
            >
              {/* Row */}
              <button
                className="w-full flex flex-wrap items-center gap-x-6 gap-y-3 p-5 text-left"
                onClick={() => setExpanded(expanded === app.id ? null : app.id)}
              >
                <div className="min-w-[130px]">
                  <p className="font-semibold text-navy text-sm">{app.id}</p>
                  <p className="text-navy/40 text-xs mt-0.5">{app.submittedAt}</p>
                </div>
                <div className="min-w-[90px]">
                  <p className="text-navy/40 text-[10px] uppercase tracking-wide font-medium mb-0.5">Amount</p>
                  <p className="font-display font-bold text-navy">{fmt(app.amount)}</p>
                </div>
                <div className="min-w-[110px]">
                  <p className="text-navy/40 text-[10px] uppercase tracking-wide font-medium mb-0.5">Repayable</p>
                  <p className="font-semibold text-navy text-sm">{fmt(app.repayable)}</p>
                </div>
                <div className="min-w-[55px]">
                  <p className="text-navy/40 text-[10px] uppercase tracking-wide font-medium mb-0.5">Term</p>
                  <p className="text-navy text-sm font-medium">{app.months}m</p>
                </div>
                <div className="flex flex-1 items-center justify-between gap-4">
                  <StatusPill status={app.status} />
                  <svg viewBox="0 0 16 16" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round"
                    className="w-4 h-4 shrink-0 transition-transform duration-300"
                    style={{ transform: expanded === app.id ? 'rotate(180deg)' : 'rotate(0)' }}>
                    <path d="M3 6l5 4 5-4" />
                  </svg>
                </div>
              </button>

              {/* Expanded */}
              {expanded === app.id && (
                <div className="border-t px-5 pb-5" style={{ borderColor: 'rgba(11,30,51,0.07)' }}>
                  <div className="pt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Details */}
                    <div className="space-y-4">
                      <h3 className="text-navy/40 text-[10px] uppercase tracking-widest font-semibold">Applicant Details</h3>
                      {[
                        { label: 'Full Name',       value: `${app.firstName} ${app.surname}` },
                        { label: 'Bank',            value: app.bankName },
                        { label: 'Monthly Payment', value: fmt(app.repayable / app.months) },
                        { label: 'Application ID',  value: app.id },
                      ].map(r => (
                        <div key={r.label}>
                          <p className="text-navy/40 text-xs mb-0.5">{r.label}</p>
                          <p className="text-navy font-medium text-sm">{r.value}</p>
                        </div>
                      ))}
                    </div>

                    {/* Timeline */}
                    <div>
                      <h3 className="text-navy/40 text-[10px] uppercase tracking-widest font-semibold mb-4">Status Timeline</h3>
                      <div className="space-y-3">
                        {(['pending','awaiting','completed'] as StatusKey[]).map((s, i) => {
                          const c = STATUS_CFG[s]
                          const done = ['pending','awaiting','completed'].indexOf(app.status) >= i
                          return (
                            <div key={s} className="flex items-center gap-3">
                              <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                                style={{ background: done ? c.dot : 'rgba(11,30,51,0.08)' }}>
                                {done && (
                                  <svg viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth="2.5" className="w-3 h-3">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2 6l2.5 2.5 5.5-5" />
                                  </svg>
                                )}
                              </div>
                              <span className="text-sm font-medium" style={{ color: done ? c.color : 'rgba(11,30,51,0.3)' }}>{c.label}</span>
                            </div>
                          )
                        })}
                      </div>
                    </div>

                    {/* Status update */}
                    {app.status !== 'completed' && (
                      <div>
                        <h3 className="text-navy/40 text-[10px] uppercase tracking-widest font-semibold mb-4">Update Status</h3>
                        <div className="space-y-2">
                          {(Object.entries(STATUS_CFG) as [StatusKey, typeof STATUS_CFG[StatusKey]][]).map(([key, c]) => (
                            <button
                              key={key}
                              onClick={() => updateStatus(app.id, key)}
                              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-left transition-all"
                              style={{
                                background: app.status === key ? c.bg : 'rgba(11,30,51,0.02)',
                                border: `1px solid ${app.status === key ? c.border : 'rgba(11,30,51,0.06)'}`,
                                color: app.status === key ? c.color : 'rgba(11,30,51,0.5)',
                              }}
                            >
                              <span className="w-2 h-2 rounded-full shrink-0" style={{ background: c.dot }} />
                              {c.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
