import { useState } from 'react'
import { useNavigate } from 'react-router'
import eliteLogo from '../imports/elite.jpeg'
import { useAuth } from '../context/AuthContext'

export default function LoginModal() {
  const { showLogin, setShowLogin, login, register } = useAuth()
  const navigate = useNavigate()
  const [tab, setTab]         = useState<'in' | 'up'>('in')
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)

  // Sign in fields
  const [email, setEmail]   = useState('')
  const [pass, setPass]     = useState('')

  // Register fields
  const [name, setName]     = useState('')
  const [rEmail, setREmail] = useState('')
  const [phone, setPhone]   = useState('')
  const [rPass, setRPass]   = useState('')
  const [rPass2, setRPass2] = useState('')

  if (!showLogin) return null

  const reset = () => {
    setError(''); setEmail(''); setPass('')
    setName(''); setREmail(''); setPhone(''); setRPass(''); setRPass2('')
  }

  const close = () => { setShowLogin(false); reset() }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault(); setError(''); setLoading(true)
    const res = await login(email, pass)
    setLoading(false)
    if (!res.ok) { setError(res.error ?? 'Login failed.'); return }
    setShowLogin(false)
    navigate('/app/dashboard')
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault(); setError('')
    if (rPass !== rPass2) { setError('Passwords do not match.'); return }
    if (rPass.length < 6)  { setError('Password must be at least 6 characters.'); return }
    setLoading(true)
    const res = await register(name.trim(), rEmail.trim(), phone.trim(), rPass)
    setLoading(false)
    if (!res.ok) { setError(res.error ?? 'Registration failed.'); return }
    setShowLogin(false)
    navigate('/app/dashboard')
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(7,18,32,0.55)', backdropFilter: 'blur(8px)' }}
      onClick={close}
    >
      <div
        className="w-full max-w-md rounded-3xl overflow-hidden"
        style={{
          background: '#FFFFFF',
          boxShadow: '0 32px 80px rgba(11,30,51,0.22)',
          animation: 'scale-in 0.35s ease forwards',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Gold top accent */}
        <div style={{ height: 4, background: 'linear-gradient(90deg,#C9A24B,#E8C97A,#C9A24B)' }} />

        <div className="p-8">
          {/* Logo */}
          <div className="flex justify-between items-start mb-6">
            <img src={eliteLogo} alt="Elite Financials" className="h-10 w-auto object-contain" />
            <button
              onClick={close}
              className="w-8 h-8 rounded-full flex items-center justify-center text-slate hover:text-navy transition-colors"
              style={{ background: 'rgba(11,30,51,0.06)' }}
              aria-label="Close"
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                <path d="M4 4l8 8M12 4l-8 8" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="hairline-navy mb-6" />

          {/* Tabs */}
          <div className="flex gap-1 p-1 rounded-xl mb-6" style={{ background: '#F5F2EB' }}>
            {(['in', 'up'] as const).map(t => (
              <button
                key={t}
                onClick={() => { setTab(t); reset() }}
                className="flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all"
                style={tab === t
                  ? { background: '#FFFFFF', color: '#0B1E33', boxShadow: '0 1px 6px rgba(11,30,51,0.1)' }
                  : { color: 'rgba(11,30,51,0.5)' }
                }
              >
                {t === 'in' ? 'Sign In' : 'Create Account'}
              </button>
            ))}
          </div>

          {/* Sign In form */}
          {tab === 'in' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="elite-label">Email Address</label>
                <input type="email" className="elite-input" placeholder="you@email.com"
                  value={email} onChange={e => setEmail(e.target.value)} required />
              </div>
              <div>
                <label className="elite-label">Password</label>
                <input type="password" className="elite-input" placeholder="Your password"
                  value={pass} onChange={e => setPass(e.target.value)} required />
              </div>

              {error && (
                <p className="text-red-500 text-sm bg-red-50 rounded-lg px-4 py-2.5 border border-red-100">{error}</p>
              )}

              <button type="submit" disabled={loading}
                className="gold-shimmer-btn rounded-xl py-3.5 w-full text-sm mt-2">
                {loading ? 'Signing in…' : 'Sign In to My Account'}
              </button>

              <p className="text-center text-slate text-xs">
                No account?{' '}
                <button type="button" onClick={() => { setTab('up'); reset() }} className="text-gold underline underline-offset-2">
                  Create one free
                </button>
              </p>
            </form>
          )}

          {/* Register form */}
          {tab === 'up' && (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="elite-label">Full Name</label>
                <input type="text" className="elite-input" placeholder="e.g. Nomvula Dlamini"
                  value={name} onChange={e => setName(e.target.value)} required />
              </div>
              <div>
                <label className="elite-label">Email Address</label>
                <input type="email" className="elite-input" placeholder="you@email.com"
                  value={rEmail} onChange={e => setREmail(e.target.value)} required />
              </div>
              <div>
                <label className="elite-label">Contact Number</label>
                <input type="tel" className="elite-input" placeholder="e.g. 072 123 4567"
                  value={phone} onChange={e => setPhone(e.target.value)} required />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="elite-label">Password</label>
                  <input type="password" className="elite-input" placeholder="Min. 6 chars"
                    value={rPass} onChange={e => setRPass(e.target.value)} required />
                </div>
                <div>
                  <label className="elite-label">Confirm</label>
                  <input type="password" className="elite-input" placeholder="Repeat"
                    value={rPass2} onChange={e => setRPass2(e.target.value)} required />
                </div>
              </div>

              {error && (
                <p className="text-red-500 text-sm bg-red-50 rounded-lg px-4 py-2.5 border border-red-100">{error}</p>
              )}

              <button type="submit" disabled={loading}
                className="gold-shimmer-btn rounded-xl py-3.5 w-full text-sm mt-2">
                {loading ? 'Creating account…' : 'Create My Account'}
              </button>

              <p className="text-center text-slate text-xs">
                Already have an account?{' '}
                <button type="button" onClick={() => { setTab('in'); reset() }} className="text-gold underline underline-offset-2">
                  Sign in
                </button>
              </p>
            </form>
          )}

          {/* POPIA note */}
          <p className="text-center text-slate/60 text-[11px] mt-5 leading-relaxed">
            🔒 Your information is encrypted and POPIA-protected.<br />
            We never share your data without consent.
          </p>
        </div>
      </div>
    </div>
  )
}
