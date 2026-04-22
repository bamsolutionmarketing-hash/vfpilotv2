'use client'

import { CheckCircle2, Circle } from 'lucide-react'

interface JournalChecklistProps {
  rules: { id: string; text: string; completed: boolean }[]
  onToggle: (id: string) => void
}

export default function JournalChecklist({ rules, onToggle }: JournalChecklistProps) {
  const completedCount = rules.filter(r => r.completed).length
  const percent = Math.round((completedCount / rules.length) * 100)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Tuân thủ quy tắc (Checklist)</label>
        <span className={`text-[10px] font-black uppercase tracking-widest ${percent === 100 ? 'text-emerald-500' : 'text-slate-400'}`}>
          {completedCount}/{rules.length} ({percent}%)
        </span>
      </div>

      <div className="grid gap-2">
        {rules.map(rule => (
          <div 
            key={rule.id}
            onClick={() => onToggle(rule.id)}
            className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
              rule.completed 
                ? 'bg-emerald-50 border-emerald-100 text-emerald-900' 
                : 'bg-white border-slate-100 text-slate-600 hover:border-slate-300'
            }`}
          >
            {rule.completed ? (
              <CheckCircle2 size={18} className="text-emerald-500 shrink-0" />
            ) : (
              <Circle size={18} className="text-slate-200 shrink-0" />
            )}
            <span className={`text-sm font-bold ${rule.completed ? 'opacity-100' : 'opacity-70'}`}>
              {rule.text}
            </span>
          </div>
        ))}
      </div>
      
      {/* Progress bar */}
      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
        <div 
          className="h-full bg-emerald-500 transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}
