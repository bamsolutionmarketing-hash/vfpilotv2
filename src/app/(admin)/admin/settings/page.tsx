'use client'

import React, { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase/client'
import { 
  Settings, 
  Save, 
  RefreshCw, 
  CheckCircle2, 
  AlertCircle,
  Database,
  Globe,
  Bell,
  Lock,
  Terminal
} from 'lucide-react'

export default function AdminSettings() {
  const [settings, setSettings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    loadSettings()
  }, [])

  const loadSettings = async () => {
    setLoading(true)
    const { data } = await supabase
      .from('site_settings')
      .select('*')
    if (data) setSettings(data)
    setLoading(false)
  }

  const updateSetting = async (key: string, value: any) => {
    setSaving(true)
    const { error } = await supabase
      .from('site_settings')
      .update({ value, updated_at: new Date().toISOString() })
      .eq('key', key)
    
    setSaving(false)
    if (!error) {
      setSuccess(true)
      setTimeout(() => setSuccess(false), 2000)
    }
  }

  return (
    <div className="max-w-4xl space-y-10">
      {/* Header */}
      <div>
        <h1 className="j-heading text-4xl mb-2">System Parameters</h1>
        <p className="j-data-label">Platform configuration and system parameters</p>
      </div>

      {loading ? (
        <div className="p-20 text-center j-data-label animate-pulse">Synchronizing system data...</div>
      ) : (
        <div className="space-y-8">
          {[
            { id: 'general', label: 'General Settings', icon: Globe, items: ['platform_name', 'base_currency', 'maintenance_mode'] },
            { id: 'gamification', label: 'Economy Settings', icon: Database, items: ['vfc_exchange_rate', 'xp_multiplier', 'daily_login_reward'] },
            { id: 'security', label: 'Access Control', icon: Lock, items: ['max_login_attempts', 'jwt_expiry'] },
          ].map(group => (
            <div key={group.id} className="j-card !p-0">
              <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
                <group.icon size={20} className="text-blue-600" />
                <h3 className="j-heading text-sm">{group.label}</h3>
              </div>
              <div className="p-8 space-y-8">
                {settings.filter(s => group.items.includes(s.key)).map(setting => (
                  <div key={setting.key} className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-1">
                      <div className="j-data-label text-slate-800">{setting.key.replace(/_/g, ' ')}</div>
                      <div className="text-[9px] text-slate-400 font-bold uppercase">Last Updated: {new Date(setting.updated_at).toLocaleDateString()}</div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="relative group">
                        <Terminal className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-500 transition-colors" size={14} />
                        <input 
                          type="text"
                          defaultValue={typeof setting.value === 'object' ? JSON.stringify(setting.value) : setting.value}
                          className="bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-3 text-xs font-mono text-slate-700 focus:border-blue-500 outline-none w-72 transition-all shadow-inner"
                          onBlur={(e) => {
                            try {
                              const val = JSON.parse(e.target.value)
                              updateSetting(setting.key, val)
                            } catch {
                              updateSetting(setting.key, e.target.value)
                            }
                          }}
                        />
                      </div>
                      <button className="p-3 text-slate-300 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                        <Save size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Success Notification - Tech Style */}
      <div className={`fixed bottom-10 right-10 flex items-center gap-4 px-8 py-5 bg-slate-900 text-white rounded-xl shadow-2xl transition-all duration-500 z-50 ${
        success ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
      }`}>
        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="j-data-label !text-white">SYSTEM PARAMETERS UPDATED</span>
      </div>
    </div>
  )
}
