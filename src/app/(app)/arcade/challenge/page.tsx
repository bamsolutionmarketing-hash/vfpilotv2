'use client'

import React from 'react'
import CompetitionHub from '@/components/arcade/CompetitionHub'
import Link from 'next/link'
import { ArrowLeft, Trophy } from 'lucide-react'

export default function ChallengePage() {
  return (
    <div className="min-h-screen bg-[#fafafa]">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Navigation */}
        <div className="mb-8 flex items-center justify-between">
          <Link 
            href="/arcade" 
            className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft size={14} /> Back to Hub
          </Link>
        </div>

        <CompetitionHub />
      </div>
    </div>
  )
}
