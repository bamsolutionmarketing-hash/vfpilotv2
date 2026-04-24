'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { supabase } from '@/lib/supabase/client'
import { getMockUser, MockUser, UserRole, MOCK_ADMIN, MOCK_CUSTOMER, MOCK_NEWBIE, MOCK_PRO } from '@/lib/mock-users'

interface DevModeContextType {
  currentUser: MockUser
  role: UserRole
  setRole: (role: UserRole) => void
  isDevMode: boolean
  toggleDevMode: () => void
  loading: boolean
}

const DevModeContext = createContext<DevModeContextType | undefined>(undefined)

export function DevModeProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<UserRole>('customer')
  const [isDevMode, setIsDevMode] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setMounted(true)
    // Load from localStorage
    const savedRole = localStorage.getItem('dev-mode-role') as UserRole
    const savedDevMode = localStorage.getItem('dev-mode-enabled')
    
    if (savedRole && ['customer', 'admin', 'pro', 'newbie'].includes(savedRole)) {
      setRoleState(savedRole)
    }
    if (savedDevMode === 'true') {
      setIsDevMode(true)
    }

    // Check for real Supabase role if available
    const fetchRealRole = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        if (session?.user) {
          const { data: profile } = await supabase
            .from('user_profiles')
            .select('role')
            .eq('id', session.user.id)
            .single()
          
          if (profile?.role && savedDevMode !== 'true') {
            setRoleState(profile.role as UserRole)
          }
        }
      } catch (err) {
        console.error('Error fetching real role:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchRealRole()
  }, [])

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole)
    localStorage.setItem('dev-mode-role', newRole)
  }

  const toggleDevMode = () => {
    const newState = !isDevMode
    setIsDevMode(newState)
    localStorage.setItem('dev-mode-enabled', String(newState))
    if (newState) {
      // Auto switch to admin when enabling dev mode
      setRole('admin')
    } else {
      // Re-fetch real role when disabling dev mode
      const fetchRealRole = async () => {
        const { data: { session } } = await supabase.auth.getSession()
        if (session?.user) {
          const { data: profile } = await supabase
            .from('user_profiles')
            .select('role')
            .eq('id', session.user.id)
            .single()
          if (profile?.role) setRoleState(profile.role as UserRole)
        }
      }
      fetchRealRole()
    }
  }

  const currentUser = getMockUser(role)

  return (
    <DevModeContext.Provider value={{ currentUser, role, setRole, isDevMode, toggleDevMode, loading }}>
      {children}
      {mounted && isDevMode && <DevModeSwitcher currentRole={role} onRoleChange={setRole} onClose={() => setIsDevMode(false)} />}
    </DevModeContext.Provider>
  )
}

function DevModeSwitcher({ 
  currentRole, 
  onRoleChange, 
  onClose 
}: { 
  currentRole: UserRole
  onRoleChange: (role: UserRole) => void
  onClose: () => void 
}) {
  const roles: { value: UserRole; label: string; color: string; user: MockUser }[] = [
    { value: 'admin', label: 'ADMIN', color: 'bg-purple-600', user: MOCK_ADMIN },
    { value: 'pro', label: 'PRO', color: 'bg-amber-600', user: MOCK_PRO },
    { value: 'customer', label: 'CUSTOMER', color: 'bg-blue-600', user: MOCK_CUSTOMER },
    { value: 'newbie', label: 'NEWBIE', color: 'bg-cyan-600', user: MOCK_NEWBIE },
  ]

  const current = roles.find(r => r.value === currentRole)

  return (
    <div className="fixed bottom-4 right-4 z-[9999] flex flex-col gap-2">
      {/* Main Panel */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-4 min-w-[280px]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-xs font-bold text-slate-400 tracking-wider">DEV MODE</span>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-white text-xs">
            ✕
          </button>
        </div>

        {/* Current User Info */}
        <div className="mb-4 p-3 bg-slate-800 rounded-lg">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full ${current?.color} flex items-center justify-center text-white font-bold text-sm`}>
              {current?.user.avatar}
            </div>
            <div>
              <div className="text-sm font-medium text-white">{current?.user.name}</div>
              <div className="text-xs text-slate-400">{current?.user.email}</div>
            </div>
          </div>
          <div className="mt-2 flex items-center gap-3 text-xs">
            <span className="text-amber-400">⭐ {current?.user.xp.toLocaleString()} XP</span>
            <span className="text-blue-400">Lv.{current?.user.level}</span>
            <span className="text-orange-400">🔥 {current?.user.streak}d</span>
          </div>
        </div>

        {/* Role Switcher */}
        <div className="space-y-1">
          <div className="text-[10px] font-bold text-slate-500 mb-2 tracking-wider">SWITCH ROLE:</div>
          {roles.map(({ value, label, color }) => (
            <button
              key={value}
              onClick={() => onRoleChange(value)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                currentRole === value 
                  ? `${color} text-white` 
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${currentRole === value ? 'bg-white' : color}`} />
              {label}
              {currentRole === value && <span className="ml-auto text-[10px] opacity-70">ACTIVE</span>}
            </button>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="mt-4 pt-3 border-t border-slate-800">
          <div className="text-[10px] font-bold text-slate-500 mb-2 tracking-wider">QUICK STATS:</div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="bg-slate-800 rounded px-2 py-1.5">
              <div className="text-slate-500 text-[10px]">Trades</div>
              <div className="text-white font-medium">{current?.user.totalTrades}</div>
            </div>
            <div className="bg-slate-800 rounded px-2 py-1.5">
              <div className="text-slate-500 text-[10px]">Win Rate</div>
              <div className="text-blue-400 font-medium">{current?.user.winRate}%</div>
            </div>
            <div className="bg-slate-800 rounded px-2 py-1.5">
              <div className="text-slate-500 text-[10px]">Badges</div>
              <div className="text-amber-400 font-medium">{current?.user.badges.length}</div>
            </div>
            <div className="bg-slate-800 rounded px-2 py-1.5">
              <div className="text-slate-500 text-[10px]">Journals</div>
              <div className="text-blue-400 font-medium">{current?.user.journalsWritten}</div>
            </div>
          </div>
        </div>

        {/* Login Info */}
        <div className="mt-3 p-2 bg-slate-800/50 rounded text-[10px] text-slate-500">
          <div className="font-medium text-slate-400 mb-1">Login:</div>
          <div className="font-mono">{current?.user.email}</div>
          <div className="font-mono">{current?.user.password}</div>
        </div>
      </div>
    </div>
  )
}

// Dev Mode Toggle Button (shown when dev mode is off)
export function DevModeToggle() {
  const context = useContext(DevModeContext)
  
  if (!context) {
    return null
  }
  
  const { isDevMode, toggleDevMode } = context
  
  if (isDevMode) return null

  return (
    <button
      onClick={toggleDevMode}
      className="fixed bottom-4 right-4 z-[9999] px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white text-xs font-bold rounded-lg shadow-lg transition-all flex items-center gap-2"
    >
      <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
      DEV MODE
    </button>
  )
}

// Hook to use dev mode
export function useDevMode() {
  const context = useContext(DevModeContext)
  if (!context) {
    throw new Error('useDevMode must be used within DevModeProvider')
  }
  return context
}

// Hook to get current mock user
export function useMockUser(): MockUser {
  const context = useContext(DevModeContext)
  if (!context) {
    // Return default customer if not in provider
    return getMockUser('customer')
  }
  return context.currentUser
}
