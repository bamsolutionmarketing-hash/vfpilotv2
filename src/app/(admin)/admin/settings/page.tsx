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
        <div className="space-y-12">
          {[
            { 
              id: 'general', 
              label: 'General & Security', 
              icon: Globe, 
              items: ['platform_name', 'base_currency', 'maintenance_mode', 'max_login_attempts', 'jwt_expiry'] 
            },
            { 
              id: 'gamification', 
              label: 'Economy & Gamification', 
              icon: Database, 
              items: ['vfc_exchange_rate', 'xp_multiplier', 'daily_login_reward'] 
            },
            { 
              id: 'landing', 
              label: 'Landing Page Content', 
              icon: Settings, 
              items: ['hero', 'about', 'partners', 'contact', 'footer'] 
            },
          ].map(group => {
            const groupSettings = settings.filter(s => group.items.includes(s.key))
            if (groupSettings.length === 0) return null

            return (
              <div key={group.id} className="j-card !p-0 overflow-hidden border border-slate-200">
                <div className="p-6 bg-slate-50 border-b border-slate-200 flex items-center gap-3">
                  <div className="p-2 bg-white rounded-lg shadow-sm">
                    <group.icon size={20} className="text-blue-600" />
                  </div>
                  <h3 className="j-heading text-lg text-slate-900">{group.label}</h3>
                </div>
                
                <div className="divide-y divide-slate-100">
                  {groupSettings.map(setting => (
                    <div key={setting.key} className="p-8 hover:bg-slate-50/50 transition-colors">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                        <div>
                          <h4 className="j-heading text-base text-slate-800 capitalize tracking-wide">{setting.key.replace(/_/g, ' ')}</h4>
                          <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest mt-1">
                            Configuration Parameter
                          </p>
                        </div>
                        <div className="text-[10px] text-slate-400 bg-white border border-slate-200 px-3 py-1 rounded-full font-bold uppercase tracking-widest shadow-sm">
                          Updated: {new Date(setting.updated_at).toLocaleDateString()}
                        </div>
                      </div>

                      {/* Handle Object Values */}
                      {setting.value && typeof setting.value === 'object' && !Array.isArray(setting.value) ? (
                        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                            {Object.keys(setting.value).map(subKey => {
                              const isLongText = typeof setting.value[subKey] === 'string' && setting.value[subKey].length > 40;
                              return (
                                <div key={subKey} className={`space-y-2 ${isLongText ? 'md:col-span-2' : ''}`}>
                                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                                    {subKey.replace(/_/g, ' ')}
                                  </label>
                                  <div className="relative group">
                                    <Terminal className="absolute left-4 top-3.5 text-slate-300 group-focus-within:text-blue-500 transition-colors" size={16} />
                                    {isLongText ? (
                                      <textarea 
                                        className="bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-sm text-slate-700 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 outline-none w-full transition-all h-28 resize-none leading-relaxed"
                                        defaultValue={setting.value[subKey]}
                                        onBlur={(e) => {
                                          const newValue = { ...setting.value, [subKey]: e.target.value }
                                          updateSetting(setting.key, newValue)
                                        }}
                                      />
                                    ) : (
                                      <input 
                                        type="text"
                                        className="bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-sm text-slate-700 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 outline-none w-full transition-all"
                                        defaultValue={setting.value[subKey]}
                                        onBlur={(e) => {
                                          const newValue = { ...setting.value, [subKey]: e.target.value }
                                          updateSetting(setting.key, newValue)
                                        }}
                                      />
                                    )}
                                  </div>
                                </div>
                              )
                            })}
                          </div>
                        </div>
                      ) : Array.isArray(setting.value) ? (
                        // Handle Array Values
                        <div className="space-y-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                            List Items (Comma separated)
                          </label>
                          <div className="relative group mt-2">
                            <Terminal className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-500 transition-colors" size={16} />
                            <input 
                              type="text"
                              className="bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-sm text-slate-700 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 outline-none w-full transition-all"
                              defaultValue={setting.value.join(', ')}
                              onBlur={(e) => {
                                const newValue = e.target.value.split(',').map((s: string) => s.trim()).filter(Boolean)
                                updateSetting(setting.key, newValue)
                              }}
                            />
                          </div>
                        </div>
                      ) : (
                        // Handle Primitive Values
                        <div className="space-y-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm max-w-2xl">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                            Current Value
                          </label>
                          <div className="relative group mt-2">
                            <Terminal className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-500 transition-colors" size={16} />
                            <input 
                              type="text"
                              className="bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-sm font-mono text-slate-700 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 outline-none w-full transition-all font-bold"
                              defaultValue={setting.value}
                              onBlur={(e) => {
                                let val: any = e.target.value
                                if (val === 'true') val = true
                                else if (val === 'false') val = false
                                else if (!isNaN(Number(val)) && val !== '') val = Number(val)
                                updateSetting(setting.key, val)
                              }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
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
