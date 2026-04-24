'use client'

import React, { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase/client'
import { 
  Target, 
  Plus, 
  Search, 
  Filter, 
  Trophy, 
  Users, 
  Calendar, 
  ChevronRight,
  MoreVertical,
  CheckCircle2,
  Activity,
  Zap
} from 'lucide-react'
import Link from 'next/link'

interface Competition {
  id: string
  title: string
  status: string
  start_date: string
  end_date: string
  prizes: any
  participant_count?: number
}

export default function OperationalMissions() {
  const [missions, setMissions] = useState<Competition[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadMissions()
  }, [])

  const loadMissions = async () => {
    setLoading(true)
    const { data } = await supabase
      .from('trading_competitions')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (data) setMissions(data as Competition[])
    setLoading(false)
  }

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="j-heading text-4xl mb-2">Operational Missions</h1>
          <p className="j-data-label">Deployment control for broker challenges and contests</p>
        </div>
        <Link href="/admin/competitions/create" className="j-btn-primary flex items-center gap-3">
          <Plus size={18} /> Initialise Mission
        </Link>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {loading ? (
          Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="h-48 j-card animate-pulse bg-slate-50/50" />
          ))
        ) : (
          missions.map((mission) => (
            <div key={mission.id} className="j-card j-card-hover group relative overflow-hidden">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100 group-hover:scale-110 transition-transform">
                    <Target size={28} />
                  </div>
                  <div>
                    <h3 className="j-heading text-xl leading-tight">{mission.title}</h3>
                    <div className="flex items-center gap-2 j-data-label text-slate-400 mt-1">
                      <Zap size={10} className="text-amber-500" />
                      ID: {mission.id.slice(0, 12)}
                    </div>
                  </div>
                </div>
                <span className={`px-4 py-1.5 rounded text-[9px] font-black uppercase tracking-widest border ${
                  mission.status === 'open' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                  mission.status === 'settled' ? 'bg-slate-900 text-white border-slate-700' :
                  'bg-blue-50 text-blue-600 border-blue-100'
                }`}>
                  {mission.status}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-6 p-6 rounded-2xl bg-slate-50 border border-slate-100 mb-6">
                <div className="space-y-1">
                  <div className="j-data-label !text-[8px]">Personnel</div>
                  <div className="j-data-value !text-lg flex items-center gap-2">
                    <Users size={16} className="text-blue-500" />
                    {mission.participant_count || 0}
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="j-data-label !text-[8px]">Reward Pool</div>
                  <div className="j-data-value !text-lg flex items-center gap-2">
                    <Trophy size={16} className="text-amber-500" />
                    <span className="truncate">VFC Pool</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="j-data-label !text-[8px]">Timeline</div>
                  <div className="j-data-value !text-[10px] uppercase font-black text-slate-500 flex items-center gap-2 pt-1.5">
                    <Calendar size={14} className="text-slate-400" />
                    {new Date(mission.end_date).toLocaleDateString()}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex -space-x-2">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white" />
                  ))}
                  <div className="w-8 h-8 rounded-full bg-slate-900 text-white text-[8px] font-black flex items-center justify-center border-2 border-white">
                    +12
                  </div>
                </div>
                <button className="text-blue-600 j-data-label flex items-center gap-2 hover:gap-3 transition-all font-black">
                  Operational Control <ChevronRight size={16} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
