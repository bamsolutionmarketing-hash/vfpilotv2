'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, ArrowRight, Languages } from 'lucide-react'
import { useLanguage } from '@/lib/i18n/context'

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { language, setLanguage, dict } = useLanguage()

  const toggleLanguage = () => {
    setLanguage(language === 'vi' ? 'en' : 'vi')
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#fafafa] text-slate-900">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform">
                <ArrowRight size={24} className="-rotate-45" />
              </div>
              <span className="text-2xl font-black tracking-tighter text-slate-900">
                VFPilot
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-10">
              <Link href="/about" className="text-sm font-black uppercase tracking-widest text-slate-400 hover:text-emerald-500 transition-colors">
                {dict.nav.about}
              </Link>
              <div className="flex items-center gap-6">
                {/* Language Switcher */}
                <button 
                  onClick={toggleLanguage}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-emerald-500 hover:border-emerald-100 transition-all bg-slate-50/50"
                >
                  <Languages size={14} />
                  {language === 'vi' ? 'VN' : 'EN'}
                </button>

                <Link href="/login" className="text-sm font-black uppercase tracking-widest text-slate-400 hover:text-emerald-500 transition-colors">
                  {dict.nav.login}
                </Link>
                <Link href="/register" className="px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white text-[10px] font-black uppercase tracking-[0.2em] transition-all shadow-lg shadow-emerald-500/20">
                  {dict.nav.register}
                </Link>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center gap-4 md:hidden">
              <button 
                onClick={toggleLanguage}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-100 text-[10px] font-black uppercase tracking-widest text-slate-400"
              >
                <Languages size={14} />
                {language === 'vi' ? 'VN' : 'EN'}
              </button>
              <button className="p-2 text-slate-400 hover:text-slate-900 transition-colors" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Nav */}
          {mobileMenuOpen && (
            <div className="md:hidden py-8 border-t border-slate-100 bg-white animate-in fade-in slide-in-from-top-4 duration-300 rounded-b-3xl">
              <div className="flex flex-col gap-6 px-4">
                <Link href="/about" className="text-lg font-bold text-slate-600 hover:text-emerald-500 transition-colors" onClick={() => setMobileMenuOpen(false)}>{dict.nav.about}</Link>
                <Link href="/login" className="text-lg font-bold text-slate-600 hover:text-emerald-500 transition-colors" onClick={() => setMobileMenuOpen(false)}>{dict.nav.login}</Link>
                <Link href="/register" className="px-6 py-4 rounded-2xl bg-emerald-500 text-white font-black uppercase tracking-widest text-center shadow-xl shadow-emerald-500/20" onClick={() => setMobileMenuOpen(false)}>{dict.nav.register}</Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      <main className="flex-1 pt-20">{children}</main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2 space-y-6">
              <Link href="/" className="flex items-center gap-2 group">
                <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white">
                  <ArrowRight size={18} className="-rotate-45" />
                </div>
                <span className="text-xl font-black text-slate-900">VFPilot</span>
              </Link>
              <p className="text-slate-500 text-sm font-medium leading-relaxed max-w-sm">
                {dict.footer.desc}
              </p>
            </div>
            <div>
              <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.3em] mb-6">{dict.footer.platform}</h4>
              <ul className="space-y-4 text-sm font-medium text-slate-500">
                <li><Link href="/journal" className="hover:text-emerald-500 transition-colors">Journal Intelligence</Link></li>
                <li><Link href="/arcade" className="hover:text-emerald-500 transition-colors">Trade Arcade</Link></li>
                <li><Link href="/about" className="hover:text-emerald-500 transition-colors">{dict.nav.about}</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.3em] mb-6">{dict.footer.ops}</h4>
              <ul className="space-y-4 text-sm font-medium text-slate-500">
                <li><Link href="/settings" className="hover:text-emerald-500 transition-colors">{dict.footer.settings}</Link></li>
                <li><Link href="/terms" className="hover:text-emerald-500 transition-colors">{dict.footer.terms}</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
            <p>&copy; 2026 VFPilot. Precision Operations Unit.</p>
            <p className="text-slate-300">{dict.footer.disclaimer}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
