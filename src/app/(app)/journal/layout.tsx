'use client'

import React from 'react'
import { LayoutDashboard, PenLine, History, Bot, CalendarCheck, FlaskConical, GraduationCap } from 'lucide-react'
import { SidebarNav, MobileNav } from '@/components/layout/SidebarNav'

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
  return (
    <div className="flex h-[calc(100vh-6rem)]">
      {/* Sidebar */}
      <aside className="hidden md:flex w-56 flex-col bg-white border-r border-slate-50 p-3 shrink-0 overflow-y-auto">
        <SidebarNav items={navItems} title="Protocol" />
      </aside>

      {/* Mobile tabs */}
      <MobileNav items={navItems} />

      {/* Main content */}
      <main className="flex-1 overflow-auto p-4 md:p-6 pb-20 md:pb-6">
        {children}
      </main>
    </div>
  )
}
