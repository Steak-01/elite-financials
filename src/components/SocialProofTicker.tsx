const ITEMS = [
  'Tshepiso M., Soweto — Approved in 6 hours',
  '4.9 / 5 Average Client Rating',
  'Refilwe N., Durban — R12,000 funded same day',
  'POPIA Compliant · All data encrypted',
  'Marco V., Cape Town — Approved in under 24 hours',
  'NCA Aligned · No reckless lending',
  'Sipho K., Pretoria — Hassle-free 3-month loan',
  '1,000+ South Africans financed',
  'Nomvula D., Bloemfontein — Second loan approved',
  'FSP Registered · Transparent 30% flat rate',
]

const DOUBLED = [...ITEMS, ...ITEMS]

export default function SocialProofTicker() {
  return (
    <div
      className="relative overflow-hidden py-3 border-y"
      style={{
        background: 'rgba(201,162,75,0.04)',
        borderColor: 'rgba(201,162,75,0.15)',
      }}
    >
      <div className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to right,#FFFFFF,transparent)' }} />
      <div className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to left,#FFFFFF,transparent)' }} />

      <div className="flex animate-ticker whitespace-nowrap">
        {DOUBLED.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-3 px-6 text-xs font-medium shrink-0"
            style={{ color: 'rgba(11,30,51,0.45)' }}
          >
            <span className="text-gold/60">·</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
