'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, PenLine, History, Bot, CalendarCheck, FlaskConical, GraduationCap } from 'lucide-react'
import { motion } from 'framer-motion'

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
      <aside className="hidden md:flex w-56 flex-col bg-white border-r border-slate-50 p-3 shrink-0 overflow-y-auto">
        <div className="mb-8 px-4 mt-2">
          <h2 className="text-[9px] font-black text-slate-300 uppercase tracking-[0.4em]">Protocol</h2>
        </div>
        <nav className="flex-1 space-y-2">
          {navItems.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href || (href !== '/journal' && pathname.startsWith(href))
            return (
              <motion.div
                key={href}
                whileHover={{ scale: 1.05, x: 4 }}
                whileTap={{ scale: 0.95 }}
                className="relative"
              >
                <Link
                  href={href}
                  className={`flex items-center gap-4 px-4 py-3 rounded-2xl text-[12px] font-black uppercase tracking-widest transition-all duration-300 ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-2xl shadow-blue-500/10'
                      : 'text-slate-400 hover:text-slate-900'
                  }`}
                >
                  <div className={`p-2 rounded-xl shrink-0 transition-all duration-300 ${
                    isActive 
                      ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]' 
                      : 'bg-slate-50 text-slate-400 group-hover:bg-white'
                  }`}>
                    <Icon size={18} />
                  </div>
                  <span className="whitespace-nowrap">{label}</span>
                </Link>
              </motion.div>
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
                  isActive ? 'text-blue-600' : 'text-slate-400'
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
