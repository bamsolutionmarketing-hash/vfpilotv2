'use client'

import React, { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase/client'
import { 
  Users, 
  Search, 
  Filter, 
  MoreVertical, 
  Shield, 
  ShieldAlert, 
  CheckCircle2, 
  XCircle,
  Mail,
  Calendar,
  ChevronRight
} from 'lucide-react'

interface UserProfile {
  id: string
  business_name: string
  role: string
  is_suspended: boolean
  created_at: string
}

export default function MercenaryDirectory() {
  const [users, setUsers] = useState<UserProfile[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadUsers()
  }, [])

  const loadUsers = async () => {
    setLoading(true)
    const { data } = await supabase
      .from('user_profiles')
      .select('id, business_name, role, is_suspended, created_at')
      .order('created_at', { ascending: false })
    
    if (data) setUsers(data as UserProfile[])
    setLoading(false)
  }

  const toggleSuspension = async (id: string, currentStatus: boolean) => {
    await supabase
      .from('user_profiles')
      .update({ is_suspended: !currentStatus })
      .eq('id', id)
    loadUsers()
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="j-heading text-4xl mb-2">User Management</h1>
          <p className="j-data-label">Platform user accounts & access control</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search users..."
              className="bg-white border border-slate-200 rounded-xl py-3 pl-12 pr-6 text-[10px] font-black uppercase tracking-widest focus:border-blue-500 outline-none transition-all w-64 shadow-sm"
            />
          </div>
          <button className="p-3 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-blue-600 transition-colors shadow-sm">
            <Filter size={20} />
          </button>
        </div>
      </div>

      {/* Table - Using .j-table and .j-card style */}
      <div className="j-card !p-0 overflow-hidden">
        <table className="j-table">
          <thead>
            <tr>
              <th className="px-8 py-5">User Profile</th>
              <th className="px-6 py-5">Role</th>
              <th className="px-6 py-5">Status</th>
              <th className="px-6 py-5">Registration Date</th>
              <th className="px-8 py-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="animate-pulse">
                  <td colSpan={5} className="px-8 py-8 h-20 bg-slate-50/30" />
                </tr>
              ))
            ) : (
              users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 font-black text-sm border border-slate-200 uppercase">
                        {u.business_name?.[0] || 'U'}
                      </div>
                      <div>
                        <div className="j-heading text-sm">{u.business_name || 'Individual User'}</div>
                        <div className="text-[10px] font-bold text-slate-400 tracking-wider">ID: {u.id.slice(0, 12)}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <span className={`px-3 py-1 rounded text-[9px] font-black uppercase tracking-widest ${
                      u.role === 'admin' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="px-6 py-6">
                    {u.is_suspended ? (
                      <span className="flex items-center gap-2 text-red-500 text-[10px] font-black uppercase tracking-widest">
                        <XCircle size={14} /> Suspended
                      </span>
                    ) : (
                      <span className="flex items-center gap-2 text-emerald-500 text-[10px] font-black uppercase tracking-widest">
                        <CheckCircle2 size={14} /> Active
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-6 j-data-label text-slate-500 !tracking-widest">
                    {new Date(u.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => toggleSuspension(u.id, u.is_suspended)}
                        className={`p-2.5 rounded-lg border transition-all ${
                          u.is_suspended 
                            ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                            : 'bg-red-50 text-red-600 border-red-100'
                        }`}
                        title={u.is_suspended ? 'Re-Activate' : 'Suspend User'}
                      >
                        <ShieldAlert size={16} />
                      </button>
                      <button className="p-2.5 bg-slate-50 text-slate-400 rounded-lg hover:text-slate-900 border border-slate-100 transition-all">
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        {users.length === 0 && !loading && (
          <div className="p-20 text-center j-data-label text-slate-400">
            No user records found in database.
          </div>
        )}
      </div>
    </div>
  )
}
