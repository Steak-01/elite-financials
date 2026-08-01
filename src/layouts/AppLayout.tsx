import { NavLink, Outlet, useNavigate, Navigate } from 'react-router'
import { useAuth } from '../context/AuthContext'

const NAV_HEIGHT = 68

const NAV_ITEMS = [
  {
    to: '/app/dashboard',
    label: 'Dashboard',
    icon: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4.5 h-4.5 w-[18px] h-[18px]">
        <rect x="2" y="2" width="7" height="7" rx="1.5" />
        <rect x="11" y="2" width="7" height="7" rx="1.5" />
        <rect x="2" y="11" width="7" height="7" rx="1.5" />
        <rect x="11" y="11" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    to: '/app/apply',
    label: 'Apply for Loan',
    icon: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-[18px] h-[18px]">
        <circle cx="10" cy="10" r="8" />
        <path strokeLinecap="round" d="M10 6.5v7M6.5 10h7" />
      </svg>
    ),
  },
  {
    to: '/app/applications',
    label: 'My Applications',
    icon: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-[18px] h-[18px]">
        <path strokeLinecap="round" d="M4 6h12M4 10h8M4 14h10" />
      </svg>
    ),
  },
]

export default function AppLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  if (!user) return <Navigate to="/" replace />

  const initials = user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div
      className="flex"
      style={{ minHeight: `calc(100vh - ${NAV_HEIGHT}px)`, marginTop: NAV_HEIGHT }}
    >
      {/* Sidebar */}
      <aside
        className="hidden lg:flex flex-col shrink-0 sticky"
        style={{
          width: 240,
          top: NAV_HEIGHT,
          height: `calc(100vh - ${NAV_HEIGHT}px)`,
          background: '#FFFFFF',
          borderRight: '1px solid rgba(11,30,51,0.07)',
        }}
      >
        {/* User pill */}
        <div className="px-4 py-5 border-b" style={{ borderColor: 'rgba(11,30,51,0.07)' }}>
          <div
            className="flex items-center gap-3 px-3 py-3 rounded-xl"
            style={{ background: 'rgba(201,162,75,0.06)', border: '1px solid rgba(201,162,75,0.15)' }}
          >
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center font-display font-bold text-navy text-sm shrink-0"
              style={{ background: 'linear-gradient(135deg,#C9A24B,#E8C97A)' }}
            >
              {initials}
            </div>
            <div className="min-w-0">
              <p className="text-navy text-sm font-semibold truncate">{user.name}</p>
              <p className="text-navy/40 text-xs truncate">{user.email}</p>
            </div>
          </div>
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <p className="text-[10px] uppercase tracking-widest font-bold px-3 mb-3" style={{ color: 'rgba(11,30,51,0.3)' }}>
            Menu
          </p>
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }: { isActive: boolean }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive ? '' : 'text-navy/50 hover:text-navy hover:bg-navy/4'
                }`
              }
              style={({ isActive }: { isActive: boolean }) =>
                isActive
                  ? {
                      background: 'linear-gradient(135deg,rgba(201,162,75,0.12),rgba(232,201,122,0.08))',
                      color: '#C9A24B',
                      border: '1px solid rgba(201,162,75,0.2)',
                    }
                  : {}
              }
            >
              {item.icon}
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Bottom */}
        <div className="px-3 pb-5 border-t pt-4 space-y-1" style={{ borderColor: 'rgba(11,30,51,0.07)' }}>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-navy/40 hover:text-red-500 hover:bg-red-50 transition-all"
          >
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-[18px] h-[18px]">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l3 3m0 0l-3 3m3-3H8m0-5H5a2 2 0 00-2 2v10a2 2 0 002 2h3" />
            </svg>
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile bottom tab bar */}
      <div
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 flex"
        style={{
          background: '#FFFFFF',
          borderTop: '1px solid rgba(11,30,51,0.08)',
          boxShadow: '0 -4px 20px rgba(11,30,51,0.06)',
        }}
      >
        {NAV_ITEMS.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className="flex-1 flex flex-col items-center justify-center gap-1 py-3"
            style={({ isActive }: { isActive: boolean }) => ({
              color: isActive ? '#C9A24B' : 'rgba(11,30,51,0.4)',
            })}
          >
            {item.icon}
            <span className="text-[10px] font-semibold">{item.label.split(' ')[0]}</span>
          </NavLink>
        ))}
        <button
          onClick={handleLogout}
          className="flex-1 flex flex-col items-center justify-center gap-1 py-3 text-red-400"
        >
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-[18px] h-[18px]">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l3 3m0 0l-3 3m3-3H8m0-5H5a2 2 0 00-2 2v10a2 2 0 002 2h3" />
          </svg>
          <span className="text-[10px] font-semibold">Sign Out</span>
        </button>
      </div>

      {/* Main content */}
      <main
        className="flex-1 min-w-0 overflow-auto pb-20 lg:pb-0"
        style={{ background: '#F7F6F3' }}
      >
        <Outlet />
      </main>
    </div>
  )
}
