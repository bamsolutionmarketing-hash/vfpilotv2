'use client'

import React, { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase/client'
import { 
  Award, 
  Plus, 
  Settings, 
  Trash2, 
  CheckCircle2, 
  Gift, 
  Zap, 
  Star,
  ChevronRight,
  Database,
  X,
  Save,
  Image as ImageIcon,
  HelpCircle,
  Clock,
  Layout,
  RefreshCw
} from 'lucide-react'

// Match DB Schema
interface Reward {
  id: string
  name: string
  description: string | null
  reward_type: 'vfc' | 'xp' | 'asset' | 'badge' | 'perk' | 'ea_license' | 'broker_bonus' | 'vfpilot_pro' | 'cash' | 'xp_boost'
  value: any // { vfc?: number, xp?: number, text?: string }
  image_url: string | null
  unlock_condition: any | null
  is_active: boolean
  created_at: string
}

export default function RewardSystems() {
  const [rewards, setRewards] = useState<Reward[]>([])
  const [loading, setLoading] = useState(true)
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  
  // Form State
  const [formData, setFormData] = useState<Partial<Reward>>({
    name: '',
    description: '',
    reward_type: 'xp_boost',
    value: { vfc: 0, xp: 100 },
    is_active: true,
    image_url: '',
    unlock_condition: {}
  })

  // Distribution Modal State
  const [isDistributeModalOpen, setIsDistributeModalOpen] = useState(false)
  const [selectedRewardForDist, setSelectedRewardForDist] = useState<Reward | null>(null)
  const [userSearch, setUserSearch] = useState('')
  const [foundUsers, setFoundUsers] = useState<any[]>([])
  const [searching, setSearching] = useState(false)
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null)
  const [distributing, setDistributing] = useState(false)

  useEffect(() => {
    loadRewards()
  }, [])

  useEffect(() => {
    if (userSearch.length > 2) {
      searchUsers()
    } else {
      setFoundUsers([])
    }
  }, [userSearch])

  const loadRewards = async () => {
    setLoading(true)
    const { data } = await supabase
      .from('rewards')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (data) setRewards(data as Reward[])
    setLoading(false)
  }

  const searchUsers = async () => {
    setSearching(true)
    const { data } = await supabase
      .from('user_profiles')
      .select('id, display_name, avatar_url')
      .ilike('display_name', `%${userSearch}%`)
      .limit(5)
    
    if (data) setFoundUsers(data)
    setSearching(false)
  }

  const handleDistribute = async () => {
    if (!selectedRewardForDist || !selectedUserId) return
    
    setDistributing(true)
    try {
      const { error } = await supabase
        .from('user_rewards')
        .insert([{
          user_id: selectedUserId,
          reward_id: selectedRewardForDist.id,
          metadata: {
            awarded_by_admin: true,
            awarded_at: new Date().toISOString()
          }
        }])
      
      if (error) throw error
      
      alert('Reward awarded successfully!')
      setIsDistributeModalOpen(false)
      setSelectedUserId(null)
      setUserSearch('')
    } catch (err) {
      console.error('Error awarding reward:', err)
      alert('Failed to award reward')
    } finally {
      setDistributing(false)
    }
  }

  const openModal = (reward?: Reward) => {
    if (reward) {
      setEditingId(reward.id)
      setFormData(reward)
    } else {
      setEditingId(null)
      setFormData({
        name: '',
        description: '',
        reward_type: 'xp_boost',
        value: { vfc: 0, xp: 100 },
        is_active: true,
        image_url: '',
        unlock_condition: {}
      })
    }
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setEditingId(null)
  }

  const handleSave = async () => {
    try {
      // Sanitize payload: remove id and created_at if they exist
      const { id, created_at, ...rest } = formData as any
      const payload = {
        ...rest,
        updated_at: new Date().toISOString()
      }

      let error
      if (editingId) {
        const { error: updateError } = await supabase
          .from('rewards')
          .update(payload)
          .eq('id', editingId)
        error = updateError
      } else {
        const { error: insertError } = await supabase
          .from('rewards')
          .insert([payload])
        error = insertError
      }

      if (error) throw error

      closeModal()
      loadRewards()
    } catch (err: any) {
      console.error('Error saving reward:', err)
      alert(`Failed to save reward: ${err.message || 'Check console for details'}`)
    }
  }

  const toggleStatus = async (id: string, current: boolean) => {
    await supabase.from('rewards').update({ is_active: !current }).eq('id', id)
    loadRewards()
  }

  const deleteReward = async (id: string) => {
    if (!confirm('Are you sure you want to delete this reward?')) return
    await supabase.from('rewards').delete().eq('id', id)
    loadRewards()
  }

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="j-heading text-4xl mb-2">Rewards Management</h1>
          <p className="j-data-label">Configure system rewards, point values, and asset distribution</p>
        </div>
        <button 
          onClick={() => openModal()}
          className="j-btn-primary flex items-center gap-3"
        >
          <Plus size={18} /> Add New Reward
        </button>
      </div>

      {/* Stats Quick View */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="j-card flex items-center gap-4 bg-blue-50/30 border-blue-100">
          <div className="w-10 h-10 rounded-lg bg-blue-500 text-white flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Award size={20} />
          </div>
          <div>
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Assets</div>
            <div className="text-xl font-black text-slate-900">{rewards.length}</div>
          </div>
        </div>
        <div className="j-card flex items-center gap-4 bg-emerald-50/30 border-emerald-100">
          <div className="w-10 h-10 rounded-lg bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Rewards</div>
            <div className="text-xl font-black text-slate-900">{rewards.filter(r => r.is_active).length}</div>
          </div>
        </div>
        <div className="j-card flex items-center gap-4 bg-amber-50/30 border-amber-100">
          <div className="w-10 h-10 rounded-lg bg-amber-500 text-white flex items-center justify-center shadow-lg shadow-amber-500/20">
            <Zap size={20} />
          </div>
          <div>
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Avg. VFC Value</div>
            <div className="text-xl font-black text-slate-900">
              {Math.round(rewards.reduce((acc, r) => acc + (r.value?.vfc || 0), 0) / (rewards.length || 1))}
            </div>
          </div>
        </div>
        <div className="j-card flex items-center gap-4 bg-purple-50/30 border-purple-100">
          <div className="w-10 h-10 rounded-lg bg-purple-500 text-white flex items-center justify-center shadow-lg shadow-purple-500/20">
            <Clock size={20} />
          </div>
          <div>
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Next Distribution</div>
            <div className="text-xl font-black text-slate-900">Weekly</div>
          </div>
        </div>
      </div>

      {/* Reward Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-64 j-card animate-pulse bg-slate-50/50" />
          ))
        ) : rewards.length === 0 ? (
          <div className="col-span-full j-card py-20 text-center border-2 border-dashed border-slate-200">
            <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center mx-auto mb-6">
              <Gift size={40} className="text-slate-300" />
            </div>
            <h3 className="j-heading text-xl text-slate-900">No Rewards Found</h3>
            <p className="j-data-label mt-2">Initialize your first system reward to begin</p>
            <button 
              onClick={() => openModal()}
              className="mt-6 j-btn-secondary px-8"
            >
              Get Started
            </button>
          </div>
        ) : (
          rewards.map((reward) => (
            <div key={reward.id} className="j-card j-card-hover group flex flex-col justify-between overflow-hidden relative">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-transform group-hover:scale-110 ${
                    reward.reward_type === 'vfpilot_pro' ? 'bg-purple-50 text-purple-600 border-purple-100' :
                    reward.reward_type === 'cash' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                    'bg-amber-50 text-amber-600 border-amber-100'
                  }`}>
                    <Award size={24} />
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => toggleStatus(reward.id, reward.is_active)}
                      className={`px-3 py-1 rounded text-[9px] font-black uppercase tracking-widest transition-colors ${
                        reward.is_active ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      {reward.is_active ? 'Active' : 'Disabled'}
                    </button>
                    <button 
                      onClick={() => deleteReward(reward.id)}
                      className="p-1.5 text-slate-300 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="j-heading text-xl leading-tight line-clamp-1">{reward.name}</h3>
                  <div className="flex items-center gap-2 j-data-label text-slate-400 mt-1 uppercase">
                    <Database size={10} className="text-blue-500" />
                    {reward.reward_type.replace('_', ' ')}
                  </div>
                  <p className="text-[11px] text-slate-500 font-medium mt-3 line-clamp-2 min-h-[32px]">
                    {reward.description || 'No description provided.'}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-6">
                  <div className="space-y-0.5">
                    <div className="j-data-label !text-[8px]">VFC Amount</div>
                    <div className="j-data-value !text-lg text-amber-600 flex items-center gap-1.5">
                      <Zap size={14} /> {reward.value?.vfc || 0}
                    </div>
                  </div>
                  <div className="space-y-0.5 border-l border-slate-200 pl-6">
                    <div className="j-data-label !text-[8px]">XP Value</div>
                    <div className="j-data-value !text-lg text-blue-600 flex items-center gap-1.5">
                      <Star size={14} /> {reward.value?.xp || 0}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                <button 
                  onClick={() => {
                    setSelectedRewardForDist(reward)
                    setIsDistributeModalOpen(true)
                  }}
                  className="px-4 py-2 bg-blue-50 text-blue-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all flex items-center gap-2"
                >
                  <Gift size={14} /> Distribute
                </button>
                <button 
                  onClick={() => openModal(reward)}
                  className="text-blue-600 j-data-label flex items-center gap-2 hover:gap-3 transition-all font-black"
                >
                  Configure <ChevronRight size={16} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Distribution Modal */}
      {isDistributeModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsDistributeModalOpen(false)} />
          
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-slate-50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center">
                  <Gift size={20} />
                </div>
                <div>
                  <h2 className="j-heading text-lg">Distribute Reward</h2>
                  <p className="j-data-label !text-[9px]">Award "{selectedRewardForDist?.name}" to a user</p>
                </div>
              </div>
              <button onClick={() => setIsDistributeModalOpen(false)} className="text-slate-300 hover:text-slate-900 transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="j-data-label">Search User</label>
                <div className="relative">
                  <input 
                    type="text"
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3 font-bold text-slate-900 focus:border-blue-500 outline-none"
                    placeholder="Enter name or email..."
                  />
                  {searching && (
                    <div className="absolute right-4 top-1/2 -translate-y-1/2">
                      <RefreshCw size={14} className="text-slate-300 animate-spin" />
                    </div>
                  )}
                </div>

                {/* Found Users List */}
                {foundUsers.length > 0 && (
                  <div className="mt-2 border border-slate-100 rounded-2xl overflow-hidden divide-y divide-slate-50 shadow-lg bg-white">
                    {foundUsers.map(u => (
                      <button 
                        key={u.id}
                        onClick={() => setSelectedUserId(u.id)}
                        className={`w-full p-4 flex items-center justify-between hover:bg-slate-50 transition-colors ${selectedUserId === u.id ? 'bg-blue-50 ring-2 ring-inset ring-blue-100' : ''}`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden text-[10px] flex items-center justify-center font-black">
                            {u.avatar_url ? <img src={u.avatar_url} alt="" className="w-full h-full object-cover" /> : u.display_name?.[0]}
                          </div>
                          <span className="text-sm font-bold text-slate-900">{u.display_name}</span>
                        </div>
                        {selectedUserId === u.id && <CheckCircle2 size={16} className="text-blue-600" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {selectedUserId && (
                <div className="p-6 rounded-2xl bg-blue-50 border border-blue-100 animate-in slide-in-from-top-2 duration-300">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="text-[8px] font-black uppercase tracking-widest text-blue-600">Reward Summary</div>
                      <div className="text-sm font-black text-slate-900">{selectedRewardForDist?.name}</div>
                      <div className="flex items-center gap-3 text-[10px] font-bold text-blue-400">
                        <span className="flex items-center gap-1"><Zap size={12} /> {selectedRewardForDist?.value?.vfc} VFC</span>
                        <span className="flex items-center gap-1"><Star size={12} /> {selectedRewardForDist?.value?.xp} XP</span>
                      </div>
                    </div>
                    <Gift size={32} className="text-blue-200" />
                  </div>
                </div>
              )}

              <button 
                onClick={handleDistribute}
                disabled={!selectedUserId || distributing}
                className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest text-sm transition-all flex items-center justify-center gap-3 ${
                  selectedUserId && !distributing
                    ? 'bg-slate-900 text-white hover:scale-[1.02] shadow-xl'
                    : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                }`}
              >
                {distributing ? <RefreshCw size={18} className="animate-spin" /> : <Gift size={18} />}
                {distributing ? 'Processing...' : 'Award Now'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CRUD Modal */}

      {/* CRUD Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={closeModal} />
          
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-300">
            {/* Modal Header */}
            <div className="bg-slate-50 px-10 py-6 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                  <Gift size={20} />
                </div>
                <div>
                  <h2 className="j-heading text-xl">{editingId ? 'Edit Reward' : 'Create New Reward'}</h2>
                  <p className="j-data-label !text-[9px]">Define assets, values and unlock triggers</p>
                </div>
              </div>
              <button onClick={closeModal} className="p-2 text-slate-400 hover:text-slate-900 transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-10 space-y-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Basic Info */}
                <div className="space-y-6 md:col-span-2">
                  <div className="space-y-2">
                    <label className="j-data-label flex items-center gap-2">
                      Reward Name <HelpCircle size={12} />
                    </label>
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3 font-bold text-slate-900 focus:border-blue-500 outline-none transition-all"
                      placeholder="e.g. Weekly Top Trader Bonus"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="j-data-label">Description</label>
                    <textarea 
                      rows={3}
                      value={formData.description || ''}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3 font-medium text-slate-600 focus:border-blue-500 outline-none transition-all resize-none"
                      placeholder="Explain how users earn this reward..."
                    />
                  </div>
                </div>

                {/* Configuration */}
                <div className="space-y-2">
                  <label className="j-data-label">Reward Category</label>
                  <select 
                    value={formData.reward_type}
                    onChange={(e) => setFormData({ ...formData, reward_type: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3 font-black text-[10px] uppercase tracking-widest text-slate-900 focus:border-blue-500 outline-none transition-all appearance-none"
                  >
                    <option value="xp_boost">XP Boost / Leveling</option>
                    <option value="cash">Cash / Credit Reward</option>
                    <option value="ea_license">EA / Tool License</option>
                    <option value="broker_bonus">Broker Deposit Bonus</option>
                    <option value="vfpilot_pro">VFPilot PRO Sub</option>
                    <option value="badge">Special Badge</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="j-data-label">Distribution Status</label>
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => setFormData({ ...formData, is_active: true })}
                      className={`flex-1 py-3 rounded-xl border text-[10px] font-black uppercase tracking-widest transition-all ${
                        formData.is_active 
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-600' 
                          : 'bg-white border-slate-100 text-slate-400'
                      }`}
                    >
                      Active
                    </button>
                    <button 
                      onClick={() => setFormData({ ...formData, is_active: false })}
                      className={`flex-1 py-3 rounded-xl border text-[10px] font-black uppercase tracking-widest transition-all ${
                        !formData.is_active 
                          ? 'bg-slate-100 border-slate-200 text-slate-600' 
                          : 'bg-white border-slate-100 text-slate-400'
                      }`}
                    >
                      Archived
                    </button>
                  </div>
                </div>

                {/* Values */}
                <div className="md:col-span-2 p-6 bg-blue-50/50 rounded-2xl border border-blue-100 space-y-6">
                  <div className="flex items-center gap-3 mb-2">
                    <Settings size={16} className="text-blue-600" />
                    <h4 className="text-[11px] font-black uppercase tracking-widest text-blue-600">Reward Values & Assets</h4>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="j-data-label text-amber-600">VFC Currency Amount</label>
                      <div className="relative">
                        <Zap className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-500" size={16} />
                        <input 
                          type="number" 
                          value={formData.value?.vfc || 0}
                          onChange={(e) => setFormData({ 
                            ...formData, 
                            value: { ...formData.value, vfc: parseInt(e.target.value) } 
                          })}
                          className="w-full bg-white border border-slate-200 rounded-xl py-3 pl-12 pr-6 font-black text-slate-900 focus:border-amber-500 outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="j-data-label text-blue-600">XP Points Awarded</label>
                      <div className="relative">
                        <Star className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500" size={16} />
                        <input 
                          type="number" 
                          value={formData.value?.xp || 0}
                          onChange={(e) => setFormData({ 
                            ...formData, 
                            value: { ...formData.value, xp: parseInt(e.target.value) } 
                          })}
                          className="w-full bg-white border border-slate-200 rounded-xl py-3 pl-12 pr-6 font-black text-slate-900 focus:border-blue-500 outline-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50 px-10 py-6 border-t border-slate-100 flex items-center justify-between">
              <button 
                onClick={closeModal}
                className="j-btn-secondary px-8"
              >
                Cancel
              </button>
              <button 
                onClick={handleSave}
                className="j-btn-primary px-10 flex items-center gap-3"
              >
                <Save size={18} /> {editingId ? 'Update Asset' : 'Deploy Reward'}
              </button>
            </div>
          </div>
        </div>
      )}
      
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
      `}</style>
    </div>
  )
}
