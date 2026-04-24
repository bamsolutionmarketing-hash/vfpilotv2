'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { LucideIcon } from 'lucide-react'

interface NavItem {
  href: string
  label: string
  icon: LucideIcon
}

interface SidebarNavProps {
  items: NavItem[]
  title?: string
  className?: string
}

export function SidebarNav({ items, title, className = "" }: SidebarNavProps) {
  const pathname = usePathname()

  return (
    <nav className={`flex-1 space-y-2 ${className}`}>
      {title && (
        <div className="mb-6 px-4 mt-2">
          <h2 className="text-[10px] font-bold text-slate-300 tracking-[0.4em] uppercase">{title}</h2>
        </div>
      )}
      
      {items.map(({ href, label, icon: Icon }) => {
        const isActive = pathname === href || (href !== '/journal' && href !== '/admin' && pathname.startsWith(href))
        
        return (
          <motion.div
            key={href}
            whileHover={{ scale: 1.02, x: 4 }}
            whileTap={{ scale: 0.98 }}
            className="relative"
          >
            <Link
              href={href}
              className={`flex items-center gap-4 px-4 py-3 rounded-2xl text-[12px] font-black tracking-widest transition-all duration-300 ${
                isActive
                  ? 'bg-slate-900 text-white shadow-xl shadow-blue-500/10'
                  : 'text-slate-400 hover:text-slate-900'
              }`}
            >
              <div className={`p-2 rounded-xl shrink-0 transition-all duration-300 ${
                isActive 
                  ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]' 
                  : 'bg-slate-50 text-slate-400 group-hover:bg-white border border-transparent'
              }`}>
                <Icon size={18} />
              </div>
              <span className="whitespace-nowrap">{label}</span>
              
              {isActive && (
                <motion.div 
                  layoutId="active-indicator"
                  className="absolute left-0 w-1 h-6 bg-blue-600 rounded-full"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                />
              )}
            </Link>
          </motion.div>
        )
      })}
    </nav>
  )
}

export function MobileNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname()
  
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-100 shadow-2xl">
      <div className="flex justify-around py-3">
        {items.slice(0, 5).map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || (href !== '/journal' && pathname.startsWith(href))
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center gap-1 px-3 py-1 text-[9px] font-black tracking-widest transition-colors ${
                isActive ? 'text-blue-600' : 'text-slate-400'
              }`}
            >
              <Icon size={20} />
              <span className="truncate max-w-[60px]">{label.split(' ')[0]}</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
