import { useState, useRef } from 'react'
import { useAuth } from '../context/AuthContext'

const BANKS = [
  'ABSA', 'Capitec Bank', 'First National Bank (FNB)', 'Nedbank',
  'Standard Bank', 'African Bank', 'TymeBank', 'Investec',
  'Discovery Bank', 'Bidvest Bank', 'Other',
]

const MONTHLY_RATE = 0.025

function fmt(n: number) {
  return 'R ' + n.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

const POLICIES = [
  {
    id: 'loan-agreement', title: 'Loan Agreement',
    summary: 'By accepting, you agree to repay the loan amount plus 30% per annum flat interest on the agreed payment dates. Early settlement carries no penalty. Governed by the National Credit Act 34 of 2005.',
  },
  {
    id: 'credit-policy', title: 'Credit Policy',
    summary: 'Elite Financials assesses all applicants per the National Credit Act. We perform affordability checks and reserve the right to decline any application. Credit information may be shared with registered credit bureaux as required by law.',
  },
  {
    id: 'debt-collection', title: 'Debt Collection Policy',
    summary: 'In the event of default, Elite Financials will contact you to arrange a payment plan before any collection action. We follow the Debt Collectors Act 114 of 1998.',
  },
  {
    id: 'popia', title: 'Privacy Policy (POPIA)',
    summary: 'Your personal information is collected for loan processing only and will never be sold. You may request access to or deletion of your data at any time by contacting our Information Officer.',
  },
]

const STEPS = ['Personal Details', 'Loan Details', 'Banking Details', 'Legal Consent']

interface FormData {
  firstName: string; surname: string; idNumber: string
  contact: string; altContact: string; idFile: File | null
  loanAmount: number; requestedDate: string; paymentDate: string; loanMonths: number
  bankName: string; accountNumber: string
  consents: Record<string, boolean>
  expandedPolicy: string | null
}

function LoginGate() {
  const { setShowLogin } = useAuth()
  return (
    <section id="apply" className="py-24 px-6 lg:px-8" style={{ background: '#FAF8F3' }}>
      <div className="max-w-lg mx-auto text-center">
        <div
          className="elite-card rounded-3xl p-12"
          style={{ border: '1px solid rgba(201,162,75,0.2)' }}
        >
          <div
            className="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center"
            style={{ background: 'rgba(201,162,75,0.1)', border: '1.5px solid rgba(201,162,75,0.3)' }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="#C9A24B" strokeWidth="1.5" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
            </svg>
          </div>
          <h3 className="font-display text-2xl font-bold text-navy mb-3">Sign In to Apply</h3>
          <p className="text-slate text-sm leading-relaxed mb-8">
            Create a free account or sign in to apply for your loan. Your
            account lets you track your application and view your history.
          </p>
          <button
            onClick={() => setShowLogin(true)}
            className="gold-shimmer-btn rounded-xl px-8 py-3.5 text-sm w-full"
          >
            Sign In / Create Account
          </button>
          <p className="text-navy/40 text-xs mt-4">Free · Takes 30 seconds · POPIA protected</p>
        </div>
      </div>
    </section>
  )
}

export default function ApplicationForm() {
  const { user, addApplication } = useAuth()
  const [step, setStep]           = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const fileRef                   = useRef<HTMLInputElement>(null)
  const [dragging, setDragging]   = useState(false)

  const [form, setForm] = useState<FormData>({
    firstName: user?.name.split(' ')[0] ?? '',
    surname:   user?.name.split(' ').slice(1).join(' ') ?? '',
    idNumber: '', contact: user?.phone ?? '', altContact: '',
    idFile: null, loanAmount: 5000, requestedDate: '', paymentDate: '', loanMonths: 3,
    bankName: '', accountNumber: '',
    consents: { 'loan-agreement': false, 'credit-policy': false, 'debt-collection': false, popia: false },
    expandedPolicy: null,
  })

  const set = (k: keyof FormData, v: unknown) => setForm(f => ({ ...f, [k]: v }))

  const repayable   = form.loanAmount * (1 + MONTHLY_RATE * form.loanMonths)
  const allConsents = Object.values(form.consents).every(Boolean)
  const amountPct   = ((form.loanAmount - 500) / (20000 - 500)) * 100

  if (!user) return <LoginGate />

  function handleFile(file: File | null) {
    if (!file) return
    if (!['application/pdf','image/jpeg','image/png'].includes(file.type)) {
      alert('Please upload a PDF, JPG, or PNG file.'); return
    }
    set('idFile', file)
  }

  const handleSubmit = () => {
    addApplication({
      firstName:   form.firstName,
      surname:     form.surname,
      amount:      form.loanAmount,
      months:      form.loanMonths,
      repayable,
      bankName:    form.bankName || 'Not specified',
    })
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section id="apply" className="py-24 px-6 lg:px-8" style={{ background: '#FAF8F3' }}>
        <div
          className="max-w-lg mx-auto text-center elite-card rounded-3xl p-12"
          style={{ border: '1px solid rgba(63,166,110,0.25)', animation: 'scale-in 0.4s ease forwards' }}
        >
          <div className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center"
            style={{ background: 'rgba(63,166,110,0.1)', border: '2px solid #3FA66E' }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#3FA66E" strokeWidth="2" className="w-10 h-10">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="font-display text-3xl font-bold text-navy mb-3">Application Received</h3>
          <p className="text-slate text-sm leading-relaxed mb-8">
            Thank you, <strong className="text-navy">{form.firstName}</strong>. Our team will assess your
            application and contact you within one business day.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => document.querySelector('#dashboard')?.scrollIntoView({ behavior: 'smooth' })}
              className="gold-shimmer-btn rounded-xl px-6 py-3 text-sm"
            >
              Track My Application
            </button>
            <button
              onClick={() => { setSubmitted(false); setStep(0) }}
              className="ghost-btn rounded-xl px-6 py-3 text-sm"
            >
              Submit Another
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="apply" className="py-24 px-6 lg:px-8" style={{ background: '#FAF8F3' }}>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <p className="brand-divider mb-3">Apply Now</p>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-navy mb-3">
            Your Loan Application
          </h2>
          <p className="text-slate text-sm">
            Step {step + 1} of {STEPS.length} — <span className="text-navy font-medium">{STEPS[step]}</span>
          </p>
        </div>

        {/* Progress bar */}
        <div className="rounded-full h-1.5 mb-3 overflow-hidden" style={{ background: 'rgba(201,162,75,0.12)' }}>
          <div className="h-full rounded-full transition-all duration-500"
            style={{ width: `${((step+1)/STEPS.length)*100}%`, background: 'linear-gradient(90deg,#C9A24B,#E8C97A)' }} />
        </div>

        {/* Step tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-1">
          {STEPS.map((s, i) => (
            <button key={s} onClick={() => i < step && setStep(i)}
              className="shrink-0 text-[11px] rounded-lg px-3 py-2 font-semibold tracking-wide transition-all"
              style={
                i === step ? { background: 'linear-gradient(135deg,#C9A24B,#E8C97A)', color: '#0B1E33' }
                : i < step ? { border: '1px solid rgba(201,162,75,0.4)', color: '#C9A24B', cursor: 'pointer' }
                : { border: '1px solid rgba(11,30,51,0.08)', color: 'rgba(11,30,51,0.35)', cursor: 'default' }
              }>
              {i+1}. {s}
            </button>
          ))}
        </div>

        <div className="elite-card rounded-3xl p-8" style={{ border: '1px solid rgba(201,162,75,0.15)' }}>
          {/* Step 1 */}
          {step === 0 && (
            <div className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="elite-label">Full Names</label>
                  <input className="elite-input" placeholder="e.g. Nomvula" value={form.firstName} onChange={e => set('firstName', e.target.value)} />
                </div>
                <div>
                  <label className="elite-label">Surname</label>
                  <input className="elite-input" placeholder="e.g. Dlamini" value={form.surname} onChange={e => set('surname', e.target.value)} />
                </div>
              </div>
              <div>
                <label className="elite-label">South African ID Number</label>
                <input className="elite-input" placeholder="13-digit ID number" maxLength={13}
                  value={form.idNumber} onChange={e => set('idNumber', e.target.value.replace(/\D/g,''))} />
              </div>
              <div>
                <label className="elite-label">ID Document Upload</label>
                <div
                  onDragOver={e => { e.preventDefault(); setDragging(true) }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={e => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]??null) }}
                  onClick={() => fileRef.current?.click()}
                  className="rounded-xl border-2 border-dashed p-7 text-center cursor-pointer transition-all"
                  style={{
                    borderColor: dragging ? '#C9A24B' : form.idFile ? '#3FA66E' : 'rgba(11,30,51,0.12)',
                    background: dragging ? 'rgba(201,162,75,0.04)' : form.idFile ? 'rgba(63,166,110,0.04)' : 'transparent',
                  }}
                >
                  <input ref={fileRef} type="file" accept=".pdf,.jpg,.jpeg,.png" className="hidden"
                    onChange={e => handleFile(e.target.files?.[0]??null)} />
                  {form.idFile ? (
                    <div className="flex items-center justify-center gap-3">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: 'rgba(63,166,110,0.12)' }}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="#3FA66E" strokeWidth="2" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div className="text-left">
                        <p className="font-semibold text-sm" style={{ color: '#2D7A54' }}>{form.idFile.name}</p>
                        <p className="text-slate text-xs">{(form.idFile.size/1024).toFixed(1)} KB · Click to replace</p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="w-11 h-11 rounded-xl mx-auto mb-3 flex items-center justify-center"
                        style={{ background: 'rgba(201,162,75,0.08)', border: '1px solid rgba(201,162,75,0.2)' }}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="#C9A24B" strokeWidth="1.5" className="w-6 h-6">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                        </svg>
                      </div>
                      <p className="text-navy/50 text-sm mb-1">Drag & drop or <span className="text-gold underline">browse files</span></p>
                      <p className="text-slate text-xs">PDF, JPG, or PNG</p>
                    </>
                  )}
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="elite-label">Contact Number</label>
                  <input className="elite-input" type="tel" placeholder="e.g. 072 123 4567" value={form.contact} onChange={e => set('contact', e.target.value)} />
                </div>
                <div>
                  <label className="elite-label">Alternative Contact</label>
                  <input className="elite-input" type="tel" placeholder="e.g. 011 456 7890" value={form.altContact} onChange={e => set('altContact', e.target.value)} />
                </div>
              </div>
            </div>
          )}

          {/* Step 2 */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-end mb-3">
                  <label className="elite-label">Loan Amount</label>
                  <span className="font-display text-3xl font-bold text-gradient-gold">R {form.loanAmount.toLocaleString()}</span>
                </div>
                <input type="range" min={500} max={20000} step={500} value={form.loanAmount}
                  onChange={e => set('loanAmount', Number(e.target.value))}
                  style={{ background: `linear-gradient(to right,#C9A24B ${amountPct}%,rgba(201,162,75,0.15) ${amountPct}%)` }} />
                <div className="flex justify-between text-navy/40 text-xs mt-2"><span>R 500</span><span>R 20,000</span></div>
              </div>
              <div>
                <label className="elite-label mb-2 block">Repayment Term</label>
                <div className="grid grid-cols-6 gap-2">
                  {[1,2,3,4,5,6].map(m => (
                    <button key={m} onClick={() => set('loanMonths', m)}
                      className="rounded-xl py-3 text-sm font-semibold transition-all"
                      style={form.loanMonths === m
                        ? { background: 'linear-gradient(135deg,#C9A24B,#E8C97A)', color: '#0B1E33' }
                        : { border: '1.5px solid rgba(11,30,51,0.1)', color: 'rgba(11,30,51,0.45)' }
                      }>{m}m</button>
                  ))}
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="elite-label">Requested Date</label>
                  <input type="date" className="elite-input" value={form.requestedDate} onChange={e => set('requestedDate', e.target.value)} />
                </div>
                <div>
                  <label className="elite-label">Payment Date</label>
                  <input type="date" className="elite-input" value={form.paymentDate} onChange={e => set('paymentDate', e.target.value)} />
                </div>
              </div>
              <div>
                <label className="elite-label">Total Repayable Amount</label>
                <div className="elite-input font-display text-2xl font-bold text-navy" style={{ pointerEvents:'none', background:'#F5F2EB' }}>
                  {fmt(repayable)}
                </div>
                <p className="text-slate text-xs mt-1.5">30% flat rate · {form.loanMonths}m · {fmt(repayable/form.loanMonths)}/month</p>
              </div>
            </div>
          )}

          {/* Step 3 */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <label className="elite-label">Bank Name</label>
                <select className="elite-select" value={form.bankName} onChange={e => set('bankName', e.target.value)}>
                  <option value="">Select your bank…</option>
                  {BANKS.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
              <div>
                <label className="elite-label">Account Number</label>
                <input className="elite-input" placeholder="Your bank account number"
                  value={form.accountNumber} onChange={e => set('accountNumber', e.target.value.replace(/\D/g,''))} />
              </div>
              <div className="flex items-start gap-3 p-4 rounded-xl text-xs text-navy/50 leading-relaxed"
                style={{ background: 'rgba(201,162,75,0.05)', border: '1px solid rgba(201,162,75,0.15)' }}>
                <svg viewBox="0 0 20 20" fill="none" stroke="#C9A24B" strokeWidth="1.5" className="w-5 h-5 shrink-0 mt-0.5 opacity-60">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
                </svg>
                Funds are deposited into this account upon approval. Must be active and in your own name.
              </div>
            </div>
          )}

          {/* Step 4: Legal */}
          {step === 3 && (
            <div className="space-y-5">
              <p className="text-slate text-sm">Read and accept all four agreements to activate the Submit button.</p>
              <div className="space-y-3">
                {POLICIES.map(p => (
                  <div key={p.id} className="rounded-xl overflow-hidden transition-all"
                    style={{ border: `1px solid ${form.consents[p.id] ? 'rgba(63,166,110,0.3)' : 'rgba(11,30,51,0.1)'}` }}>
                    <div className="flex items-center gap-4 p-4 cursor-pointer select-none"
                      onClick={() => set('consents', { ...form.consents, [p.id]: !form.consents[p.id] })}>
                      <div className="w-5 h-5 rounded flex items-center justify-center shrink-0 transition-all"
                        style={form.consents[p.id] ? { background: '#3FA66E' } : { border: '1.5px solid rgba(11,30,51,0.2)' }}>
                        {form.consents[p.id] && (
                          <svg viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth="2.5" className="w-3 h-3">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2 6l3 3 5-5" />
                          </svg>
                        )}
                      </div>
                      <span className="font-semibold text-sm flex-1" style={{ color: form.consents[p.id] ? '#2D7A54' : '#0B1E33' }}>{p.title}</span>
                      <button type="button"
                        onClick={e => { e.stopPropagation(); set('expandedPolicy', form.expandedPolicy===p.id?null:p.id) }}
                        className="text-xs underline underline-offset-2 shrink-0 text-gold/70 hover:text-gold transition-colors">
                        {form.expandedPolicy===p.id?'Hide':'Read'}
                      </button>
                    </div>
                    {form.expandedPolicy===p.id && (
                      <div className="px-4 pb-4 border-t" style={{ borderColor:'rgba(11,30,51,0.06)' }}>
                        <p className="text-slate text-xs leading-relaxed pt-3">{p.summary}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex gap-3 mt-8 pt-6 border-t" style={{ borderColor:'rgba(11,30,51,0.07)' }}>
            {step > 0 && (
              <button onClick={() => setStep(s=>s-1)} className="ghost-btn rounded-xl px-6 py-3 text-sm flex-none">← Back</button>
            )}
            {step < STEPS.length-1 ? (
              <button onClick={() => setStep(s=>s+1)} className="gold-shimmer-btn rounded-xl px-6 py-3 text-sm flex-1">Continue →</button>
            ) : (
              <button disabled={!allConsents} onClick={handleSubmit}
                className="gold-shimmer-btn rounded-xl px-6 py-3 text-sm flex-1 font-bold">
                Submit My Application
              </button>
            )}
          </div>
          <p className="flex items-center gap-1.5 text-[11px] text-slate/50 mt-4 justify-center">
            <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5 text-gold/50">
              <rect x="2" y="6" width="10" height="7" rx="1.5" /><path d="M4.5 6V4.5a2.5 2.5 0 015 0V6" strokeLinecap="round"/>
            </svg>
            Bank-grade encryption · POPIA protected · NCA aligned
          </p>
        </div>
      </div>
    </section>
  )
}
