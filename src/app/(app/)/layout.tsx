import Link from 'next/link'

export default function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen">
      {/* Top bar */}
      <header className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/home" className="text-xl font-bold text-emerald-400">
              VFPilot
            </Link>
            
            <div className="flex items-center gap-4">
              {/* XP Pill */}
              <div className="px-3 py-1 rounded-full bg-surface-800 border border-surface-700 text-sm">
                <span className="text-yellow-400">⭐</span>
                <span className="ml-1 text-white">0 XP</span>
              </div>
              
              {/* Avatar */}
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400" />
              
              {/* Settings */}
              <Link href="/settings" className="text-surface-300 hover:text-white">
                ⚙️
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="pt-16">
        {children}
      </main>
    </div>
  )
}
