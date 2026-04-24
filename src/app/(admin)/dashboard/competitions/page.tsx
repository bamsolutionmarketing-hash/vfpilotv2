'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase/client'
import { 
  Plus, 
  Trophy, 
  Users, 
  Clock, 
  Eye, 
  Settings, 
  ChevronRight,
  Zap,
  CheckCircle2,
  XCircle,
  AlertTriangle
} from 'lucide-react'

interface Competition {
  id: string
  name: string
  asset: string
  status: string
  max_participants: number | null
  entry_capital: number
  entry_fee_vfc: number
  start_at: string
  settle_at: string
  sponsor_name: string | null
  organizer: string
  created_at: string
  participant_count?: number
}

const statusConfig: Record<string, { label: string; color: string; icon: React.ElementType }> = {
  draft: { label: 'Draft', color: 'bg-slate-100 text-slate-500', icon: Settings },
  open: { label: 'Open', color: 'bg-emerald-100 text-emerald-700', icon: Zap },
  live: { label: 'Live', color: 'bg-blue-100 text-blue-700', icon: Clock },
  settled: { label: 'Settled', color: 'bg-amber-100 text-amber-700', icon: CheckCircle2 },
  cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-500', icon: XCircle },
}

export default function AdminCompetitionsPage() {
  const [competitions, setCompetitions] = useState<Competition[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadCompetitions()
  }, [])

  const loadCompetitions = async () => {
    setLoading(true)
    const { data } = await supabase
      .from('trading_competitions')
      .select('*')
      .order('created_at', { ascending: false })

    if (data) {
      const compsWithCounts = await Promise.all(
        (data as Competition[]).map(async (comp) => {
          const { count } = await supabase
            .from('competition_entries')
            .select('*', { count: 'exact', head: true })
            .eq('competition_id', comp.id)
          return { ...comp, participant_count: count || 0 }
        })
      )
      setCompetitions(compsWithCounts)
    }
    setLoading(false)
  }

  const updateStatus = async (id: string, newStatus: string) => {
    await supabase
      .from('trading_competitions')
      .update({ status: newStatus, updated_at: new Date().toISOString() })
      .eq('id', id)
    loadCompetitions()
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-slate-900 uppercase italic tracking-tight">VF Arena Manager</h1>
          <p className="text-sm text-slate-400 font-medium mt-1">Create and manage trading competitions</p>
        </div>
        <Link 
          href="/dashboard/competitions/create"
          className="px-6 py-3 bg-blue-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-lg"
        >
          <Plus size={18} /> New Competition
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total', value: competitions.length, color: 'text-slate-900' },
          { label: 'Open', value: competitions.filter(c => c.status === 'open').length, color: 'text-emerald-600' },
          { label: 'Live', value: competitions.filter(c => c.status === 'live').length, color: 'text-blue-600' },
          { label: 'Settled', value: competitions.filter(c => c.status === 'settled').length, color: 'text-amber-600' },
        ].map((s, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100">
            <div className={`text-3xl font-black ${s.color}`}>{s.value}</div>
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-[2rem] border border-slate-100 overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-slate-400 font-bold">Loading...</div>
        ) : competitions.length === 0 ? (
          <div className="p-12 text-center space-y-4">
            <Trophy size={40} className="mx-auto text-slate-300" />
            <p className="text-slate-400 font-bold">No competitions yet</p>
            <Link href="/dashboard/competitions/create" className="text-blue-600 font-bold text-sm">Create your first →</Link>
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {competitions.map((comp) => {
              const st = statusConfig[comp.status] || statusConfig.draft
              const StatusIcon = st.icon
              return (
                <div key={comp.id} className="p-6 flex items-center justify-between hover:bg-slate-50/50 transition-colors">
                  <div className="flex items-center gap-5 flex-1 min-w-0">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-2xl flex-shrink-0">
                      {comp.asset === 'BTCUSDT' ? '₿' : '🥇'}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-3">
                        <h3 className="font-black text-slate-900 truncate">{comp.name}</h3>
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest inline-flex items-center gap-1 ${st.color}`}>
                          <StatusIcon size={10} /> {st.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 mt-1">
                        <span>{comp.asset}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1"><Users size={10} /> {comp.participant_count || 0}{comp.max_participants ? `/${comp.max_participants}` : ''}</span>
                        <span>•</span>
                        <span>{comp.entry_capital}U capital</span>
                        {comp.entry_fee_vfc > 0 && (<><span>•</span><span>{comp.entry_fee_vfc} VFC fee</span></>)}
                        {comp.sponsor_name && (<><span>•</span><span>🏢 {comp.sponsor_name}</span></>)}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    {comp.status === 'draft' && (
                      <button onClick={() => updateStatus(comp.id, 'open')} className="px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-100">
                        Open
                      </button>
                    )}
                    {comp.status === 'open' && (
                      <button onClick={() => updateStatus(comp.id, 'live')} className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-100">
                        Go Live
                      </button>
                    )}
                    {comp.status === 'live' && (
                      <Link 
                        href={`/dashboard/competitions/${comp.id}/settle`}
                        className="px-3 py-1.5 bg-amber-50 text-amber-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-amber-100"
                      >
                        Settle
                      </Link>
                    )}
                    {(comp.status === 'draft' || comp.status === 'open') && (
                      <button onClick={() => updateStatus(comp.id, 'cancelled')} className="px-3 py-1.5 bg-red-50 text-red-500 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-100">
                        Cancel
                      </button>
                    )}
                    <Link 
                      href={`/arcade/challenge/${comp.id}`}
                      className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-colors"
                    >
                      <Eye size={16} />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
