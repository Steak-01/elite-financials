    import { useScrollAnimation } from '../hooks/useScrollAnimation'

const ITEMS = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.955 11.955 0 003 12c0 6.627 5.373 12 12 12s12-5.373 12-12c0-2.126-.553-4.125-1.524-5.863" />
      </svg>
    ),
    title: 'Secure & Verified',
    body:  'Bank-grade encryption on every transaction and submission.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <circle cx="12" cy="12" r="9.25" />
        <path strokeLinecap="round" d="M12 6.5v5.75l3.5 2.25" />
      </svg>
    ),
    title: 'Fast Approval',
    body:  'Most applications reviewed within one business day.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25M3.75 6l16.5 9M3.75 15l16.5-9" />
        <rect x="2" y="2" width="20" height="20" rx="3" />
      </svg>
    ),
    title: 'Fair Terms',
    body:  '30% flat rate, no hidden fees. Every rand is accounted for.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
    title: '100% Confidential',
    body:  'Your data is POPIA-protected and never shared without consent.',
  },
]

export default function TrustBar() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section style={{ background: '#FAF8F3' }} className="py-20 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className="hairline-rule mb-14" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {ITEMS.map((item, i) => (
            <div
              key={item.title}
              className="flex flex-col items-center text-center gap-4"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'none' : 'translateY(24px)',
                transition: `opacity 0.6s ease ${i * 0.12}s, transform 0.6s ease ${i * 0.12}s`,
              }}
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-gold"
                style={{ background: 'rgba(201,162,75,0.08)', border: '1px solid rgba(201,162,75,0.18)' }}
              >
                {item.icon}
              </div>
              <div>
                <h3 className="font-display font-semibold text-navy text-lg mb-1">{item.title}</h3>
                <p className="text-slate text-sm leading-relaxed">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="hairline-rule mt-14" />
      </div>
    </section>
  )
}
