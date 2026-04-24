'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase/client'
import { useMockUser } from '@/components/dev-mode'
import { 
  ArrowLeft, 
  Trophy, 
  Target, 
  Clock, 
  Users, 
  Coins, 
  Crown,
  Zap,
  Plus,
  Trash2,
  Shield
} from 'lucide-react'
import Link from 'next/link'

interface Prize {
  rank: number
  reward: string
}

export default function CreateCompetitionPage() {
  const router = useRouter()
  const user = useMockUser()
  const [saving, setSaving] = useState(false)

  const [form, setForm] = useState({
    name: '',
    description: '',
    asset: 'BTCUSDT' as 'BTCUSDT' | 'XAUUSDT',
    max_participants: '',
    entry_capital: '100',
    max_leverage: '100',
    entry_fee_vfc: '0',
    start_at: '',
    settle_at: '',
    sponsor_name: '',
    sponsor_logo_url: '',
    sponsor_url: '',
    organizer: 'VF Caput',
    rules: '',
  })

  const [prizes, setPrizes] = useState<Prize[]>([
    { rank: 1, reward: '' },
  ])

  const addPrize = () => {
    setPrizes(prev => [...prev, { rank: prev.length + 1, reward: '' }])
  }

  const removePrize = (idx: number) => {
    setPrizes(prev => prev.filter((_, i) => i !== idx).map((p, i) => ({ ...p, rank: i + 1 })))
  }

  const updatePrize = (idx: number, reward: string) => {
    setPrizes(prev => prev.map((p, i) => i === idx ? { ...p, reward } : p))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)

    const { error } = await supabase
      .from('trading_competitions')
      .insert({
        name: form.name,
        description: form.description || null,
        asset: form.asset,
        status: 'draft',
        max_participants: form.max_participants ? parseInt(form.max_participants) : null,
        entry_capital: parseFloat(form.entry_capital),
        max_leverage: parseInt(form.max_leverage),
        entry_fee_vfc: parseFloat(form.entry_fee_vfc),
        start_at: new Date(form.start_at).toISOString(),
        settle_at: new Date(form.settle_at).toISOString(),
        prizes: prizes.filter(p => p.reward.trim()),
        sponsor_name: form.sponsor_name || null,
        sponsor_logo_url: form.sponsor_logo_url || null,
        sponsor_url: form.sponsor_url || null,
        organizer: form.organizer,
        rules: form.rules || null,
        created_by: user.id,
      })

    setSaving(false)
    if (!error) {
      router.push('/dashboard/competitions')
    } else {
      alert('Error creating competition: ' + error.message)
    }
  }

  const inputClass = "w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
  const labelClass = "text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block"

  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-20">
      {/* Mission Control Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <Link href="/dashboard/competitions" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.4em] text-blue-500/70 hover:text-blue-400 mb-2 transition-colors">
            <ArrowLeft size={14} /> Abort Deployment
          </Link>
          <h1 className="text-4xl font-black text-white uppercase italic tracking-tighter flex items-center gap-4">
            <Shield className="text-blue-500" size={32} /> Deploy Strategic Operation
          </h1>
          <p className="text-slate-500 text-sm font-medium tracking-wide">Initialize a high-stakes global trading mission for the Syndicate.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        {/* Mission Intelligence */}
        <div className="bg-slate-900/50 backdrop-blur-xl p-10 rounded-[3.5rem] border border-white/5 space-y-8 shadow-2xl shadow-blue-500/5">
          <div className="flex items-center gap-3 text-blue-500">
            <Zap size={24} />
            <h2 className="text-xl font-black uppercase tracking-[0.3em]">Operational Intelligence</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="md:col-span-2">
              <label className={labelClass}>Mission Codename *</label>
              <input 
                type="text" required
                placeholder="e.g. OPERATION: GOLDEN FRACTAL"
                value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                className="w-full px-6 py-4 bg-white/5 border border-white/5 rounded-2xl text-white font-bold focus:ring-4 focus:ring-blue-600/20 transition-all outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Operational Briefing</label>
              <textarea 
                rows={3}
                placeholder="Detail the mission objectives and strategic requirements..."
                value={form.description} onChange={e => setForm({...form, description: e.target.value})}
                className="w-full px-6 py-4 bg-white/5 border border-white/5 rounded-2xl text-white font-bold focus:ring-4 focus:ring-blue-600/20 transition-all outline-none resize-none"
              />
            </div>

            <div>
              <label className={labelClass}>Engagement Asset *</label>
              <div className="flex gap-4">
                {(['BTCUSDT', 'XAUUSDT'] as const).map(a => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setForm({...form, asset: a})}
                    className={`flex-1 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all border ${
                      form.asset === a 
                        ? 'bg-blue-600 text-white border-blue-400 shadow-[0_0_30px_rgba(37,99,235,0.3)]' 
                        : 'bg-white/5 text-slate-500 border-white/5 hover:border-white/10'
                    }`}
                  >
                    {a === 'BTCUSDT' ? '₿ Bitcoin' : '🥇 XAU/USD'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className={labelClass}>Operational Lead (Organizer)</label>
              <input 
                type="text"
                value={form.organizer} onChange={e => setForm({...form, organizer: e.target.value})}
                className="w-full px-6 py-4 bg-white/5 border border-white/5 rounded-2xl text-white font-bold focus:ring-4 focus:ring-blue-600/20 transition-all outline-none"
              />
            </div>
          </div>
        </div>

        {/* Operational Parameters */}
        <div className="bg-slate-900/50 backdrop-blur-xl p-10 rounded-[3.5rem] border border-white/5 space-y-8 shadow-2xl shadow-blue-500/5">
          <div className="flex items-center gap-3 text-emerald-500">
            <Target size={24} />
            <h2 className="text-xl font-black uppercase tracking-[0.3em]">Operational Parameters</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/5 p-6 rounded-3xl space-y-3">
              <label className={labelClass}>Entry Capital</label>
              <div className="relative">
                <input 
                  type="number" step="1" min="1"
                  value={form.entry_capital} onChange={e => setForm({...form, entry_capital: e.target.value})}
                  className="w-full bg-transparent text-2xl font-black text-white focus:outline-none"
                />
                <span className="absolute right-0 top-1/2 -translate-y-1/2 text-xs font-black text-slate-500">USDT</span>
              </div>
            </div>

            <div className="bg-white/5 p-6 rounded-3xl space-y-3">
              <label className={labelClass}>Max Leverage</label>
              <div className="relative">
                <input 
                  type="number" step="1" min="1" max="200"
                  value={form.max_leverage} onChange={e => setForm({...form, max_leverage: e.target.value})}
                  className="w-full bg-transparent text-2xl font-black text-white focus:outline-none"
                />
                <span className="absolute right-0 top-1/2 -translate-y-1/2 text-xs font-black text-slate-500">X</span>
              </div>
            </div>

            <div className="bg-white/5 p-6 rounded-3xl space-y-3 border border-emerald-500/10">
              <label className={labelClass + " text-emerald-400"}>Commission Fee (VFC)</label>
              <div className="relative">
                <input 
                  type="number" step="1" min="0"
                  placeholder="0"
                  value={form.entry_fee_vfc} onChange={e => setForm({...form, entry_fee_vfc: e.target.value})}
                  className="w-full bg-transparent text-2xl font-black text-emerald-400 focus:outline-none"
                />
                <Coins className="absolute right-0 top-1/2 -translate-y-1/2 text-emerald-500" size={18} />
              </div>
            </div>
          </div>
        </div>

        {/* Deployment Schedule */}
        <div className="bg-slate-900/50 backdrop-blur-xl p-10 rounded-[3.5rem] border border-white/5 space-y-8 shadow-2xl shadow-blue-500/5">
          <div className="flex items-center gap-3 text-blue-500">
            <Clock size={24} />
            <h2 className="text-xl font-black uppercase tracking-[0.3em]">Deployment Schedule</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className={labelClass}>Start Signal (Activation) *</label>
              <input 
                type="datetime-local" required
                value={form.start_at} onChange={e => setForm({...form, start_at: e.target.value})}
                className="w-full px-6 py-4 bg-white/5 border border-white/5 rounded-2xl text-white font-bold focus:ring-4 focus:ring-blue-600/20 transition-all outline-none [color-scheme:dark]"
              />
            </div>

            <div className="space-y-2">
              <label className={labelClass}>Settlement Signal (Expiration) *</label>
              <input 
                type="datetime-local" required
                value={form.settle_at} onChange={e => setForm({...form, settle_at: e.target.value})}
                className="w-full px-6 py-4 bg-white/5 border border-white/5 rounded-2xl text-white font-bold focus:ring-4 focus:ring-blue-600/20 transition-all outline-none [color-scheme:dark]"
              />
            </div>
          </div>
        </div>

        {/* Bounty & Payouts */}
        <div className="bg-slate-900/50 backdrop-blur-xl p-10 rounded-[3.5rem] border border-white/5 space-y-8 shadow-2xl shadow-blue-500/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-amber-500">
              <Crown size={24} />
              <h2 className="text-xl font-black uppercase tracking-[0.3em]">Mission Rewards</h2>
            </div>
            <button type="button" onClick={addPrize} className="px-5 py-2.5 bg-amber-500/10 text-amber-500 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-amber-500/20 flex items-center gap-2 border border-amber-500/20 transition-all">
              <Plus size={14} /> Add Tier
            </button>
          </div>

          <div className="space-y-4">
            {prizes.map((p, idx) => (
              <div key={idx} className="flex items-center gap-6 p-4 rounded-3xl bg-white/5 border border-white/5 group">
                <div className="w-12 h-12 rounded-2xl bg-slate-950 flex items-center justify-center font-black text-amber-500 border border-amber-500/20">
                  #{p.rank}
                </div>
                <input
                  type="text"
                  placeholder="e.g. 5,000 VFC + Syndicate Badge"
                  value={p.reward}
                  onChange={e => updatePrize(idx, e.target.value)}
                  className="bg-transparent flex-1 text-white font-bold focus:outline-none placeholder:text-slate-700"
                />
                {prizes.length > 1 && (
                  <button type="button" onClick={() => removePrize(idx)} className="p-3 text-red-500/40 hover:text-red-500 hover:bg-red-500/10 rounded-2xl transition-all">
                    <Trash2 size={18} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Rules of Engagement */}
        <div className="bg-slate-900/50 backdrop-blur-xl p-10 rounded-[3.5rem] border border-white/5 space-y-8 shadow-2xl shadow-blue-500/5">
          <div className="flex items-center gap-3 text-white">
            <Shield size={24} />
            <h2 className="text-xl font-black uppercase tracking-[0.3em]">Rules of Engagement (ROE)</h2>
          </div>

          <textarea
            rows={5}
            placeholder="Specify strictly operational rules and compliance requirements..."
            value={form.rules} onChange={e => setForm({...form, rules: e.target.value})}
            className="w-full px-6 py-4 bg-white/5 border border-white/5 rounded-2xl text-white font-bold focus:ring-4 focus:ring-blue-600/20 transition-all outline-none resize-none"
          />
        </div>

        {/* Final Execution */}
        <div className="flex items-center justify-end gap-6 pt-10">
          <Link 
            href="/dashboard/competitions"
            className="px-8 py-4 text-slate-500 font-black text-[11px] uppercase tracking-[0.3em] hover:text-white transition-colors"
          >
            Cancel Mission
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="px-12 py-5 bg-blue-600 text-white rounded-[2rem] font-black text-xs uppercase tracking-[0.3em] hover:bg-blue-500 transition-all shadow-[0_20px_40px_rgba(37,99,235,0.3)] disabled:opacity-50 flex items-center gap-3"
          >
            {saving ? 'Processing...' : (
              <>
                <Zap size={20} /> Initialize Strategic Operation
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}
