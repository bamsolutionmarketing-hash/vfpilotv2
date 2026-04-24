'use client'

import React, { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase/client'
import { 
  Plus, 
  Trash2, 
  Edit, 
  Award,
  Zap,
  ShieldCheck,
  Save,
  X,
  GripVertical,
  DollarSign
} from 'lucide-react'

interface PolicyTier {
  id?: string
  broker_id: string
  broker_name?: string
  tier_name: string
  commission_rate: number // Will be treated as $/Lot
  min_xp: number
  required_badge: string | null
  referral_url: string | null
  _isDeleted?: boolean // Flag for batch delete
}

interface BrokerOption {
  id: string
  name: string
}

export default function BrokerPolicies() {
  const [originalTiers, setOriginalTiers] = useState<PolicyTier[]>([])
  const [brokers, setBrokers] = useState<BrokerOption[]>([])
  const [loading, setLoading] = useState(true)

  // Builder State
  const [editingBrokerId, setEditingBrokerId] = useState<string | null>(null)
  const [draftTiers, setDraftTiers] = useState<PolicyTier[]>([])
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true)
    
    const { data: tiersData } = await supabase
      .from('broker_policies_view')
      .select('*')
      .order('min_xp', { ascending: true })
      
    const { data: brokersData } = await supabase
      .from('broker_partners')
      .select('id, name')
      .order('name', { ascending: true })
    
    if (tiersData) setOriginalTiers(tiersData as PolicyTier[])
    if (brokersData) setBrokers(brokersData as BrokerOption[])
    
    setLoading(false)
  }

  // Activate Builder Mode
  const startEditing = (brokerId: string) => {
    const existing = originalTiers.filter(t => t.broker_id === brokerId)
    // Create deep copy for drafts
    setDraftTiers(existing.map(t => ({ ...t })))
    setEditingBrokerId(brokerId)
  }

  const cancelEditing = () => {
    setEditingBrokerId(null)
    setDraftTiers([])
  }

  // Add new row to the draft
  const addLevel = () => {
    if (!editingBrokerId) return
    setDraftTiers(prev => [
      ...prev, 
      { 
        broker_id: editingBrokerId, 
        tier_name: `Level ${prev.filter(t => !t._isDeleted).length + 1}`, 
        min_xp: 0, 
        commission_rate: 5.0, 
        required_badge: '', 
        referral_url: '' 
      }
    ])
  }

  // Update a specific row in the draft
  const updateDraft = (index: number, field: keyof PolicyTier, value: any) => {
    setDraftTiers(prev => {
      const updated = [...prev]
      updated[index] = { ...updated[index], [field]: value }
      return updated
    })
  }

  // Remove a row (mark as deleted or remove from array if unsaved)
  const removeDraft = (index: number) => {
    setDraftTiers(prev => {
      const updated = [...prev]
      if (updated[index].id) {
        // Exists in DB, mark for deletion
        updated[index]._isDeleted = true
      } else {
        // Never saved, just remove
        updated.splice(index, 1)
      }
      return updated
    })
  }

  // Batch Save all changes to Supabase
  const saveHierarchy = async () => {
    if (!editingBrokerId) return
    setSaving(true)

    try {
      const inserts = draftTiers.filter(t => !t.id && !t._isDeleted).map(t => ({
        broker_id: t.broker_id,
        tier_name: t.tier_name,
        min_xp: t.min_xp,
        commission_rate: t.commission_rate,
        required_badge: t.required_badge || null,
        referral_url: t.referral_url || null,
        created_at: new Date().toISOString()
      }))

      const updates = draftTiers.filter(t => t.id && !t._isDeleted).map(t => ({
        id: t.id,
        broker_id: t.broker_id,
        tier_name: t.tier_name,
        min_xp: t.min_xp,
        commission_rate: t.commission_rate,
        required_badge: t.required_badge || null,
        referral_url: t.referral_url || null,
        updated_at: new Date().toISOString()
      }))

      const deletes = draftTiers.filter(t => t.id && t._isDeleted).map(t => t.id!)

      // Execute Deletes
      if (deletes.length > 0) {
        await supabase.from('ib_tiers').delete().in('id', deletes)
      }

      // Execute Updates (Supabase doesn't have true bulk update yet, so loop or upsert)
      if (updates.length > 0) {
        await supabase.from('ib_tiers').upsert(updates)
      }

      // Execute Inserts
      if (inserts.length > 0) {
        await supabase.from('ib_tiers').insert(inserts)
      }

      cancelEditing()
      await loadData()
    } catch (err) {
      console.error(err)
      alert('Failed to save hierarchy')
    } finally {
      setSaving(false)
    }
  }

  // Sort tiers by min_xp before rendering readonly view
  const sortTiers = (tiersArray: PolicyTier[]) => {
    return [...tiersArray].sort((a, b) => a.min_xp - b.min_xp)
  }

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="j-heading text-4xl mb-2">IB Policy Hierarchies</h1>
          <p className="j-data-label">Rapidly construct progression trees and define Rebates ($/Lot) per broker.</p>
        </div>
      </div>

      <div className="space-y-12">
        {loading ? (
          <div className="h-64 j-card animate-pulse bg-slate-50/50" />
        ) : brokers.length === 0 ? (
          <div className="p-20 text-center j-data-label text-slate-400 j-card bg-slate-50 border-dashed">
            No brokers found. Add a broker partner first.
          </div>
        ) : (
          brokers.map(broker => {
            const isEditing = editingBrokerId === broker.id
            const displayTiers = isEditing 
              ? draftTiers.filter(t => !t._isDeleted) 
              : sortTiers(originalTiers.filter(t => t.broker_id === broker.id))

            return (
              <div key={broker.id} className={`j-card overflow-hidden transition-all duration-300 ${isEditing ? 'border-blue-500 shadow-xl shadow-blue-500/10' : 'border-slate-200'}`}>
                
                {/* Broker Card Header */}
                <div className={`px-8 py-5 flex items-center justify-between transition-colors ${isEditing ? 'bg-blue-50' : 'bg-slate-50 border-b border-slate-100'}`}>
                  <div className="flex items-center gap-3">
                    <ShieldCheck size={24} className={isEditing ? 'text-blue-600' : 'text-slate-400'} />
                    <h2 className="text-xl font-black text-slate-900">{broker.name} <span className="text-slate-400 font-medium">Hierarchy Tree</span></h2>
                  </div>
                  
                  {!isEditing ? (
                    <button 
                      onClick={() => startEditing(broker.id)} 
                      className="j-btn-secondary py-2 px-6 flex items-center gap-2 border-slate-200 hover:border-blue-300"
                    >
                      <Edit size={14} /> Manage Hierarchy
                    </button>
                  ) : (
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={cancelEditing} 
                        disabled={saving}
                        className="j-btn-secondary py-2 px-4 text-slate-500 hover:text-slate-900 bg-white"
                      >
                        <X size={16} /> Cancel
                      </button>
                      <button 
                        onClick={saveHierarchy} 
                        disabled={saving}
                        className="j-btn-primary py-2 px-6 flex items-center gap-2"
                      >
                        <Save size={16} /> {saving ? 'Saving...' : 'Save Tree'}
                      </button>
                    </div>
                  )}
                </div>

                {/* Body: The Hierarchy Ladder or Builder */}
                <div className="p-8 bg-white">
                  {/* READONLY VIEW */}
                  {!isEditing && (
                    <div className="space-y-4">
                      {displayTiers.length === 0 ? (
                        <div className="text-center py-8 border-2 border-dashed border-slate-100 rounded-2xl text-slate-400 font-bold">
                          No levels defined yet. Click "Manage Hierarchy" to build the tree.
                        </div>
                      ) : (
                        displayTiers.map((tier, index) => (
                          <div key={tier.id} className="flex items-center justify-between p-5 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors group">
                            <div className="flex items-center gap-6">
                              <div className="w-10 h-10 rounded-full bg-white text-slate-400 flex items-center justify-center font-black shadow-sm border border-slate-100">
                                {index + 1}
                              </div>
                              <div>
                                <h3 className="text-lg font-black text-slate-900">{tier.tier_name}</h3>
                                <div className="flex items-center gap-4 mt-1">
                                  <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 flex items-center gap-1.5">
                                    <Zap size={12} className="text-amber-500" />
                                    {tier.min_xp?.toLocaleString() || 0} XP
                                  </div>
                                  {tier.required_badge && (
                                    <div className="text-[10px] font-bold uppercase tracking-widest text-purple-600 flex items-center gap-1.5">
                                      <Award size={12} />
                                      {tier.required_badge}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-[10px] font-black uppercase tracking-widest text-emerald-600 mb-1">Rebate</div>
                              <div className="text-2xl font-black text-emerald-600">${tier.commission_rate}/Lot</div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  )}

                  {/* BUILDER VIEW (EDIT MODE) */}
                  {isEditing && (
                    <div className="space-y-6">
                      {displayTiers.length === 0 && (
                        <div className="text-center py-4 text-slate-400 font-bold italic">
                          Tree is empty. Add a level below to begin.
                        </div>
                      )}
                      
                      <div className="space-y-4">
                        {displayTiers.map((tier, visualIndex) => {
                          // Find original index in draftTiers mapping
                          const actualIndex = draftTiers.indexOf(tier)
                          
                          return (
                            <div key={actualIndex} className="flex items-start gap-4 p-5 rounded-2xl border-2 border-blue-100 bg-blue-50/20 relative animate-in slide-in-from-bottom-2 duration-300">
                              
                              <div className="w-10 h-10 shrink-0 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-black mt-2">
                                {visualIndex + 1}
                              </div>
                              
                              <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-4">
                                <div className="md:col-span-3 space-y-1.5">
                                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Tier Name</label>
                                  <input 
                                    type="text" 
                                    value={tier.tier_name}
                                    onChange={(e) => updateDraft(actualIndex, 'tier_name', e.target.value)}
                                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold text-slate-900 focus:border-blue-500 outline-none"
                                    placeholder="e.g. Standard"
                                  />
                                </div>
                                
                                <div className="md:col-span-3 space-y-1.5">
                                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Min XP Req.</label>
                                  <input 
                                    type="number" min="0"
                                    value={tier.min_xp}
                                    onChange={(e) => updateDraft(actualIndex, 'min_xp', parseInt(e.target.value))}
                                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold text-amber-600 focus:border-amber-500 outline-none"
                                  />
                                </div>

                                <div className="md:col-span-3 space-y-1.5">
                                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Badge (Optional)</label>
                                  <input 
                                    type="text"
                                    value={tier.required_badge || ''}
                                    onChange={(e) => updateDraft(actualIndex, 'required_badge', e.target.value)}
                                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold text-purple-600 focus:border-purple-500 outline-none"
                                    placeholder="e.g. pro_trader"
                                  />
                                </div>

                                <div className="md:col-span-3 space-y-1.5">
                                  <label className="text-[10px] font-black uppercase tracking-widest text-emerald-600">Rebate ($/Lot)</label>
                                  <div className="relative">
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-500"><DollarSign size={14}/></div>
                                    <input 
                                      type="number" step="0.1" min="0"
                                      value={tier.commission_rate}
                                      onChange={(e) => updateDraft(actualIndex, 'commission_rate', parseFloat(e.target.value))}
                                      className="w-full bg-white border border-slate-200 rounded-xl pl-8 pr-4 py-2 text-sm font-black text-emerald-600 focus:border-emerald-500 outline-none"
                                    />
                                  </div>
                                </div>

                                {/* Extended fields could be hidden under an "Advanced" accordion, but putting link here for now */}
                                <div className="md:col-span-12 mt-2">
                                  <input 
                                    type="url"
                                    value={tier.referral_url || ''}
                                    onChange={(e) => updateDraft(actualIndex, 'referral_url', e.target.value)}
                                    className="w-full bg-slate-50 border border-slate-100 rounded-lg px-4 py-2 text-xs font-medium text-slate-500 focus:border-blue-500 outline-none"
                                    placeholder="Tier-Specific Affiliate URL (Leave blank to use Broker default)"
                                  />
                                </div>
                              </div>

                              <button 
                                onClick={() => removeDraft(actualIndex)}
                                className="w-10 h-10 shrink-0 rounded-xl bg-red-50 text-red-400 hover:bg-red-500 hover:text-white flex items-center justify-center transition-colors mt-2"
                                title="Remove Level"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          )
                        })}
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex justify-center">
                        <button 
                          onClick={addLevel}
                          className="py-3 px-8 rounded-full border-2 border-dashed border-blue-200 text-blue-600 font-bold hover:bg-blue-50 hover:border-blue-400 transition-all flex items-center gap-2"
                        >
                          <Plus size={18} /> Add New Level
                        </button>
                      </div>
                    </div>
                  )}

                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
