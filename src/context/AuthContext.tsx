import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'

export interface User {
  id: string
  name: string
  email: string
  phone: string
}

export interface Application {
  id: string
  userId: string
  submittedAt: string
  firstName: string
  surname: string
  amount: number
  months: number
  repayable: number
  bankName: string
  status: 'pending' | 'awaiting' | 'completed'
}

interface AuthCtx {
  user: User | null
  showLogin: boolean
  setShowLogin: (v: boolean) => void
  login: (email: string, pass: string) => Promise<{ ok: boolean; error?: string }>
  register: (name: string, email: string, phone: string, pass: string) => Promise<{ ok: boolean; error?: string }>
  logout: () => void
  getApplications: () => Application[]
  addApplication: (a: Omit<Application, 'id' | 'userId' | 'submittedAt' | 'status'>) => Application
  updateStatus: (id: string, status: Application['status']) => void
}

const Ctx = createContext<AuthCtx | null>(null)

export const useAuth = () => {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useAuth must be inside AuthProvider')
  return ctx
}

interface StoredUser extends User { password: string }

const SEED_APPS: Omit<Application, 'userId'>[] = [
  {
    id: 'EF-2024-09821', submittedAt: '3 Nov 2024',
    firstName: 'Demo', surname: 'Client',
    amount: 3000, months: 1, repayable: 3075,
    bankName: 'Capitec Bank', status: 'completed',
  },
  {
    id: 'EF-2025-02341', submittedAt: '12 Mar 2025',
    firstName: 'Demo', surname: 'Client',
    amount: 5000, months: 2, repayable: 5250,
    bankName: 'Capitec Bank', status: 'completed',
  },
  {
    id: 'EF-2025-04817', submittedAt: '14 Jul 2025',
    firstName: 'Demo', surname: 'Client',
    amount: 8000, months: 3, repayable: 8600,
    bankName: 'Capitec Bank', status: 'pending',
  },
]

function getUsers(): StoredUser[] {
  try { return JSON.parse(localStorage.getItem('ef_users') || '[]') } catch { return [] }
}

function loadApps(): Application[] {
  try { return JSON.parse(localStorage.getItem('ef_apps') || '[]') } catch { return [] }
}

function saveApps(apps: Application[]) {
  localStorage.setItem('ef_apps', JSON.stringify(apps))
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser]           = useState<User | null>(null)
  const [showLogin, setShowLogin] = useState(false)

  useEffect(() => {
    try {
      const s = localStorage.getItem('ef_session')
      if (s) setUser(JSON.parse(s))
    } catch {}
  }, [])

  const seedAppsForUser = (userId: string) => {
    const apps = loadApps()
    if (apps.some(a => a.userId === userId)) return
    const seeded = SEED_APPS.map(a => ({ ...a, userId }))
    saveApps([...apps, ...seeded])
  }

  const login = async (email: string, password: string) => {
    const found = getUsers().find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password,
    )
    if (!found) return { ok: false as const, error: 'Invalid email or password.' }
    const { password: _, ...u } = found
    setUser(u)
    localStorage.setItem('ef_session', JSON.stringify(u))
    seedAppsForUser(u.id)
    setShowLogin(false)
    return { ok: true as const }
  }

  const register = async (name: string, email: string, phone: string, password: string) => {
    const users = getUsers()
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase()))
      return { ok: false as const, error: 'An account with this email already exists.' }
    const u: StoredUser = { id: Date.now().toString(), name, email, phone, password }
    localStorage.setItem('ef_users', JSON.stringify([...users, u]))
    const { password: _, ...session } = u
    setUser(session)
    localStorage.setItem('ef_session', JSON.stringify(session))
    seedAppsForUser(session.id)
    setShowLogin(false)
    return { ok: true as const }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('ef_session')
  }

  const getApplications = (): Application[] =>
    loadApps().filter(a => a.userId === user?.id)

  const addApplication = (
    data: Omit<Application, 'id' | 'userId' | 'submittedAt' | 'status'>,
  ): Application => {
    const app: Application = {
      ...data,
      id: `EF-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`,
      userId: user!.id,
      submittedAt: new Date().toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' }),
      status: 'pending',
    }
    saveApps([...loadApps(), app])
    return app
  }

  const updateStatus = (id: string, status: Application['status']) => {
    saveApps(loadApps().map(a => (a.id === id ? { ...a, status } : a)))
  }

  return (
    <Ctx.Provider value={{ user, showLogin, setShowLogin, login, register, logout, getApplications, addApplication, updateStatus }}>
      {children}
    </Ctx.Provider>
  )
}
