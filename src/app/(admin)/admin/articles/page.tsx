'use client'

import React, { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase/client'
import { 
  Plus, 
  Trash2, 
  CheckCircle2, 
  XCircle,
  MoreVertical,
  BookOpen,
  Calendar,
  ChevronRight,
  Eye,
  Edit
} from 'lucide-react'
import Link from 'next/link'

interface Post {
  id: string
  title: string
  slug: string
  category: string | null
  status: 'draft' | 'published'
  reading_time: number
  created_at: string
}

export default function ContentManagement() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadPosts()
  }, [])

  const loadPosts = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('posts')
        .select('id, title, slug, category, status, reading_time, created_at')
        .order('created_at', { ascending: false })
      
      if (error) throw error
      if (data) setPosts(data as Post[])
    } catch (err) {
      console.error('Error loading posts:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) return

    try {
      const { error } = await supabase
        .from('posts')
        .delete()
        .eq('id', id)
      
      if (error) throw error
      loadPosts()
    } catch (err) {
      console.error('Error deleting post:', err)
      alert('Failed to delete post.')
    }
  }

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="j-heading text-4xl mb-2">Content Management</h1>
          <p className="j-data-label">Articles, guides, and educational content (Blog)</p>
        </div>
        <Link href="/admin/articles/create" className="j-btn-primary flex items-center gap-3">
          <Plus size={18} /> New Article
        </Link>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-64 j-card animate-pulse bg-slate-50/50" />
          ))
        ) : posts.length === 0 ? (
          <div className="col-span-full py-12 text-center border-2 border-dashed border-slate-200 rounded-2xl">
            <p className="text-slate-500 mb-4">No articles found.</p>
            <Link href="/admin/articles/create" className="text-blue-600 font-medium hover:underline">
              Create your first article
            </Link>
          </div>
        ) : (
          posts.map((post) => (
            <div key={post.id} className="j-card j-card-hover group flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="px-3 py-1 bg-blue-50 text-blue-600 rounded text-[9px] font-black uppercase tracking-widest border border-blue-100">
                    {post.category || 'UNCATEGORIZED'}
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => handleDelete(post.id, post.title)}
                      className="text-slate-300 hover:text-red-500 transition-colors p-1"
                      title="Delete Article"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                
                <h3 className="j-heading text-xl leading-tight group-hover:text-blue-600 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                
                <div className="flex items-center gap-6 pt-2">
                  <div className="space-y-1">
                    <div className="j-data-label !text-[8px]">Reading Time</div>
                    <div className="j-data-value !text-lg flex items-center gap-2">
                      <BookOpen size={14} className="text-blue-500" />
                      {post.reading_time || 5} min
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="j-data-label !text-[8px]">Status</div>
                    <div className="flex items-center gap-2">
                      {post.status === 'published' ? (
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
                  {new Date(post.created_at).toLocaleDateString()}
                </div>
                <div className="flex items-center gap-3">
                  {post.status === 'published' && (
                    <Link 
                      href={`/academy/${post.slug}`} 
                      target="_blank"
                      className="text-slate-400 hover:text-blue-600 transition-colors"
                      title="View public page"
                    >
                      <Eye size={16} />
                    </Link>
                  )}
                  <Link 
                    href={`/admin/articles/${post.id}`}
                    className="text-blue-600 j-data-label flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    Edit <ChevronRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
