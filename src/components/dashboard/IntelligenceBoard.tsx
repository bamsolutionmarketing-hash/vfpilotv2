'use client'

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Shield, 
  Zap, 
  Activity, 
  ChevronRight, 
  Globe, 
  Search,
  MessageSquare,
  AlertTriangle,
  ExternalLink,
  Target
} from 'lucide-react'
import { supabase } from '@/lib/supabase/client'
import Link from 'next/link'

interface IntelReport {
  id: string
  title: string
  content: string
  source_url?: string
  ai_summary?: string
  category: string
  importance: number
  created_at: string
}

export default function IntelligenceBoard() {
  const [reports, setReports] = useState<IntelReport[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'all' | 'high' | 'market'>('all')

  useEffect(() => {
    async function fetchIntel() {
      setLoading(true)
      const { data, error } = await supabase
        .from('intelligence_feed')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10)
      
      if (data) setReports(data)
      setLoading(false)
    }
    fetchIntel()
  }, [])

  const filteredReports = reports.filter(r => {
    if (activeTab === 'high') return r.importance >= 4
    if (activeTab === 'market') return r.category === 'market_news'
    return true
  })

  return (
    <section className="bg-slate-900 rounded-[3rem] overflow-hidden shadow-2xl border border-white/5 relative">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 p-12 opacity-5">
        <Globe size={200} />
      </div>
      
      <div className="p-10 space-y-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-400">
                Syndicate Intel Feed
              </h3>
            </div>
            <h2 className="text-3xl font-black text-white italic uppercase tracking-tight">
              Global <span className="text-blue-500">Intelligence</span> Board
            </h2>
          </div>

          <div className="flex items-center gap-2 p-1.5 bg-white/5 rounded-2xl border border-white/5">
            {[
              { id: 'all', label: 'All Intel' },
              { id: 'high', label: 'High Priority' },
              { id: 'market', label: 'Market Ops' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
                  activeTab === tab.id 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' 
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map(i => <div key={i} className="h-24 bg-white/5 rounded-3xl animate-pulse" />)}
            </div>
          ) : filteredReports.length > 0 ? (
            <AnimatePresence mode="popLayout">
              {filteredReports.map((report, idx) => (
                <motion.div
                  key={report.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="group relative p-6 rounded-[2rem] bg-white/5 border border-white/5 hover:border-blue-500/30 hover:bg-white/10 transition-all cursor-pointer overflow-hidden"
                >
                  <div className={`absolute top-0 left-0 w-1 h-full ${
                    report.importance >= 4 ? 'bg-red-500' : 'bg-blue-600'
                  }`} />

                  <div className="flex items-start justify-between gap-6">
                    <div className="space-y-3 flex-1">
                      <div className="flex items-center gap-4">
                        <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded border ${
                          report.importance >= 4 ? 'bg-red-500/10 text-red-500 border-red-500/20' : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                        }`}>
                          {report.importance >= 4 ? 'CRITICAL INTEL' : 'SECURE DATA'}
                        </span>
                        <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">
                          {new Date(report.created_at).toLocaleTimeString()} • {report.category}
                        </span>
                      </div>
                      
                      <h4 className="text-lg font-black text-white group-hover:text-blue-400 transition-colors leading-tight">
                        {report.title}
                      </h4>
                      
                      <p className="text-slate-400 text-xs font-medium leading-relaxed line-clamp-2">
                        {report.ai_summary || report.content}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-4">
                      {report.source_url && (
                        <a 
                          href={report.source_url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="p-3 bg-white/5 rounded-xl text-slate-500 hover:text-white hover:bg-blue-600 transition-all"
                        >
                          <ExternalLink size={14} />
                        </a>
                      )}
                      <div className="text-right">
                        <div className="text-[10px] font-black text-blue-500">VERIFIED</div>
                        <div className="text-[8px] font-bold text-slate-600 uppercase">Syndicate AI Review</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          ) : (
            <div className="bg-white/5 rounded-[2.5rem] p-16 text-center border border-dashed border-white/10 space-y-4">
              <Shield size={40} className="mx-auto text-slate-700" />
              <div className="space-y-1">
                <h4 className="font-black text-slate-500 uppercase">No active intelligence</h4>
                <p className="text-xs text-slate-600">Missions are being deployed. Check back shortly.</p>
              </div>
            </div>
          )}
        </div>

        <div className="pt-4 flex items-center justify-between border-t border-white/5">
          <div className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
            <Target size={12} className="text-blue-600" /> System verified: {reports.length} reports today
          </div>
          <Link href="/arcade/bazaar" className="text-[10px] font-black text-blue-400 uppercase tracking-widest hover:text-white transition-colors flex items-center gap-2">
            Join Intelligence Operations <ChevronRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  )
}
