'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Settings, Zap, Star, Trophy, Flame } from 'lucide-react'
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
  
  // Get color based on role - adjusted for light mode
  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-purple-100 text-purple-700'
      case 'pro': return 'bg-amber-100 text-amber-700'
      case 'newbie': return 'bg-blue-100 text-blue-700'
      default: return 'bg-blue-100 text-blue-700'
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="bg-aura" />
      
      {/* Light Professional Header */}
      <header className="fixed top-0 left-0 right-0 z-[100] bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between h-14">
            <Link href="/home" className="text-xl j-heading flex items-center gap-2 group">
              <div className="w-7 h-7 rounded-lg bg-[#2563eb] flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-sm">
                <Zap size={16} fill="currentColor" />
              </div>
              <span className="text-slate-900">VFPilot</span>
            </Link>
            
            <nav className="hidden md:flex items-center gap-4 lg:gap-8">
              <HeaderLink href="/home" active={pathname === '/home'}>Dashboard</HeaderLink>
              <HeaderLink href="/journal" active={pathname === '/journal'}>Journal</HeaderLink>
              <HeaderLink href="/arcade" active={pathname === '/arcade'}>Arcade</HeaderLink>
              <HeaderLink href="/partner" active={pathname === '/partner'}>Partner</HeaderLink>
            </nav>

            <div className="flex items-center gap-6">
              {/* Stats - Adjusted for Light Mode */}
              <div className="hidden sm:flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-slate-500">
                <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
                  <Star size={14} className="text-amber-500" />
                  <span className="text-slate-700">{user.xp.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
                  <Trophy size={14} className="text-[#2563eb]" />
                  <span className="text-slate-700">Lv.{user.level}</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
                  <Flame size={14} className="text-orange-500" />
                  <span className="text-slate-700">{user.streak}D</span>
                </div>
              </div>
              
              <div className="h-4 w-px bg-slate-200 hidden sm:block" />

              <div className="flex items-center gap-4">
                {/* Avatar */}
                <Link 
                  href="/settings" 
                  className={`w-9 h-9 rounded-full ${getRoleColor(user.role)} flex items-center justify-center text-sm font-bold border border-slate-200 hover:scale-105 transition-transform shadow-sm`}
                  title={`${user.name} (${user.role})`}
                >
                  {user.avatar}
                </Link>
                
                {/* Settings icon */}
                <Link href="/settings" className="p-2 rounded-full hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-all">
                  <Settings size={20} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Price Ticker */}
      {!isArcade && (
        <div className="fixed top-16 left-0 right-0 z-50 dark">
          <PriceTicker />
        </div>
      )}

      {/* Main content */}
      <main className={isArcade ? "pt-14" : "pt-20"}>
        {children}
      </main>

      <DevModeToggle />
    </div>
  )
}

function HeaderLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link 
      href={href} 
      className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-all relative py-2 ${
        active ? 'text-[#2563eb]' : 'text-slate-700 hover:text-slate-900'
      }`}
    >
      {children}
      {active && (
        <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#2563eb] rounded-full" />
      )}
    </Link>
  )
}
