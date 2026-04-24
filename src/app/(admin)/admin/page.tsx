'use client'

import React, { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase/client'
import { 
  Users, 
  Target, 
  TrendingUp, 
  Zap, 
  Activity, 
  Settings, 
  ImageIcon, 
  Plus,
  ChevronRight,
  ArrowUpRight,
  Shield,
  Activity as ActivityIcon,
  Globe,
  Database
} from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function AdminDashboard() {
  const stats = [
    { label: 'Active Users', value: '1,284', change: '+12%', icon: Users },
    { label: 'Live Competitions', value: '8', change: '+2', icon: Target },
    { label: 'Currency Circulation', value: '8.4M', change: '-5%', icon: Zap },
    { label: 'Growth Index', value: '154%', change: '+18%', icon: TrendingUp },
  ]

  const recentChallenges = [
    { id: 1, name: 'Gold Rush Challenge', participants: 156, prize: '50,000 VFC', status: 'Live' },
    { id: 2, name: 'Crypto Whale Hunt', participants: 89, prize: '100,000 VFC', status: 'Recruiting' },
    { id: 3, name: 'Forex Masterclass', participants: 42, prize: '25,000 VFC', status: 'Live' },
  ]

  const activeBanners = [
    { id: 1, title: 'Summer Trading Challenge', clicks: 245, status: 'Active' },
    { id: 2, title: 'Broker Referral Bonus', clicks: 89, status: 'Active' },
  ]

  return (
    <div className="space-y-10">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="j-heading text-4xl mb-2">Administrative Dashboard</h1>
          <p className="j-data-label text-slate-500">System metrics and platform control</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end">
            <div className="j-data-label">Security Status</div>
            <div className="text-sm font-black text-slate-900 italic">Administrator Access</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
            <Shield size={24} />
          </div>
        </div>
      </div>

      {/* Stats Grid - Using .j-card style */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="j-card j-card-hover group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-blue-600 transition-colors">
                <stat.icon size={20} />
              </div>
              <div className="flex items-center gap-1 text-[10px] font-black text-emerald-500 bg-emerald-50 px-2 py-1 rounded">
                <ArrowUpRight size={12} />
                {stat.change}
              </div>
            </div>
            <div className="j-data-value text-3xl">{stat.value}</div>
            <div className="j-data-label mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Main Control: Broker Challenges */}
        <div className="lg:col-span-8 space-y-8">
          <div className="j-card !p-0 overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-3">
                <Target className="text-blue-600" size={24} />
                <h3 className="j-heading text-lg">Active Competitions</h3>
              </div>
              <Link href="/admin/competitions/create" className="j-btn-primary !px-6 !py-3">
                Create Competition
              </Link>
            </div>
            <div className="divide-y divide-slate-50">
              {recentChallenges.map(challenge => (
                <div key={challenge.id} className="p-8 flex items-center justify-between hover:bg-slate-50/50 transition-colors group">
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-400 group-hover:text-blue-600 transition-colors">
                      M-{challenge.id.toString().padStart(2, '0')}
                    </div>
                    <div>
                      <div className="j-heading text-base leading-tight">{challenge.name}</div>
                      <div className="j-data-label mt-1">
                        {challenge.participants} Users • <span className="text-emerald-500">{challenge.prize} Pool</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className={`px-4 py-1.5 rounded text-[9px] font-black uppercase tracking-widest border ${
                      challenge.status === 'Live' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-blue-50 text-blue-600 border-blue-100'
                    }`}>
                      {challenge.status}
                    </span>
                    <ChevronRight size={18} className="text-slate-300 group-hover:text-blue-600 transition-colors" />
                  </div>
                </div>
              ))}
            </div>
            <Link href="/admin/competitions" className="block p-4 text-center j-data-label hover:bg-slate-50 hover:text-blue-600 transition-all border-t border-slate-100">
              View All Competition Data →
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="j-card space-y-6">
              <div className="flex items-center gap-3">
                <Settings className="text-slate-400" size={20} />
                <h4 className="j-heading text-sm">System Toggles</h4>
              </div>
              <div className="space-y-3">
                {[
                  { label: 'Maintenance Mode', active: false },
                  { label: 'Registration Gate', active: true },
                ].map(s => (
                  <div key={s.label} className="flex items-center justify-between p-4 rounded-lg bg-slate-50 border border-slate-100">
                    <span className="j-data-label text-slate-600">{s.label}</span>
                    <button className={`w-10 h-5 rounded-full transition-all relative ${s.active ? 'bg-blue-600' : 'bg-slate-300'}`}>
                      <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${s.active ? 'right-1' : 'left-1'}`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="j-card bg-slate-900 border-none !after:hidden relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
                <Shield size={100} className="text-blue-500" />
              </div>
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="space-y-2">
                  <h4 className="j-heading text-white text-sm">Server Status</h4>
                  <p className="text-[10px] text-slate-400 font-bold tracking-wider leading-relaxed">
                    All systems operational. No critical issues detected.
                  </p>
                </div>
                <button className="j-btn-outline !bg-white/5 !text-white !border-white/10 hover:!bg-white/10 mt-6 !px-4 !py-2.5">
                  Audit Logs
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Controls */}
        <div className="lg:col-span-4 space-y-8">
          <div className="j-card space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ImageIcon className="text-blue-600" size={20} />
                <h4 className="j-heading text-sm">Active Marketing Assets</h4>
              </div>
              <Link href="/admin/banners" className="p-2 hover:bg-slate-50 rounded-lg transition-colors">
                <Settings size={14} className="text-slate-400" />
              </Link>
            </div>
            <div className="space-y-4">
              {activeBanners.map(banner => (
                <div key={banner.id} className="p-4 rounded-lg border border-slate-100 hover:border-blue-500/20 transition-all bg-slate-50/30">
                  <div className="flex items-center justify-between mb-2">
                    <div className="j-heading text-[11px] truncate pr-2">{banner.title}</div>
                    <span className="j-data-label text-emerald-500 bg-emerald-50 px-1.5 py-0.5 rounded">
                      {banner.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 j-data-label">
                      <ActivityIcon size={12} className="text-blue-500" /> {banner.clicks} CLICKS
                    </div>
                    <button className="text-[9px] font-black text-blue-600 uppercase">Edit</button>
                  </div>
                </div>
              ))}
              <button className="w-full py-4 border-2 border-dashed border-slate-200 rounded-lg j-data-label text-slate-400 hover:border-blue-500/30 hover:text-blue-600 transition-all">
                + New Marketing Asset
              </button>
            </div>
          </div>

          <div className="j-card space-y-6 bg-blue-600 border-none !after:hidden text-white shadow-xl shadow-blue-500/20">
            <div className="space-y-1">
              <h4 className="j-heading text-white text-sm">System Metrics</h4>
              <p className="text-[10px] opacity-80 font-bold uppercase tracking-wider">
                Overall performance is 15% above target.
              </p>
            </div>
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between text-[9px] font-black uppercase tracking-widest border-b border-white/10 pb-2">
                <span>User Retention</span>
                <span className="text-emerald-300">84%</span>
              </div>
              <div className="flex items-center justify-between text-[9px] font-black uppercase tracking-widest border-b border-white/10 pb-2">
                <span>Arcade Engagement</span>
                <span className="text-emerald-300">2,412 pts</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
