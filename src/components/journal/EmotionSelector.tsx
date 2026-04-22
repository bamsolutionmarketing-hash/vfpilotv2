'use client'

type Emotion = '😤' | '😰' | '😐' | '😊' | '😎' | '🔥'
const EMOTIONS: Emotion[] = ['😤', '😰', '😐', '😊', '😎', '🔥']

interface EmotionSelectorProps {
  label: string
  value: Emotion | ''
  onChange: (e: Emotion) => void
}

export default function EmotionSelector({ label, value, onChange }: EmotionSelectorProps) {
  return (
    <div className="space-y-4">
      <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">{label}</label>
      <div className="flex gap-2">
        {EMOTIONS.map(e => (
          <button
            key={e}
            onClick={() => onChange(e)}
            className={`w-12 h-12 rounded-2xl text-2xl flex items-center justify-center transition-all ${
              value === e 
                ? 'bg-emerald-500/20 ring-2 ring-emerald-500 scale-110' 
                : 'bg-slate-50 hover:bg-slate-100 grayscale hover:grayscale-0'
            }`}
          >
            {e}
          </button>
        ))}
      </div>
    </div>
  )
}
