import Link from 'next/link'
import { Settings, LogOut } from 'lucide-react'
import PriceTicker from '@/components/PriceTicker'
import NewsTicker from '@/components/NewsTicker'

export default function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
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
                <span className="ml-1 text-white">0 XP</span>
              </div>
              
              {/* Avatar */}
              <Link href="/settings" className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center text-xs font-bold text-surface-900">
                U
              </Link>
              
              {/* Settings */}
              <Link href="/settings" className="text-surface-400 hover:text-white transition-colors">
                <Settings size={18} />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Price Ticker — Crypto, Forex, Stocks */}
      <div className="fixed top-16 left-0 right-0 z-40">
        <PriceTicker />
      </div>

      {/* News Ticker — Financial news (2 items, 2 columns) */}
      <div className="fixed top-24 left-0 right-0 z-40">
        <NewsTicker />
      </div>

      {/* Main content */}
      <main className="pt-36">
        {children}
      </main>
    </div>
  )
}
