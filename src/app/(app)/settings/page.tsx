'use client'

import React, { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase/client'
import { 
  User, 
  Mail, 
  Lock, 
  Bell, 
  Trash2, 
  LogOut, 
  Shield, 
  Camera,
  Save,
  ChevronRight,
  Zap,
  Building2,
  CheckCircle2,
  RefreshCw
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'

interface Profile {
  id: string
  business_name: string
  business_model: string
  telegram_username: string
  telegram_notifications: any
}

export default function UserSettings() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    fetchUserData()
  }, [])

  const fetchUserData = async () => {
    setLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (user) {
      setUser(user)
      const { data } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', user.id)
        .single()
      if (data) setProfile(data)
    }
    setLoading(false)
  }

  const handleSave = async () => {
    if (!profile || !user) return
    setSaving(true)
    const { error } = await supabase
      .from('user_profiles')
      .update({
        business_name: profile.business_name,
        telegram_notifications: profile.telegram_notifications
      })
      .eq('id', user.id)
    
    setSaving(false)
    if (!error) {
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  const toggleNotification = (key: string) => {
    if (!profile) return
    const current = profile.telegram_notifications || {}
    setProfile({
      ...profile,
      telegram_notifications: {
        ...current,
        [key]: !current[key]
      }
    })
  }

  if (loading) return <div className="p-20 text-center animate-pulse text-slate-500 font-bold italic">Establishing Secure Connection...</div>

  return (
    <div className="max-w-4xl mx-auto pb-20 space-y-10">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-3 text-blue-500">
            <Shield size={24} />
            <h2 className="text-xl font-black text-white uppercase italic">Operative Protocol</h2>
          </div>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Adjust your mercenary profile and communication encryption.</p>
        </div>
        <button 
          onClick={handleLogout}
          className="px-6 py-3 bg-red-600/10 text-red-500 border border-red-500/20 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all flex items-center gap-2"
        >
          <LogOut size={16} /> Terminate Session
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-10">
        {/* Navigation Sidebar */}
        <div className="space-y-2">
          {[
            { id: 'profile', label: 'Profile Intelligence', icon: User },
            { id: 'security', label: 'Security Clearence', icon: Lock },
            { id: 'notifications', label: 'Tactical Comms', icon: Bell },
            { id: 'danger', label: 'Abyssal Zone', icon: Trash2 },
          ].map((item) => (
            <button
              key={item.id}
              className="w-full flex items-center justify-between px-6 py-4 rounded-2xl bg-slate-900/50 border border-white/5 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-white hover:bg-slate-900 transition-all group"
            >
              <div className="flex items-center gap-3">
                <item.icon size={16} className="group-hover:text-blue-500 transition-colors" />
                {item.label}
              </div>
              <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-all" />
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="md:col-span-2 space-y-8">
          {/* Profile Section */}
          <section className="bg-slate-900/50 p-10 rounded-[3rem] border border-white/5 space-y-8 shadow-2xl">
            <div className="flex items-center gap-6">
              <div className="relative group">
                <div className="w-24 h-24 rounded-[2.5rem] bg-slate-800 border-2 border-white/10 flex items-center justify-center text-slate-600 overflow-hidden">
                  <User size={40} />
                </div>
                <button className="absolute -bottom-2 -right-2 p-3 bg-blue-600 text-white rounded-2xl shadow-xl shadow-blue-900/40 hover:scale-110 transition-transform">
                  <Camera size={16} />
                </button>
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-black text-white uppercase italic tracking-tight">{profile?.business_name || 'Anonymous Mercenary'}</h3>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-blue-600/10 text-blue-500 rounded-lg text-[9px] font-black uppercase tracking-widest border border-blue-500/20">
                    {profile?.business_model} Model
                  </span>
                  <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">RANK: MASTER</span>
                </div>
              </div>
            </div>

            <div className="space-y-6 pt-6 border-t border-white/5">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Callsign (Display Name)</label>
                <input 
                  value={profile?.business_name || ''}
                  onChange={e => setProfile({...profile!, business_name: e.target.value})}
                  className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-white font-bold focus:ring-4 focus:ring-blue-600/20 transition-all outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Command Email (Immutable)</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-700" size={18} />
                  <input 
                    readOnly
                    value={user?.email || ''}
                    className="w-full bg-white/2 border border-white/5 rounded-2xl pl-12 pr-6 py-4 text-slate-600 font-bold outline-none cursor-not-allowed"
                  />
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/5 space-y-6">
              <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Comms Encryption (Telegram)</h4>
              <div className="space-y-3">
                {[
                  { key: 'daily_missions', label: 'Daily Mission Alerts', desc: 'Receive new contracts at 00:00 UTC' },
                  { key: 'xp_milestones', label: 'XP Milestone Pulse', desc: 'Alert when climbing the Syndicate hierarchy' },
                  { key: 'guardian_alerts', label: 'Guardian Risk Shield', desc: 'Critical alerts for portfolio health' }
                ].map(n => (
                  <div key={n.key} className="flex items-center justify-between p-4 rounded-2xl bg-white/2 border border-white/5 hover:border-white/10 transition-all">
                    <div className="space-y-0.5">
                      <div className="text-[11px] font-black text-white uppercase tracking-widest">{n.label}</div>
                      <div className="text-[9px] font-bold text-slate-600 uppercase tracking-tighter">{n.desc}</div>
                    </div>
                    <button 
                      onClick={() => toggleNotification(n.key)}
                      className={`w-12 h-6 rounded-full transition-all relative ${
                        profile?.telegram_notifications?.[n.key] ? 'bg-blue-600' : 'bg-slate-800'
                      }`}
                    >
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                        profile?.telegram_notifications?.[n.key] ? 'left-7 shadow-[0_0_10px_white]' : 'left-1'
                      }`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-10 flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-600">
                <Shield size={14} />
                <span className="text-[9px] font-black uppercase tracking-widest">AES-256 Secured Configuration</span>
              </div>
              <button 
                onClick={handleSave}
                disabled={saving}
                className="px-10 py-4 bg-blue-600 text-white rounded-[2rem] font-black text-[11px] uppercase tracking-[0.3em] hover:bg-blue-500 transition-all shadow-xl shadow-blue-900/20 flex items-center gap-3"
              >
                {saving ? <RefreshCw size={18} className="animate-spin" /> : success ? <CheckCircle2 size={18} /> : <Save size={18} />}
                {saving ? 'Syncing...' : success ? 'Synchronized' : 'Commit Changes'}
              </button>
            </div>
          </section>

          {/* Danger Zone */}
          <section className="bg-red-600/5 p-10 rounded-[3rem] border border-red-600/10 space-y-6">
            <div className="space-y-1">
              <h3 className="text-[10px] font-black text-red-500 uppercase tracking-[0.2em]">Self-Destruct Sequence</h3>
              <p className="text-xs font-bold text-slate-500 leading-relaxed">Permanently erase your identity, assets, and history from the Syndicate mainframe. This action is irreversible.</p>
            </div>
            <button className="px-8 py-4 bg-red-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-red-900/20 hover:bg-red-500 transition-all flex items-center gap-2">
              <Trash2 size={16} /> Execute Deletion
            </button>
          </section>
        </div>
      </div>
    </div>
  )
}
