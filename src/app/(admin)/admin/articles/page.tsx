'use client'

import React, { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase/client'
import { 
  FileText, 
  Plus, 
  Search, 
  Settings, 
  Trash2, 
  Eye, 
  CheckCircle2, 
  XCircle,
  MoreVertical,
  BookOpen,
  Calendar,
  Layers,
  ChevronRight
} from 'lucide-react'
import Link from 'next/link'

interface Article {
  id: string
  title: string
  category: string
  is_published: boolean
  view_count: number
  created_at: string
}

export default function ContentManagement() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadArticles()
  }, [])

  const loadArticles = async () => {
    setLoading(true)
    const { data } = await supabase
      .from('learning_articles')
      .select('id, title, category, is_published, view_count, created_at')
      .order('created_at', { ascending: false })
    
    if (data) setArticles(data as Article[])
    setLoading(false)
  }

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="j-heading text-4xl mb-2">Content Management</h1>
          <p className="j-data-label">Articles, guides, and educational content</p>
        </div>
        <button className="j-btn-primary flex items-center gap-3">
          <Plus size={18} /> New Article
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-64 j-card animate-pulse bg-slate-50/50" />
          ))
        ) : (
          articles.map((article) => (
            <div key={article.id} className="j-card j-card-hover group flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="px-3 py-1 bg-blue-50 text-blue-600 rounded text-[9px] font-black uppercase tracking-widest border border-blue-100">
                    {article.category || 'GENERAL'}
                  </div>
                  <button className="text-slate-300 hover:text-slate-900 transition-colors">
                    <MoreVertical size={16} />
                  </button>
                </div>
                
                <h3 className="j-heading text-xl leading-tight group-hover:text-blue-600 transition-colors">{article.title}</h3>
                
                <div className="flex items-center gap-6 pt-2">
                  <div className="space-y-1">
                    <div className="j-data-label !text-[8px]">Views</div>
                    <div className="j-data-value !text-lg flex items-center gap-2">
                      <BookOpen size={14} className="text-blue-500" />
                      {article.view_count || 0}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="j-data-label !text-[8px]">Status</div>
                    <div className="flex items-center gap-2">
                      {article.is_published ? (
                        <span className="text-emerald-500 text-[9px] font-black uppercase tracking-widest flex items-center gap-1">
                          <CheckCircle2 size={12} /> Live
                        </span>
                      ) : (
                        <span className="text-slate-400 text-[9px] font-black uppercase tracking-widest flex items-center gap-1">
                          <XCircle size={12} /> Draft
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <Calendar size={12} />
                  {new Date(article.created_at).toLocaleDateString()}
                </div>
                <button className="text-blue-600 j-data-label flex items-center gap-1 hover:gap-2 transition-all">
                  Edit Article <ChevronRight size={14} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
