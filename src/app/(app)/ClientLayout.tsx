'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Settings } from 'lucide-react'
import PriceTicker from '@/components/PriceTicker'
import { useMockUser, DevModeToggle } from '@/components/dev-mode'

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = useMockUser()
  const pathname = usePathname()
  
  // Hide ticker in arcade paths
  const isArcade = pathname?.startsWith('/arcade')
  
  // Get color based on role
  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'from-purple-500 to-pink-500'
      case 'pro': return 'from-amber-500 to-orange-500'
      case 'newbie': return 'from-blue-500 to-cyan-500'
      default: return 'from-emerald-400 to-cyan-400'
    }
  }

  return (
    <div className="min-h-screen">
      {/* Top bar */}
      <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-surface-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/home" className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              VFPilot
            </Link>
            
            <div className="flex items-center gap-4">
              {/* XP Pill */}
              <div className="px-3 py-1 rounded-full bg-surface-800 border border-surface-700 text-sm">
                <span className="text-yellow-400">⭐</span>
                <span className="ml-1 text-white">{user.xp.toLocaleString()} XP</span>
              </div>
              
              {/* Level Badge */}
              <div className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-xs font-bold">
                Lv.{user.level}
              </div>
              
              {/* Streak */}
              <div className="px-2 py-0.5 rounded bg-orange-500/20 text-orange-400 text-xs font-bold flex items-center gap-1">
                <span>🔥</span>
                <span>{user.streak}d</span>
              </div>
              
              {/* Avatar */}
              <Link 
                href="/settings" 
                className={`w-8 h-8 rounded-full bg-gradient-to-br ${getRoleColor(user.role)} flex items-center justify-center text-xs font-bold text-white`}
                title={`${user.name} (${user.role})`}
              >
                {user.avatar}
              </Link>
              
              {/* Settings */}
              <Link href="/settings" className="text-surface-400 hover:text-white transition-colors">
                <Settings size={18} />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Price Ticker — Hidden in arcade, shown elsewhere */}
      {!isArcade && (
        <div className="fixed top-16 left-0 right-0 z-50">
          <PriceTicker />
        </div>
      )}

      {/* Main content - adjust padding based on ticker visibility */}
      <main className={isArcade ? "pt-16" : "pt-20"}>
        {children}
      </main>

      {/* Dev Mode Toggle Button */}
      <DevModeToggle />
    </div>
  )
}
