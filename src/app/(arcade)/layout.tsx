'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Gamepad2, Trophy, Target } from 'lucide-react'

const navItems = [
  { href: '/arcade', label: 'Arcade', icon: Gamepad2 },
  { href: '/arcade/games', label: 'Games', icon: Target },
  { href: '/arcade/leaderboard', label: 'BXH', icon: Trophy },
]

export default function ArcadeLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  return (
    <div className="dark flex h-[calc(100vh-6rem)] bg-surface-900">
      {/* Sidebar */}
      <aside className="hidden md:flex w-56 flex-col glass border-r border-surface-800 p-3 shrink-0">
        <div className="mb-4 px-3 py-2">
          <h2 className="text-sm font-semibold text-surface-400 uppercase tracking-wider">🎮 Trade Arcade</h2>
        </div>
        <nav className="flex-1 space-y-1">
          {navItems.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href || (href !== '/arcade' && pathname.startsWith(href))
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                  isActive
                    ? 'bg-purple-500/15 text-purple-400 font-medium'
                    : 'text-surface-400 hover:bg-surface-800 hover:text-surface-200'
                }`}
              >
                <Icon size={18} />
                {label}
              </Link>
            )
          })}
        </nav>
      </aside>

      {/* Mobile tabs */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass border-t border-surface-800">
        <div className="flex justify-around py-2">
          {navItems.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href || (href !== '/arcade' && pathname.startsWith(href))
            return (
              <Link
                key={href}
                href={href}
                className={`flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] ${
                  isActive ? 'text-purple-400' : 'text-surface-500'
                }`}
              >
                <Icon size={18} />
                {label}
              </Link>
            )
          })}
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1 overflow-auto p-4 md:p-6 pb-20 md:pb-6">
        {children}
      </main>
    </div>
  )
}
