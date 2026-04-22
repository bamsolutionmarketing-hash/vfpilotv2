'use client'

import { Star } from 'lucide-react'

interface ConfidenceSelectorProps {
  value: number
  onChange: (val: number) => void
}

export default function ConfidenceSelector({ value, onChange }: ConfidenceSelectorProps) {
  const labels = [
    'Rất thấp',
    'Thấp',
    'Trung bình',
    'Cao',
    'Rất cao'
  ]

  const colors = [
    'text-red-400 bg-red-400/10 border-red-400/20',
    'text-orange-400 bg-orange-400/10 border-orange-400/20',
    'text-amber-400 bg-amber-400/10 border-amber-400/20',
    'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
    'text-blue-400 bg-blue-400/10 border-blue-400/20',
  ]

  return (
    <div className="space-y-4 w-full">
      <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Độ tự tin (Confidence)</label>
      
      <div className="flex flex-wrap gap-2">
        {[1, 2, 3, 4, 5].map((num) => (
          <button
            key={num}
            onClick={() => onChange(num)}
            className={`flex-1 group relative flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all ${
              value === num 
                ? 'bg-white border-slate-900 shadow-lg -translate-y-1' 
                : 'bg-white border-slate-100 hover:border-slate-300'
            }`}
          >
            <div className={`text-xl font-black ${value === num ? 'text-slate-900' : 'text-slate-300'}`}>
              {num}
            </div>
            <div className={`text-[10px] font-black uppercase tracking-tighter ${value === num ? 'text-slate-900' : 'text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity'}`}>
              {labels[num-1]}
            </div>
            
            {value === num && (
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center text-white border-2 border-white">
                <Star size={8} fill="currentColor" />
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
