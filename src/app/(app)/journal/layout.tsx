'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, PenLine, History, Bot, CalendarCheck, FlaskConical, GraduationCap } from 'lucide-react'

const navItems = [
  { href: '/journal', label: 'Intelligence', icon: LayoutDashboard },
  { href: '/journal/write', label: 'New Log', icon: PenLine },
  { href: '/journal/history', label: 'Archives', icon: History },
  { href: '/journal/coach', label: 'Coach', icon: Bot },
  { href: '/journal/habits', label: 'Protocol', icon: CalendarCheck },
  { href: '/journal/test', label: 'Evaluator', icon: FlaskConical },
  { href: '/journal/learn', label: 'Academy', icon: GraduationCap },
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
      <aside className="hidden md:flex w-64 flex-col bg-white border-r border-slate-100 p-4 shrink-0">
        <div className="mb-8 px-4">
          <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Journal Module</h2>
        </div>
        <nav className="flex-1 space-y-2">
          {navItems.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href || (href !== '/journal' && pathname.startsWith(href))
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-xl shadow-slate-200'
                    : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
                }`}
              >
                <div className={`p-1.5 rounded-lg ${isActive ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400'}`}>
                  <Icon size={16} />
                </div>
                {label}
              </Link>
            )
          })}
        </nav>
      </aside>

      {/* Mobile tabs */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-100 shadow-2xl">
        <div className="flex justify-around py-3">
          {navItems.slice(0, 5).map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href || (href !== '/journal' && pathname.startsWith(href))
            return (
              <Link
                key={href}
                href={href}
                className={`flex flex-col items-center gap-1 px-3 py-1 text-[9px] font-black uppercase tracking-widest ${
                  isActive ? 'text-emerald-500' : 'text-slate-400'
                }`}
              >
                <Icon size={20} />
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
