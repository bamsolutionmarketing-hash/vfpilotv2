'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, User, Mail, Lock, ShieldCheck, ChevronRight } from 'lucide-react'

export default function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    // TODO: Implement actual registration
    console.log('Register:', { name, email, password })
    
    setLoading(false)
  }

  return (
    <div className="bg-white border border-slate-100 rounded-[3rem] p-10 md:p-12 shadow-xl shadow-slate-900/5 max-w-md w-full mx-auto relative overflow-hidden group">
      <div className="absolute -right-10 -top-10 p-10 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity">
        <ShieldCheck size={180} />
      </div>

      <div className="relative z-10 space-y-8">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20 mx-auto mb-6">
            <ArrowRight size={28} className="-rotate-45" />
          </div>
          <h1 className="text-3xl j-heading text-slate-900">VFPilot Enrollment</h1>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Initialize Operational Identity</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-6">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-black text-slate-900 uppercase tracking-widest ml-1">
              <User size={12} className="text-emerald-500" /> Tactical Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 text-slate-900 font-medium focus:bg-white focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/5 outline-none transition-all placeholder:text-slate-300"
              placeholder="Operator 01"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-black text-slate-900 uppercase tracking-widest ml-1">
              <Mail size={12} className="text-emerald-500" /> Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 text-slate-900 font-medium focus:bg-white focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/5 outline-none transition-all placeholder:text-slate-300"
              placeholder="operator@vfpilot.com"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-black text-slate-900 uppercase tracking-widest ml-1">
              <Lock size={12} className="text-emerald-500" /> Security Key
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 text-slate-900 font-medium focus:bg-white focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/5 outline-none transition-all placeholder:text-slate-300"
              placeholder="••••••••"
              required
            />
          </div>

          {error && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-xs font-bold">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-5 rounded-2xl bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-xs font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 shadow-lg shadow-slate-900/10 group/btn"
          >
            {loading ? 'Initializing...' : (
              <>
                Confirm Enrollment <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
          <div className="relative flex justify-center text-[10px] font-black uppercase tracking-widest">
            <span className="bg-white px-4 text-slate-400">or continue with</span>
          </div>
        </div>

        <button className="w-full py-4 rounded-2xl border border-slate-100 bg-white hover:bg-slate-50 transition-all flex items-center justify-center gap-3 group/google">
          <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-1.02.68-2.33 1.08-3.71 1.08-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          <span className="text-xs font-black text-slate-900 uppercase tracking-widest">Enroll via Google</span>
        </button>

        <div className="pt-6 border-t border-slate-50 text-center space-y-4">
          <p className="text-xs font-bold text-slate-400">
            Đã có tài khoản?{' '}
            <Link href="/login" className="text-emerald-600 hover:text-emerald-700 transition-colors">
              Đăng nhập Protocol
            </Link>
          </p>
          <div className="flex justify-center gap-4">
            <div className="w-1 h-1 rounded-full bg-slate-200" />
            <div className="w-1 h-1 rounded-full bg-slate-200" />
            <div className="w-1 h-1 rounded-full bg-slate-200" />
          </div>
        </div>
      </div>
    </div>
  )
}
