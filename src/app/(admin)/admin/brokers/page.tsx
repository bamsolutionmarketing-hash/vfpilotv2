'use client'

import React, { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase/client'
import { 
  Plus, 
  Settings, 
  Trash2, 
  MoreVertical, 
  Globe, 
  ExternalLink,
  ShieldCheck,
  X,
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  Star,
  FileText
} from 'lucide-react'

interface BrokerPartner {
  id: string
  name: string
  slug: string
  logo_url: string | null
  website_url: string | null
  referral_url: string | null
  commission_type: 'cpa' | 'revenue_share' | 'hybrid' | null
  is_active: boolean
  priority: number
  description: string | null
  broker_score: number | null
  review_link: string | null
  external_review_link: string | null
  created_at: string
}

export default function BrokerPartnersPage() {
  const [brokers, setBrokers] = useState<BrokerPartner[]>([])
  const [loading, setLoading] = useState(true)

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingBroker, setEditingBroker] = useState<Partial<BrokerPartner> | null>(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    loadBrokers()
  }, [])

  const loadBrokers = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('broker_partners')
      .select('*')
      .order('priority', { ascending: false })
      .order('name', { ascending: true })

    if (error) {
      console.error('Error loading brokers:', error)
    } else {
      setBrokers(data || [])
    }
    setLoading(false)
  }

  const handleOpenModal = (broker: Partial<BrokerPartner> | null = null) => {
    if (broker) {
      setEditingBroker({ ...broker })
    } else {
      setEditingBroker({
        name: '',
        slug: '',
        logo_url: '',
        website_url: '',
        referral_url: '',
        commission_type: 'revenue_share',
        is_active: true,
        priority: 0,
        description: '',
        broker_score: 0,
        review_link: '',
        external_review_link: '',
      })
    }
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingBroker(null)
  }

  const saveBroker = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingBroker) return

    setSaving(true)
    
    const payload = {
      name: editingBroker.name,
      slug: editingBroker.slug || editingBroker.name?.toLowerCase().replace(/\s+/g, '-'),
      logo_url: editingBroker.logo_url || null,
      website_url: editingBroker.website_url || null,
      referral_url: editingBroker.referral_url || null,
      commission_type: editingBroker.commission_type || null,
      is_active: editingBroker.is_active,
      priority: editingBroker.priority || 0,
      description: editingBroker.description || null,
      broker_score: editingBroker.broker_score || null,
      review_link: editingBroker.review_link || null,
      external_review_link: editingBroker.external_review_link || null,
    }

    let error;
    if (editingBroker.id) {
      // Update
      const { error: err } = await supabase
        .from('broker_partners')
        .update(payload)
        .eq('id', editingBroker.id)
      error = err
    } else {
      // Insert
      const { error: err } = await supabase
        .from('broker_partners')
        .insert([payload])
      error = err
    }

    if (error) {
      alert('Error saving broker: ' + error.message)
    } else {
      handleCloseModal()
      loadBrokers()
    }
    setSaving(false)
  }

  const deleteBroker = async (id: string) => {
    if (!confirm('Are you sure you want to delete this broker partner? This might affect associated programs and banners.')) return
    
    const { error } = await supabase
      .from('broker_partners')
      .delete()
      .eq('id', id)
      
    if (error) {
      alert('Error deleting broker: ' + error.message)
    } else {
      loadBrokers()
    }
  }

  const toggleActive = async (id: string, currentStatus: boolean) => {
    const { error } = await supabase
      .from('broker_partners')
      .update({ is_active: !currentStatus })
      .eq('id', id)
    
    if (error) {
      alert('Error updating status: ' + error.message)
    } else {
      loadBrokers()
    }
  }

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="j-heading text-4xl mb-2 text-slate-900">Broker Data Hub</h1>
          <p className="j-data-label text-slate-500">Centralized repository for broker profiles, reviews, and affiliate links</p>
        </div>
        <button onClick={() => handleOpenModal()} className="j-btn-primary flex items-center gap-3 shadow-lg shadow-blue-500/20">
          <Plus size={18} /> Add Partner
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-96 j-card animate-pulse bg-slate-50/50" />
          ))
        ) : brokers.length === 0 ? (
           <div className="col-span-full p-20 text-center j-data-label text-slate-400 j-card bg-slate-50 border-dashed">
            No broker partners found. Click "Add Partner" to create your first one.
          </div>
        ) : (
          brokers.map((broker) => (
            <div key={broker.id} className="j-card j-card-hover group flex flex-col justify-between overflow-hidden border-slate-100">
              <div className="space-y-6">
                
                {/* Header Row: Logo & Actions */}
                <div className="flex items-center justify-between">
                  <div className="w-16 h-16 rounded-2xl bg-white text-slate-400 flex items-center justify-center border border-slate-100 group-hover:scale-105 transition-all shadow-sm overflow-hidden p-2">
                    {broker.logo_url ? (
                      <img src={broker.logo_url} alt={broker.name} className="w-full h-full object-contain" />
                    ) : (
                      <ImageIcon size={24} className="text-slate-200" />
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => toggleActive(broker.id, broker.is_active)}
                      className={`px-3 py-1 rounded text-[9px] font-black uppercase tracking-widest transition-all ${
                      broker.is_active ? 'bg-emerald-50 text-emerald-600 hover:bg-red-50 hover:text-red-600' : 'bg-slate-100 text-slate-400 hover:bg-emerald-50 hover:text-emerald-600'
                    }`}>
                      {broker.is_active ? 'Active' : 'Disabled'}
                    </button>
                    
                    <div className="relative group/dropdown">
                      <button className="text-slate-300 hover:text-slate-900 transition-colors p-1">
                        <MoreVertical size={16} />
                      </button>
                      <div className="absolute right-0 top-full mt-2 w-32 bg-white rounded-xl shadow-xl border border-slate-100 opacity-0 invisible group-hover/dropdown:opacity-100 group-hover/dropdown:visible transition-all z-10 flex flex-col overflow-hidden">
                        <button onClick={() => handleOpenModal(broker)} className="px-4 py-3 text-left text-xs font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors flex items-center gap-2">
                          <Settings size={14} /> Edit Data
                        </button>
                        <button onClick={() => deleteBroker(broker.id)} className="px-4 py-3 text-left text-xs font-bold text-red-500 hover:bg-red-50 transition-colors flex items-center gap-2">
                          <Trash2 size={14} /> Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Info Row: Name & Score */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="j-heading text-2xl leading-tight text-slate-900">{broker.name}</h3>
                    <div className="flex items-center gap-1.5 px-2.5 py-1 bg-amber-50 text-amber-600 rounded-lg">
                      <Star size={14} className="fill-amber-500 text-amber-500" />
                      <span className="text-xs font-black">{broker.broker_score ? `${broker.broker_score}/10` : 'N/A'}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    <div className="flex items-center gap-1.5"><ShieldCheck size={12} className="text-blue-500" /> Rank: {broker.priority}</div>
                    <div className="flex items-center gap-1.5"><FileText size={12} className="text-slate-300" /> {broker.description ? 'Has Info' : 'No Info'}</div>
                  </div>
                </div>

                {/* Links Grid */}
                <div className="grid grid-cols-2 gap-3">
                  {/* Public Facing Links */}
                  <div className="col-span-2 space-y-2">
                    {broker.review_link ? (
                      <a href={broker.review_link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-2.5 rounded-xl bg-purple-50/50 border border-purple-100 text-purple-700 hover:bg-white hover:border-purple-300 transition-all text-xs font-bold">
                        <Star size={14} className="text-purple-500" />
                        <span className="truncate flex-1">Read Our Review</span>
                        <ExternalLink size={12} className="text-purple-300" />
                      </a>
                    ) : (
                      <div className="flex items-center gap-3 p-2.5 rounded-xl border border-dashed border-slate-200 text-slate-400 text-xs font-bold italic">
                        <Star size={14} className="opacity-50" /> No internal review
                      </div>
                    )}
                    
                    {broker.external_review_link && (
                      <a href={broker.external_review_link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-slate-600 hover:bg-white hover:border-blue-200 transition-all text-xs font-bold">
                        <Globe size={14} className="text-blue-400" />
                        <span className="truncate flex-1">Trustpilot / External</span>
                        <ExternalLink size={12} className="text-slate-300" />
                      </a>
                    )}
                  </div>

                  {/* Operational Links */}
                  <div className="col-span-2 mt-2 pt-4 border-t border-slate-100 grid grid-cols-1 gap-2">
                    {broker.referral_url ? (
                      <div className="flex items-center gap-3 p-2.5 rounded-xl bg-blue-50/50 border border-blue-100 text-blue-700 text-xs font-bold">
                        <Plus size={14} className="text-blue-600" />
                        <span className="truncate flex-1" title={broker.referral_url}>IB Link Active</span>
                        <CheckCircle2 size={12} className="text-blue-500" />
                      </div>
                    ) : (
                      <div className="flex items-center gap-3 p-2.5 rounded-xl border border-red-100 bg-red-50 text-red-500 text-xs font-bold">
                        <AlertCircle size={14} />
                        <span className="truncate flex-1">Missing IB Link</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2 text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                  <span className={`w-2 h-2 rounded-full ${broker.is_active ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-slate-300'}`}></span>
                  {broker.commission_type?.replace('_', ' ') || 'standard'}
                </div>
                <button onClick={() => handleOpenModal(broker)} className="text-blue-600 j-data-label flex items-center gap-2 hover:gap-3 transition-all font-black group/link">
                  Edit Data <ChevronRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Comprehensive Form Modal */}
      {isModalOpen && editingBroker && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-4 md:p-6 animate-in fade-in zoom-in duration-300">
          <div className="bg-white rounded-[2.5rem] w-full max-w-2xl shadow-2xl border border-slate-200 flex flex-col max-h-[90vh] overflow-hidden">
            {/* Modal Header */}
            <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 shrink-0">
              <div>
                <h3 className="j-heading text-2xl text-slate-900">
                  {editingBroker.id ? 'Edit Broker Profile' : 'New Broker Profile'}
                </h3>
                <p className="j-data-label text-slate-500">Configure global metadata and links</p>
              </div>
              <button onClick={handleCloseModal} className="text-slate-400 hover:text-slate-900 p-2 rounded-full hover:bg-slate-100 transition-all">
                <X size={24} />
              </button>
            </div>
            
            {/* Modal Body */}
            <form id="broker-form" onSubmit={saveBroker} className="p-8 space-y-8 overflow-y-auto">
              
              {/* Section 1: Basic Identity */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">
                  <ShieldCheck size={14} /> Basic Identity
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2 col-span-2 md:col-span-1">
                    <label className="j-data-label text-slate-600">Broker Name *</label>
                    <input 
                      type="text" required
                      value={editingBroker.name}
                      onChange={e => setEditingBroker({...editingBroker, name: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 focus:border-blue-500 focus:bg-white outline-none transition-all"
                      placeholder="e.g. Exness, IC Markets"
                    />
                  </div>
                  <div className="space-y-2 col-span-2 md:col-span-1">
                    <label className="j-data-label text-slate-600">URL Slug (Auto)</label>
                    <input 
                      type="text" 
                      value={editingBroker.slug}
                      onChange={e => setEditingBroker({...editingBroker, slug: e.target.value})}
                      className="w-full bg-slate-100 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-500 focus:border-blue-500 focus:bg-white outline-none transition-all"
                      placeholder="exness-global"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="j-data-label text-slate-600">Logo Image URL</label>
                  <div className="flex gap-4">
                    <input 
                      type="text"
                      value={editingBroker.logo_url || ''}
                      onChange={e => setEditingBroker({...editingBroker, logo_url: e.target.value})}
                      className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 focus:border-blue-500 focus:bg-white outline-none transition-all"
                      placeholder="https://example.com/logo.png"
                    />
                    {editingBroker.logo_url && (
                      <div className="w-12 h-12 rounded-xl border border-slate-200 bg-white p-2 overflow-hidden flex-shrink-0 shadow-sm">
                        <img src={editingBroker.logo_url} className="w-full h-full object-contain" alt="Preview" />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Section 2: Rich Info & Scores */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">
                  <FileText size={14} /> Profile Information
                </div>
                
                <div className="space-y-2">
                  <label className="j-data-label text-slate-600 flex justify-between">
                    <span>Broker Description</span>
                    <span className="text-[10px] font-normal text-slate-400">Used in public listings</span>
                  </label>
                  <textarea 
                    value={editingBroker.description || ''}
                    onChange={e => setEditingBroker({...editingBroker, description: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-900 focus:border-blue-500 focus:bg-white outline-none transition-all min-h-[100px] resize-y"
                    placeholder="Provide a detailed overview of the broker, features, and why users should choose them..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="j-data-label text-slate-600">Broker Score (Out of 10)</label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-500"><Star size={16} className="fill-amber-500"/></div>
                      <input 
                        type="number"
                        step="0.1"
                        min="0"
                        max="10"
                        value={editingBroker.broker_score || ''}
                        onChange={e => setEditingBroker({...editingBroker, broker_score: parseFloat(e.target.value)})}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-sm font-black text-amber-600 focus:border-amber-500 focus:bg-white outline-none transition-all"
                        placeholder="e.g. 9.5"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 3: Links & Integration */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">
                  <Globe size={14} /> URLs & Integrations
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2 col-span-2">
                    <label className="j-data-label text-slate-600">Primary Affiliate/IB Link *</label>
                    <input 
                      type="url"
                      value={editingBroker.referral_url || ''}
                      onChange={e => setEditingBroker({...editingBroker, referral_url: e.target.value})}
                      className="w-full bg-blue-50/30 border border-blue-200 rounded-xl px-4 py-3 text-sm font-bold text-blue-700 focus:border-blue-500 focus:bg-white outline-none transition-all"
                      placeholder="https://hub.exness.com/a/refid"
                    />
                  </div>

                  <div className="space-y-2 col-span-2 md:col-span-1">
                    <label className="j-data-label text-slate-600">Official Website</label>
                    <input 
                      type="url"
                      value={editingBroker.website_url || ''}
                      onChange={e => setEditingBroker({...editingBroker, website_url: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 focus:border-blue-500 focus:bg-white outline-none transition-all"
                      placeholder="https://exness.com"
                    />
                  </div>

                  <div className="space-y-2 col-span-2 md:col-span-1">
                    <label className="j-data-label text-slate-600">Internal Review Link</label>
                    <input 
                      type="url"
                      value={editingBroker.review_link || ''}
                      onChange={e => setEditingBroker({...editingBroker, review_link: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 focus:border-purple-500 focus:bg-white outline-none transition-all"
                      placeholder="https://vfpilot.com/reviews/exness"
                    />
                  </div>

                  <div className="space-y-2 col-span-2">
                    <label className="j-data-label text-slate-600">Trustpilot / External Review Link</label>
                    <input 
                      type="url"
                      value={editingBroker.external_review_link || ''}
                      onChange={e => setEditingBroker({...editingBroker, external_review_link: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 focus:border-blue-500 focus:bg-white outline-none transition-all"
                      placeholder="https://trustpilot.com/review/exness.com"
                    />
                  </div>
                </div>
              </div>

              {/* Section 4: Settings */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">
                  <Settings size={14} /> Configuration
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="j-data-label text-slate-600">Commission Model</label>
                    <select 
                      value={editingBroker.commission_type || 'revenue_share'}
                      onChange={e => setEditingBroker({...editingBroker, commission_type: e.target.value as any})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 focus:border-blue-500 focus:bg-white outline-none transition-all appearance-none"
                    >
                      <option value="cpa">CPA (One-time)</option>
                      <option value="revenue_share">Revenue Share (%)</option>
                      <option value="hybrid">Hybrid Model</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="j-data-label text-slate-600">Priority Rank (Higher = Top)</label>
                    <input 
                      type="number"
                      value={editingBroker.priority}
                      onChange={e => setEditingBroker({...editingBroker, priority: parseInt(e.target.value)})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 focus:border-blue-500 focus:bg-white outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 mt-2">
                  <div>
                    <div className="text-sm font-black text-slate-900 uppercase tracking-widest">Visibility Status</div>
                    <div className="text-[10px] font-bold text-slate-400 mt-1">If disabled, this broker will NOT appear in banners or public pages.</div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={editingBroker.is_active}
                      onChange={e => setEditingBroker({...editingBroker, is_active: e.target.checked})}
                      className="sr-only peer"
                    />
                    <div className="w-14 h-8 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:start-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-emerald-500"></div>
                  </label>
                </div>
              </div>

            </form>

            {/* Modal Footer */}
            <div className="px-8 py-6 border-t border-slate-100 flex justify-end gap-4 bg-slate-50/50 shrink-0">
              <button 
                type="button" 
                onClick={handleCloseModal}
                className="px-6 py-3 rounded-xl font-black text-xs uppercase tracking-[0.1em] text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-all"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                form="broker-form"
                disabled={saving}
                className="px-8 py-3 bg-blue-600 text-white rounded-xl font-black text-xs uppercase tracking-[0.1em] hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/20 disabled:opacity-50"
              >
                {saving ? 'Processing...' : 'Save Profile'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
