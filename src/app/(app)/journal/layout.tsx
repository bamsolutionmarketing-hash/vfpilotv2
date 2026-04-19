'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, PenLine, History, Bot, CalendarCheck, FlaskConical, GraduationCap } from 'lucide-react'

const navItems = [
  { href: '/journal', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/journal/write', label: 'Viết nhật ký', icon: PenLine },
  { href: '/journal/history', label: 'Lịch sử', icon: History },
  { href: '/journal/coach', label: 'AI Coach', icon: Bot },
  { href: '/journal/habits', label: 'Thói quen', icon: CalendarCheck },
  { href: '/journal/test', label: 'Trader Test', icon: FlaskConical },
  { href: '/journal/learn', label: 'Học tập', icon: GraduationCap },
]

export default function JournalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  return (
    <div className="flex h-[calc(100vh-6rem)]">
      {/* Sidebar */}
      <aside className="hidden md:flex w-56 flex-col glass border-r border-surface-800 p-3 shrink-0">
        <div className="mb-4 px-3 py-2">
          <h2 className="text-sm font-semibold text-surface-400 uppercase tracking-wider">📓 Journal</h2>
        </div>
        <nav className="flex-1 space-y-1">
          {navItems.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href || (href !== '/journal' && pathname.startsWith(href))
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                  isActive
                    ? 'bg-emerald-500/15 text-emerald-400 font-medium'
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
          {navItems.slice(0, 5).map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href || (href !== '/journal' && pathname.startsWith(href))
            return (
              <Link
                key={href}
                href={href}
                className={`flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] ${
                  isActive ? 'text-emerald-400' : 'text-surface-500'
                }`}
              >
                <Icon size={18} />
                {label.split(' ')[0]}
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
