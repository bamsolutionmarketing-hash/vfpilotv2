'use client'

import { User, Mail, Bell, Shield, LogOut, Camera, ChevronRight } from 'lucide-react'
import { useMockUser } from '@/components/dev-mode'

export default function SettingsPage() {
  const user = useMockUser()

  return (
    <main className="max-w-3xl mx-auto px-6 py-10 space-y-10">
      <div className="space-y-2">
        <h1 className="text-3xl j-heading">Settings</h1>
        <p className="text-slate-500 text-sm font-medium">Manage your profile, preferences and security protocols.</p>
      </div>
      
      {/* Profile Overview */}
      <section className="j-card flex flex-col md:flex-row items-center gap-8 bg-white">
        <div className="relative group">
          <div className="w-24 h-24 rounded-3xl bg-emerald-500 flex items-center justify-center text-4xl text-white shadow-xl shadow-emerald-500/20">
            {user.avatar}
          </div>
          <button className="absolute -bottom-2 -right-2 p-2 bg-white rounded-xl border border-slate-100 shadow-lg text-slate-400 hover:text-emerald-500 transition-colors">
            <Camera size={16} />
          </button>
        </div>
        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center gap-3 mb-1">
            <h2 className="text-xl j-heading text-slate-900">{user.name}</h2>
            <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-widest border border-emerald-100 self-center md:self-auto">
              {user.role}
            </span>
          </div>
          <p className="text-slate-500 text-sm font-medium">{user.email}</p>
        </div>
        <button className="j-btn-outline px-6 py-2 text-xs">Edit Profile</button>
      </section>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Account Details */}
        <section className="space-y-6">
          <h3 className="text-xs j-heading uppercase tracking-[0.2em] text-slate-400 px-2">Account Configuration</h3>
          <div className="j-card bg-white space-y-6">
            <div>
              <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">
                <User size={12} /> Display Name
              </label>
              <input
                type="text"
                defaultValue={user.name}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-100 text-slate-900 font-bold focus:border-emerald-500/50 focus:bg-white focus:outline-none transition-all"
                placeholder="Enter your name"
              />
            </div>
            
            <div>
              <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">
                <Mail size={12} /> Email Address
              </label>
              <input
                type="email"
                disabled
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-100 text-slate-400 font-medium cursor-not-allowed"
                value={user.email}
              />
            </div>
          </div>
        </section>

        {/* Preferences & Security */}
        <section className="space-y-6">
          <h3 className="text-xs j-heading uppercase tracking-[0.2em] text-slate-400 px-2">Preferences & Security</h3>
          <div className="j-card bg-white p-0 overflow-hidden divide-y divide-slate-100">
            <button className="w-full p-4 flex items-center justify-between hover:bg-slate-50 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center"><Bell size={20} /></div>
                <div className="text-left">
                  <div className="text-sm font-bold text-slate-900">Email Notifications</div>
                  <div className="text-[10px] text-slate-500 font-medium">Daily reports and AI insights</div>
                </div>
              </div>
              <div className="w-10 h-5 rounded-full bg-emerald-500 relative transition-all">
                <div className="absolute top-1 right-1 w-3 h-3 bg-white rounded-full" />
              </div>
            </button>

            <button className="w-full p-4 flex items-center justify-between hover:bg-slate-50 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-500 flex items-center justify-center"><Shield size={20} /></div>
                <div className="text-left">
                  <div className="text-sm font-bold text-slate-900">Privacy Mode</div>
                  <div className="text-[10px] text-slate-500 font-medium">Hide sensitive stats on charts</div>
                </div>
              </div>
              <ChevronRight size={18} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
            </button>

            <div className="p-4">
              <button className="w-full py-3 rounded-xl bg-red-50 text-red-500 font-black text-[10px] uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all flex items-center justify-center gap-2 group">
                <LogOut size={16} className="group-hover:-translate-x-1 transition-transform" />
                Logout Protocol
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
