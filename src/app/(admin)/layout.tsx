'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Target, 
  TrendingUp, 
  Award, 
  Settings, 
  LogOut,
  Shield,
  Globe,
  Bell,
  Command,
  ImageIcon,
  Lock,
  Layers,
  Briefcase
} from 'lucide-react'
import { SidebarNav } from '@/components/layout/SidebarNav'
import { useDevMode } from '@/components/dev-mode'
import { supabase } from '@/lib/supabase/client'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const { role, loading } = useDevMode()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
    
    // Additional session check for safety
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      const isDevMode = process.env.NEXT_PUBLIC_DEV_MODE === 'true' || process.env.NODE_ENV === 'development'
      
      if (!session && mounted && !isDevMode) {
        window.location.href = '/login'
      }
    }
    checkSession()
  }, [mounted])

  // Wait for role check to complete
  if (loading || !mounted) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          </div>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Verifying Authorization...</p>
        </div>
      </div>
    )
  }

  // Protection Check - Permissive for Dev Mode
  const isDevMode = process.env.NEXT_PUBLIC_DEV_MODE === 'true' || process.env.NODE_ENV === 'development'
  
  if (role !== 'admin' && !isDevMode) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-3xl p-10 shadow-2xl border border-slate-100 text-center space-y-6">
          <div className="w-20 h-20 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
            <Lock size={40} />
          </div>
          <div className="space-y-2">
            <h1 className="j-heading text-2xl text-slate-900">Access Denied</h1>
            <p className="text-sm text-slate-500 font-medium leading-relaxed">
              Administrative credentials required. Your current account profile does not have authorization to access this terminal.
            </p>
          </div>
          <div className="pt-4 text-center">
            <Link 
              href="/home" 
              className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg mb-4"
            >
              Back to Home
            </Link>
            <Link 
              href="/login" 
              className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:underline"
            >
              Log in with Admin Account
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const navItems = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { name: 'Users', href: '/admin/users', icon: Users },
    { name: 'Broker Partners', href: '/admin/brokers', icon: Briefcase },
    { name: 'Articles', href: '/admin/articles', icon: FileText },
    { name: 'Competitions', href: '/admin/competitions', icon: Target },
    { name: 'Marketing', href: '/admin/banners', icon: ImageIcon },
    { name: 'Broker Policies', href: '/admin/ib-tiers', icon: Layers },
    { name: 'Rewards', href: '/admin/rewards', icon: Award },
    { name: 'Settings', href: '/admin/settings', icon: Settings },
  ]

  // Map navItems to SidebarNav format
  const sidebarItems = navItems.map(item => ({
    href: item.href,
    label: item.name,
    icon: item.icon
  }))

  return (
    <div className="min-h-screen bg-white flex text-slate-900 font-sans relative overflow-hidden">
      {/* Background Grid Pattern (Matching Home) */}
      <div className="absolute inset-0 opacity-40 pointer-events-none" 
           style={{ 
             backgroundImage: 'linear-gradient(rgba(226, 232, 240, 0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(226, 232, 240, 0.4) 1px, transparent 1px)',
             backgroundSize: '40px 40px' 
           }} 
      />

      {/* Sidebar - Using reusable SidebarNav component */}
      <aside className="fixed inset-y-0 left-0 w-72 bg-white border-r border-slate-200 flex flex-col z-50 shadow-sm overflow-y-auto">
        {/* Branding - Tech Style */}
        <div className="h-24 shrink-0 flex items-center px-8 border-b border-slate-100 relative overflow-hidden mb-6">
          <div className="absolute left-0 top-0 w-1 h-full bg-blue-600" />
          <Link href="/admin" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
              <Command size={20} />
            </div>
            <div>
              <div className="text-sm font-black text-slate-900 tracking-tight leading-none">Admin <span className="text-blue-600">Console</span></div>
              <div className="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] mt-1.5">System Administration</div>
            </div>
          </Link>
        </div>

        {/* Navigation - Reusable Component */}
        <div className="flex-1 px-4">
          <SidebarNav items={sidebarItems} title="Core Systems" />
        </div>

        {/* Sidebar Footer */}
        <div className="p-6 border-t border-slate-100 space-y-3 shrink-0">
          <Link 
            href="/home"
            className="flex items-center gap-4 px-6 py-4 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-all text-[10px] font-black tracking-[0.2em] group"
          >
            <Globe size={18} className="group-hover:text-blue-500 transition-colors" />
            Live Site
          </Link>
          <button 
            className="w-full flex items-center gap-4 px-6 py-4 rounded-xl text-slate-500 hover:text-red-500 hover:bg-red-50 transition-all text-[10px] font-black tracking-[0.2em] group"
          >
            <LogOut size={18} className="group-hover:text-red-500 transition-colors" />
            Exit Admin
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-72 min-h-screen relative z-10">
        <header className="h-24 border-b border-slate-200 bg-white/90 backdrop-blur-md flex items-center justify-between px-12 sticky top-0 z-40">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 text-[9px] font-black text-blue-600 uppercase tracking-[0.3em] mb-1">
              <div className="w-2 h-2 rounded-full bg-blue-500" />
              Administrative Session
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              {sidebarItems.find(item => pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href)))?.label || 'Dashboard'}
            </h2>
          </div>

          <div className="flex items-center gap-8">
            <div className="hidden lg:flex items-center gap-4">
              <div className="flex flex-col items-end">
                <div className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Admin Authorization</div>
                <div className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest">Access Granted</div>
              </div>
              <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400">
                <Shield size={24} />
              </div>
            </div>
            
            <button className="relative p-3 bg-white border border-slate-200 text-slate-400 rounded-xl hover:text-blue-600 hover:border-blue-500/30 transition-all shadow-sm">
              <Bell size={20} />
              <div className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full border-2 border-white" />
            </button>
          </div>
        </header>

        <div className="p-12 max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
          {children}
        </div>
      </main>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(var(--primary), 0.1);
          border-radius: 10px;
        }
      `}</style>
    </div>
  )
}
