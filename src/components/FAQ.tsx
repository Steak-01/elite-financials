import { useState } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const FAQS = [
  { q: 'How much can I borrow and for how long?', a: 'Elite Financials offers cash loans from R500 to R20,000. Repayment terms range from 1 to 6 months, tailored to your affordability assessment.' },
  { q: 'What is the interest rate?', a: 'We charge a flat 30% per annum interest rate — no initiation fees, no service fees, no balloon payments. Every rand is disclosed before you sign.' },
  { q: 'How quickly will I receive the funds?', a: 'Most applications are assessed within one business day. Once approved, funds are deposited directly into your South African bank account — often the same day.' },
  { q: 'What documents do I need to apply?', a: 'You need a valid South African ID, proof of residence not older than 3 months, proof of income (payslip or bank statements), and an active SA bank account.' },
  { q: 'Do I need an account to apply?', a: 'Yes — creating a free account lets us verify your identity, send you status updates, and give you a full history of your applications. Registration takes under 60 seconds.' },
  { q: 'Will applying affect my credit score?', a: 'Our initial affordability check is a soft inquiry and does not affect your credit score. A formal credit check is only conducted upon offer acceptance.' },
  { q: 'What happens if I can\'t repay on time?', a: 'Contact us immediately — we would rather arrange a payment plan than escalate. Our debt collection policy follows a structured, dignified process.' },
  { q: 'Is my personal information safe?', a: 'Absolutely. All data is encrypted in transit and at rest. We are fully POPIA-compliant and never share your information with third parties without your explicit consent.' },
]

export default function FAQ() {
  const { ref, isVisible } = useScrollAnimation(0.1)
  const [open, setOpen] = useState<number|null>(0)

  return (
    <section id="faq" className="py-24 px-6 lg:px-8" style={{ background: '#FAF8F3' }}>
      <div className="max-w-3xl mx-auto" ref={ref}>
        <div className="text-center mb-12"
          style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.6s ease' }}>
          <p className="brand-divider mb-3">Frequently Asked Questions</p>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-navy mb-4">Got Questions?</h2>
          <p className="text-navy/55 text-base max-w-md mx-auto">Transparency is our policy.</p>
        </div>

        <div className="space-y-2.5"
          style={{ opacity: isVisible ? 1 : 0, transform: isVisible?'none':'translateY(20px)', transition:'opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s' }}>
          {FAQS.map((faq, i) => (
            <div key={i} className="rounded-2xl overflow-hidden transition-all duration-200"
              style={{ border: `1px solid ${open===i?'rgba(201,162,75,0.3)':'rgba(11,30,51,0.07)'}`, background: open===i?'#FFFFFF':'rgba(11,30,51,0.01)' }}>
              <button
                className="w-full flex items-center justify-between gap-4 p-5 text-left"
                onClick={() => setOpen(open===i?null:i)}
                aria-expanded={open===i}
              >
                <span className="font-semibold text-sm leading-snug" style={{ color: open===i?'#C9A24B':'#0B1E33' }}>
                  {faq.q}
                </span>
                <span className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-300"
                  style={{ background: open===i?'#C9A24B':'rgba(201,162,75,0.1)', transform: open===i?'rotate(45deg)':'rotate(0)' }}>
                  <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5"
                    stroke={open===i?'#0B1E33':'#C9A24B'} strokeWidth="2.5" strokeLinecap="round">
                    <path d="M8 3v10M3 8h10" />
                  </svg>
                </span>
              </button>
              <div className="overflow-hidden transition-all duration-300" style={{ maxHeight: open===i?'300px':'0px' }}>
                <div className="px-5 pb-5">
                  <div className="hairline-navy mb-3" />
                  <p className="text-slate text-sm leading-relaxed">{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-slate text-sm mb-4">Still have questions?</p>
          <a href="mailto:info@elitefinancials.co.za" className="ghost-btn rounded-xl px-6 py-3 text-sm inline-block">
            Email Us Directly
          </a>
        </div>
      </div>
    </section>
  )
}
