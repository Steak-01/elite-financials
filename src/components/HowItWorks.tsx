import { useScrollAnimation } from '../hooks/useScrollAnimation'

const STEPS = [
  { num: '01', title: 'Create an Account', body: 'Sign up free in seconds — just your name, email, and contact number.', tag: '< 1 minute' },
  { num: '02', title: 'Apply Online',       body: 'Complete our secure multi-step form in about 2 minutes. No branch visits.', tag: '~2 minutes' },
  { num: '03', title: 'Get Assessed',       body: 'Our team reviews your affordability same-day. We check your income, not just your score.', tag: 'Same Day' },
  { num: '04', title: 'Get Paid',           body: 'Funds deposited directly into your South African bank account upon approval.', tag: '24–48 Hours' },
]

export default function HowItWorks() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <section id="how-it-works" className="py-24 px-6 lg:px-8" style={{ background: '#FAF8F3' }}>
      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className="text-center mb-16"
          style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.6s ease' }}>
          <p className="brand-divider mb-3">The Process</p>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-navy mb-4">
            How It Works
          </h2>
          <p className="text-navy/55 text-base max-w-xl mx-auto">
            Four steps stand between you and the cash you need. Most clients are
            funded within one business day.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Desktop connector */}
          <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px"
            style={{ background: 'linear-gradient(90deg, rgba(201,162,75,0.12), rgba(201,162,75,0.4), rgba(201,162,75,0.12))' }} />

          {STEPS.map((step, i) => (
            <div
              key={step.num}
              className="elite-card card-lift rounded-2xl p-6 flex flex-col gap-4"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'none' : 'translateY(28px)',
                transition: `opacity 0.6s ease ${i * 0.14}s, transform 0.6s ease ${i * 0.14}s`,
              }}
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center font-display font-bold text-navy text-lg self-start"
                style={{ background: 'linear-gradient(135deg,#C9A24B,#E8C97A)', boxShadow: '0 4px 16px rgba(201,162,75,0.35)' }}
              >
                {step.num}
              </div>
              <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-gold/75 -mt-1">
                {step.tag}
              </span>
              <h3 className="font-display font-bold text-navy text-xl">{step.title}</h3>
              <p className="text-slate text-sm leading-relaxed flex-1">{step.body}</p>
            </div>
          ))}
        </div>

        <div
          className="text-center mt-12"
          style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.6s ease 0.6s' }}
        >
          <button
            onClick={() => document.querySelector('#apply')?.scrollIntoView({ behavior: 'smooth' })}
            className="gold-shimmer-btn rounded-xl px-8 py-4 text-sm"
          >
            Start My Application
          </button>
        </div>
      </div>
    </section>
  )
}
