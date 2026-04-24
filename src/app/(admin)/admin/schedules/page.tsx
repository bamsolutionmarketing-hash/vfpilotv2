'use client'

import React, { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase/client'
import { 
  Calendar, 
  Plus, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Trash2, 
  ChevronRight,
  MoreVertical,
  Activity,
  History
} from 'lucide-react'

interface Schedule {
  id: string
  reward_id: string
  reward_name: string
  distribution_type: string
  cron_expression: string
  last_distributed_at: string
  next_run_at: string
  is_active: boolean
}

export default function DeploymentSchedules() {
  const [schedules, setSchedules] = useState<Schedule[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadSchedules()
  }, [])

  const loadSchedules = async () => {
    setLoading(true)
    const { data } = await supabase
      .from('reward_schedules_with_names') // Using the view we created
      .select('*')
      .order('next_run_at', { ascending: true })
    
    if (data) setSchedules(data as any[])
    setLoading(false)
  }

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="j-heading text-4xl mb-2">Deployment Schedules</h1>
          <p className="j-data-label">Automated value distribution timelines</p>
        </div>
        <button className="j-btn-primary flex items-center gap-3">
          <Plus size={18} /> Add Schedule
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {loading ? (
          Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="h-48 j-card animate-pulse bg-slate-50/50" />
          ))
        ) : (
          schedules.map((schedule) => (
            <div key={schedule.id} className="j-card j-card-hover group flex flex-col justify-between overflow-hidden">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100 group-hover:scale-110 transition-transform">
                      <Clock size={24} />
                    </div>
                    <div>
                      <h3 className="j-heading text-xl leading-tight">{schedule.reward_name}</h3>
                      <div className="j-data-label text-slate-400 mt-1">TYPE: {schedule.distribution_type}</div>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded text-[9px] font-black uppercase tracking-widest ${
                    schedule.is_active ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'
                  }`}>
                    {schedule.is_active ? 'Online' : 'Standby'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-6 p-6 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="space-y-1">
                    <div className="j-data-label !text-[8px]">Last Execution</div>
                    <div className="j-data-value !text-sm flex items-center gap-2">
                      <History size={14} className="text-slate-400" />
                      {schedule.last_distributed_at ? new Date(schedule.last_distributed_at).toLocaleString() : 'NEVER'}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="j-data-label !text-[8px]">Next Run Target</div>
                    <div className="j-data-value !text-sm flex items-center gap-2 text-blue-600">
                      <Activity size={14} />
                      {new Date(schedule.next_run_at).toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <Calendar size={14} className="text-slate-400" />
                  Frequency: {schedule.cron_expression}
                </div>
                <button className="text-blue-600 j-data-label flex items-center gap-2 hover:gap-3 transition-all font-black">
                  Reschedule <ChevronRight size={16} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
