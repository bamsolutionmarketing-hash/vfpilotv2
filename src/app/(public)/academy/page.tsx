import React from 'react'
import { supabase } from '@/lib/supabase/client'
import Link from 'next/link'
import { BookOpen, Calendar, Clock, ChevronRight } from 'lucide-react'

// Revalidate this page every hour or when triggered
export const revalidate = 3600

export default async function AcademyPage() {
  const { data: posts, error } = await supabase
    .from('posts')
    .select('title, slug, excerpt, featured_image, category, reading_time, created_at')
    .eq('status', 'published')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching posts:', error)
  }

  return (
    <main className="min-h-screen bg-slate-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border border-blue-100">
            <BookOpen size={12} />
            VF Academy
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">
            Master the Markets
          </h1>
          <p className="text-slate-500 text-lg">
            Trading strategies, platform tutorials, and market psychology insights directly from our experts.
          </p>
        </div>

        {/* Featured Post (First one) */}
        {posts && posts.length > 0 && (
          <Link href={`/academy/${posts[0].slug}`} className="block mb-16 group">
            <div className="relative rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:shadow-blue-500/10 transition-all grid grid-cols-1 md:grid-cols-2 group-hover:border-blue-200">
              <div className="relative aspect-video md:aspect-auto">
                <img 
                  src={posts[0].featured_image || 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80'} 
                  alt={posts[0].title} 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-10 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-6 text-[10px] font-black uppercase tracking-widest">
                  <span className="text-blue-600">{posts[0].category || 'Featured'}</span>
                  <span className="text-slate-300">•</span>
                  <span className="text-slate-500 flex items-center gap-1"><Clock size={12} /> {posts[0].reading_time} MIN READ</span>
                </div>
                <h2 className="text-3xl font-black text-slate-900 mb-4 leading-tight group-hover:text-blue-600 transition-colors">
                  {posts[0].title}
                </h2>
                <p className="text-slate-500 mb-8 line-clamp-3">
                  {posts[0].excerpt}
                </p>
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-slate-100">
                  <div className="text-slate-400 text-xs font-medium flex items-center gap-2">
                    <Calendar size={14} />
                    {new Date(posts[0].created_at).toLocaleDateString()}
                  </div>
                  <span className="text-blue-600 text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                    Read Article <ChevronRight size={16} />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        )}

        {/* Grid of remaining posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts && posts.slice(1).map((post) => (
            <Link key={post.slug} href={`/academy/${post.slug}`} className="group h-full flex">
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-blue-500/10 transition-all flex flex-col w-full group-hover:border-blue-200">
                <div className="relative aspect-video overflow-hidden">
                  <img 
                    src={post.featured_image || 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80'} 
                    alt={post.title} 
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 px-2 py-1 bg-white/90 backdrop-blur-md text-blue-600 rounded text-[9px] font-black uppercase tracking-widest shadow-sm">
                    {post.category || 'Article'}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-slate-900 mb-3 leading-tight group-hover:text-blue-600 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-slate-500 text-sm mb-6 line-clamp-3 flex-1">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                    <div className="text-slate-400 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5">
                      <Clock size={12} />
                      {post.reading_time} MIN READ
                    </div>
                    <div className="text-slate-400 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5">
                      <Calendar size={12} />
                      {new Date(post.created_at).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        {(!posts || posts.length === 0) && (
          <div className="text-center py-20">
            <BookOpen size={48} className="mx-auto text-slate-200 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">No articles found</h3>
            <p className="text-slate-500">Check back later for new content.</p>
          </div>
        )}

      </div>
    </main>
  )
}
