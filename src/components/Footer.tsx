import { useState } from 'react'
import eliteLogo from '../imports/elite.jpeg'

const POLICY_CONTENT: Record<string, { title: string; body: string }> = {
  loan:   { title: 'Loan Agreement', body: 'This Loan Agreement is entered into between Elite Financials (Pty) Ltd ("Lender") and the applicant ("Borrower"). The Lender agrees to advance the approved loan amount at a flat annual interest rate of 30% per annum. The Borrower agrees to repay the total repayable amount on or before the agreed payment date. Early settlement carries no penalty. Default will result in a structured repayment plan being offered before any collection action is taken. This Agreement is governed by the National Credit Act 34 of 2005.' },
  credit: { title: 'Credit Policy', body: 'Elite Financials assesses all loan applications in accordance with the National Credit Act (NCA). We perform a comprehensive affordability assessment to ensure that any credit extended is within the Borrower\'s means. We reserve the right to decline any application without providing a reason. Credit information may be shared with registered credit bureaux as required by law. We do not practice reckless lending.' },
  debt:   { title: 'Debt Collection Policy', body: 'In the event of default, Elite Financials will first contact the Borrower to arrange a mutually agreeable payment plan. We follow all provisions of the Debt Collectors Act 114 of 1998 and subscribe to ethical collection practices. We will not make contact outside of permissible hours, use abusive language, or misrepresent our legal powers. Legal action is a last resort.' },
  popia:  { title: 'Privacy Policy (POPIA)', body: 'Elite Financials is committed to protecting your personal information in accordance with the Protection of Personal Information Act 4 of 2013 (POPIA). We collect only the information necessary to process your loan application. Your data will not be sold or shared with third parties without your explicit consent, except as required by law. You have the right to access, correct, or request deletion of your personal information at any time.' },
}

function Modal({ id, onClose }: { id: string; onClose: () => void }) {
  const c = POLICY_CONTENT[id]
  if (!c) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(11,30,51,0.4)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}>
      <div className="bg-white rounded-3xl p-8 max-w-lg w-full max-h-[80vh] overflow-y-auto"
        style={{ boxShadow: '0 24px 64px rgba(11,30,51,0.18)', animation: 'scale-in 0.3s ease forwards' }}
        onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-display text-xl font-bold text-navy">{c.title}</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center text-navy/40 hover:text-navy transition-colors"
            style={{ background: 'rgba(11,30,51,0.06)' }}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <path d="M4 4l8 8M12 4l-8 8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className="h-px mb-5" style={{ background: 'rgba(11,30,51,0.08)' }} />
        <p className="text-navy/60 text-sm leading-relaxed">{c.body}</p>
      </div>
    </div>
  )
}

export default function Footer() {
  const [modal, setModal] = useState<string | null>(null)

  return (
    <>
      {modal && <Modal id={modal} onClose={() => setModal(null)} />}

      <footer
        id="footer"
        style={{ background: '#FFFFFF', borderTop: '1px solid rgba(11,30,51,0.07)' }}
        className="pt-20 pb-6 px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
            {/* Brand */}
            <div className="lg:col-span-2">
              <img src={eliteLogo} alt="Elite Financials" className="h-10 w-auto object-contain block mb-5" style={{ maxWidth: 180 }} />
              <p className="text-navy/50 text-sm leading-relaxed max-w-sm mb-5">
                Quick Cash. Easy Process. Better Tomorrow. South Africa&apos;s dignified
                cash loan provider — transparent rates, fast approvals, fair terms.
              </p>
              <p className="font-display italic text-gold/70 text-sm">
                &ldquo;Lending should feel dignified, not desperate.&rdquo;
              </p>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-[10px] uppercase tracking-widest font-bold mb-5" style={{ color: '#C9A24B' }}>Contact Us</h4>
              <ul className="space-y-3">
                {[
                  '📞 +27 11 000 0000',
                  '📞 +27 82 000 0000',
                  '✉ info@elitefinancials.co.za',
                  '📍 Johannesburg, Gauteng',
                ].map(c => (
                  <li key={c} className="text-navy/50 text-sm">{c}</li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-[10px] uppercase tracking-widest font-bold mb-5" style={{ color: '#C9A24B' }}>Legal</h4>
              <ul className="space-y-3">
                {[
                  { id: 'loan',   label: 'Loan Agreement' },
                  { id: 'credit', label: 'Credit Policy' },
                  { id: 'debt',   label: 'Debt Collection Policy' },
                  { id: 'popia',  label: 'Privacy Policy (POPIA)' },
                ].map(l => (
                  <li key={l.id}>
                    <button
                      onClick={() => setModal(l.id)}
                      className="text-navy/50 hover:text-gold transition-colors text-sm text-left underline underline-offset-2"
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="h-px mb-6" style={{ background: 'rgba(11,30,51,0.07)' }} />

          <div
            className="rounded-xl p-5 mb-8 text-xs leading-relaxed"
            style={{
              background: 'rgba(201,162,75,0.04)',
              border: '1px solid rgba(201,162,75,0.15)',
              color: 'rgba(11,30,51,0.45)',
            }}
          >
            <strong style={{ color: 'rgba(11,30,51,0.65)' }}>Regulatory Disclaimer:</strong> Elite Financials (Pty) Ltd is a registered credit provider in terms of the National Credit Act 34 of 2005. NCR Registration Number: [NCRCP XXXXX]. All credit is subject to affordability assessment and approval. Lending to persons under 18 is prohibited. If you are struggling with debt, contact the National Debt Helpline: 0861 663 936.
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-navy/35 text-xs">© 2025 Elite Financials (Pty) Ltd. All rights reserved.</p>
            <div className="flex gap-5 text-xs text-navy/35">
              {['Facebook', 'Instagram', 'WhatsApp', 'LinkedIn'].map(s => (
                <button key={s} className="hover:text-gold transition-colors">{s}</button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
