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
  Trash2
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
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link href="/dashboard/competitions" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 mb-4">
            <ArrowLeft size={14} /> Back to Manager
          </Link>
          <h1 className="text-3xl font-black text-slate-900 uppercase italic tracking-tight">New Competition</h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Info */}
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 space-y-6">
          <div className="flex items-center gap-3 text-slate-900">
            <Trophy size={20} />
            <h2 className="text-lg font-black uppercase tracking-widest">Basic Information</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className={labelClass}>Competition Name *</label>
              <input 
                type="text" required
                placeholder="e.g. BTC Weekly Showdown"
                value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                className={inputClass}
              />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Description</label>
              <textarea 
                rows={3}
                placeholder="Mô tả ngắn về cuộc thi..."
                value={form.description} onChange={e => setForm({...form, description: e.target.value})}
                className={inputClass + " resize-none"}
              />
            </div>

            <div>
              <label className={labelClass}>Asset *</label>
              <div className="flex gap-3">
                {(['BTCUSDT', 'XAUUSDT'] as const).map(a => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setForm({...form, asset: a})}
                    className={`flex-1 py-3 rounded-xl font-black text-sm transition-all ${
                      form.asset === a ? 'bg-slate-900 text-white shadow-lg' : 'bg-slate-50 text-slate-400 border border-slate-200'
                    }`}
                  >
                    {a === 'BTCUSDT' ? '₿ Bitcoin' : '🥇 Gold'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className={labelClass}>Organizer</label>
              <input 
                type="text"
                value={form.organizer} onChange={e => setForm({...form, organizer: e.target.value})}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* Trading Settings */}
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 space-y-6">
          <div className="flex items-center gap-3 text-slate-900">
            <Target size={20} />
            <h2 className="text-lg font-black uppercase tracking-widest">Trading Settings</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className={labelClass}>Entry Capital (USDT)</label>
              <input 
                type="number" step="1" min="1"
                value={form.entry_capital} onChange={e => setForm({...form, entry_capital: e.target.value})}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Max Leverage</label>
              <input 
                type="number" step="1" min="1" max="200"
                value={form.max_leverage} onChange={e => setForm({...form, max_leverage: e.target.value})}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Entry Fee (VFC) 💰</label>
              <input 
                type="number" step="1" min="0"
                placeholder="0 = Free"
                value={form.entry_fee_vfc} onChange={e => setForm({...form, entry_fee_vfc: e.target.value})}
                className={inputClass}
              />
              <p className="text-[9px] text-slate-400 mt-1 font-medium">VFC deducted from Arcade Wallet on entry</p>
            </div>

            <div>
              <label className={labelClass}>Max Participants</label>
              <input 
                type="number" step="1" min="1"
                placeholder="Leave empty = Unlimited"
                value={form.max_participants} onChange={e => setForm({...form, max_participants: e.target.value})}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* Schedule */}
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 space-y-6">
          <div className="flex items-center gap-3 text-slate-900">
            <Clock size={20} />
            <h2 className="text-lg font-black uppercase tracking-widest">Schedule</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>Start Date & Time *</label>
              <input 
                type="datetime-local" required
                value={form.start_at} onChange={e => setForm({...form, start_at: e.target.value})}
                className={inputClass}
              />
              <p className="text-[9px] text-slate-400 mt-1 font-medium">When users can start entering trades</p>
            </div>

            <div>
              <label className={labelClass}>Settlement Date & Time *</label>
              <input 
                type="datetime-local" required
                value={form.settle_at} onChange={e => setForm({...form, settle_at: e.target.value})}
                className={inputClass}
              />
              <p className="text-[9px] text-slate-400 mt-1 font-medium">When trades are settled and PnL calculated</p>
            </div>
          </div>
        </div>

        {/* Prizes */}
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-slate-900">
              <Crown size={20} />
              <h2 className="text-lg font-black uppercase tracking-widest">Prizes (Sponsor)</h2>
            </div>
            <button type="button" onClick={addPrize} className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-100 flex items-center gap-1">
              <Plus size={12} /> Add Prize
            </button>
          </div>

          <p className="text-xs text-slate-400 font-medium">Phần thưởng từ nhà tài trợ (sàn giao dịch). Ví dụ: "50 USDT", "VIP Account 1 tháng", "Free EA License"</p>

          <div className="space-y-3">
            {prizes.map((p, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <span className="w-10 text-center font-black text-slate-400 text-sm">#{p.rank}</span>
                <input
                  type="text"
                  placeholder="e.g. 50 USDT from Exness"
                  value={p.reward}
                  onChange={e => updatePrize(idx, e.target.value)}
                  className={inputClass + " flex-1"}
                />
                {prizes.length > 1 && (
                  <button type="button" onClick={() => removePrize(idx)} className="p-2 text-red-400 hover:bg-red-50 rounded-xl">
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Sponsor Info */}
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 space-y-6">
          <div className="flex items-center gap-3 text-slate-900">
            <Zap size={20} />
            <h2 className="text-lg font-black uppercase tracking-widest">Sponsor Information</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className={labelClass}>Sponsor Name</label>
              <input 
                type="text"
                placeholder="e.g. Exness"
                value={form.sponsor_name} onChange={e => setForm({...form, sponsor_name: e.target.value})}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Sponsor Logo URL</label>
              <input 
                type="url"
                placeholder="https://..."
                value={form.sponsor_logo_url} onChange={e => setForm({...form, sponsor_logo_url: e.target.value})}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Sponsor Website</label>
              <input 
                type="url"
                placeholder="https://..."
                value={form.sponsor_url} onChange={e => setForm({...form, sponsor_url: e.target.value})}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* Rules */}
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 space-y-6">
          <div className="flex items-center gap-3 text-slate-900">
            <Coins size={20} />
            <h2 className="text-lg font-black uppercase tracking-widest">Rules & Terms</h2>
          </div>

          <textarea
            rows={5}
            placeholder="Quy định chi tiết cuộc thi. Ví dụ: mỗi user chỉ được đặt 1 lệnh, không được thay đổi sau khi submit..."
            value={form.rules} onChange={e => setForm({...form, rules: e.target.value})}
            className={inputClass + " resize-none"}
          />
        </div>

        {/* Submit */}
        <div className="flex items-center justify-end gap-4">
          <Link 
            href="/dashboard/competitions"
            className="px-6 py-3 text-slate-400 font-black text-sm uppercase tracking-widest hover:text-slate-900"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-blue-700 transition-colors shadow-xl disabled:opacity-50 flex items-center gap-2"
          >
            {saving ? 'Creating...' : 'Create Competition'}
          </button>
        </div>
      </form>
    </div>
  )
}
