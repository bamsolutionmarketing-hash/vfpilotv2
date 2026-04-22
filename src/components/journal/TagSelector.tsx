'use client'

import { useState, useRef, useEffect } from 'react'
import { Plus, X, Tag as TagIcon, ChevronDown } from 'lucide-react'

interface TagSelectorProps {
  label: string
  placeholder: string
  options: string[]
  selected: string[]
  onChange: (tags: string[]) => void
  color?: string
}

export default function TagSelector({ 
  label, 
  placeholder, 
  options, 
  selected, 
  onChange,
  color = 'emerald'
}: TagSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const toggleTag = (tag: string) => {
    if (selected.includes(tag)) {
      onChange(selected.filter(t => t !== tag))
    } else {
      onChange([...selected, tag])
    }
  }

  const filteredOptions = options.filter(opt => 
    opt.toLowerCase().includes(query.toLowerCase()) && !selected.includes(opt)
  )

  const colorClasses = {
    emerald: {
      bg: 'bg-emerald-500/10',
      text: 'text-emerald-400',
      border: 'border-emerald-500/20',
      active: 'bg-emerald-500 text-white'
    },
    red: {
      bg: 'bg-red-500/10',
      text: 'text-red-400',
      border: 'border-red-500/20',
      active: 'bg-red-500 text-white'
    },
    purple: {
      bg: 'bg-purple-500/10',
      text: 'text-purple-400',
      border: 'border-purple-500/20',
      active: 'bg-purple-500 text-white'
    }
  }[color as 'emerald' | 'red' | 'purple'] || {
    bg: 'bg-slate-500/10',
    text: 'text-slate-400',
    border: 'border-slate-500/20',
    active: 'bg-slate-500 text-white'
  }

  return (
    <div className="space-y-2" ref={containerRef}>
      <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">{label}</label>
      
      <div className="relative">
        <div 
          onClick={() => setIsOpen(!isOpen)}
          className={`min-h-[50px] w-full p-2 rounded-2xl bg-white border border-slate-100 shadow-sm flex flex-wrap gap-2 cursor-pointer transition-all ${isOpen ? 'ring-2 ring-emerald-500/20 border-emerald-500/50' : 'hover:border-slate-300'}`}
        >
          {selected.length === 0 && (
            <div className="flex items-center gap-2 px-3 text-slate-400">
              <TagIcon size={14} />
              <span className="text-sm">{placeholder}</span>
            </div>
          )}
          
          {selected.map(tag => (
            <span 
              key={tag}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${colorClasses.bg} ${colorClasses.text} border ${colorClasses.border}`}
            >
              {tag}
              <X 
                size={12} 
                className="cursor-pointer hover:opacity-70" 
                onClick={(e) => {
                  e.stopPropagation()
                  toggleTag(tag)
                }}
              />
            </span>
          ))}
          
          <div className="ml-auto flex items-center pr-2">
            <ChevronDown size={16} className={`text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </div>
        </div>

        {isOpen && (
          <div className="absolute z-[100] w-full mt-2 bg-white rounded-2xl border border-slate-100 shadow-2xl p-2 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="p-2 border-b border-slate-50 mb-2">
              <input 
                autoFocus
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Tìm kiếm hoặc thêm mới..."
                className="w-full text-sm bg-slate-50 border-none rounded-lg focus:ring-0 px-3 py-2 text-slate-900"
                onClick={e => e.stopPropagation()}
              />
            </div>
            
            <div className="max-h-[200px] overflow-auto space-y-1">
              {filteredOptions.map(opt => (
                <div 
                  key={opt}
                  onClick={() => toggleTag(opt)}
                  className="px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer flex items-center justify-between group"
                >
                  {opt}
                  <Plus size={14} className="opacity-0 group-hover:opacity-100 text-slate-400" />
                </div>
              ))}
              
              {query && !options.includes(query) && (
                <div 
                  onClick={() => {
                    toggleTag(query)
                    setQuery('')
                  }}
                  className="px-3 py-2 rounded-xl text-sm font-bold text-emerald-600 hover:bg-emerald-50 cursor-pointer flex items-center gap-2"
                >
                  <Plus size={14} />
                  Thêm "{query}"
                </div>
              )}
              
              {filteredOptions.length === 0 && !query && (
                <div className="px-3 py-8 text-center text-xs text-slate-400 italic">
                  Đã chọn hết các lựa chọn có sẵn
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
