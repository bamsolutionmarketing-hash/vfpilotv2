import React from 'react'
import { supabase } from '@/lib/supabase/client'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Clock, Calendar, Tag, Share2 } from 'lucide-react'

// Dynamic params based routing, revalidate every hour
export const revalidate = 3600

export async function generateStaticParams() {
  const { data: posts } = await supabase
    .from('posts')
    .select('slug')
    .eq('status', 'published')

  return (posts || []).map((post) => ({
    slug: post.slug,
  }))
}

export default async function ArticleDetailPage({ params }: { params: { slug: string } }) {
  const { data: post, error } = await supabase
    .from('posts')
    .select('*')
    .eq('slug', params.slug)
    .single()

  if (error || !post || post.status !== 'published') {
    notFound()
  }

  return (
    <main className="min-h-screen bg-white">
      {/* Article Hero */}
      <div className="bg-slate-50 border-b border-slate-200 pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/academy" className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors text-sm font-bold tracking-widest uppercase mb-8">
            <ArrowLeft size={16} /> Back to Academy
          </Link>
          
          <div className="mb-6 flex flex-wrap items-center gap-4 text-[10px] font-black uppercase tracking-widest">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full border border-blue-200">
              {post.category || 'Article'}
            </span>
            <span className="text-slate-400 flex items-center gap-1.5">
              <Calendar size={12} /> {new Date(post.published_at || post.created_at).toLocaleDateString()}
            </span>
            <span className="text-slate-400 flex items-center gap-1.5">
              <Clock size={12} /> {post.reading_time} MIN READ
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight mb-6">
            {post.title}
          </h1>

          <p className="text-xl text-slate-500 leading-relaxed mb-8 border-l-4 border-blue-500 pl-6">
            {post.excerpt}
          </p>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden flex items-center justify-center font-bold text-slate-400">
              VF
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">VFPilot Experts</div>
              <div className="text-xs text-slate-500">Editorial Team</div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Image */}
      {post.featured_image && (
        <div className="max-w-6xl mx-auto px-6 -mt-10 mb-16 relative z-10">
          <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-white">
            <img 
              src={post.featured_image} 
              alt={post.title} 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      {/* Article Content - Typography prose */}
      <div className={`max-w-3xl mx-auto px-6 ${!post.featured_image ? 'pt-16' : ''} pb-24`}>
        <article 
          className="prose prose-lg prose-slate max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-blue-600 prose-img:rounded-xl prose-img:shadow-lg"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Footer / Tags */}
        <div className="mt-16 pt-8 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-2">
            <Tag size={16} className="text-slate-400 mr-2" />
            {post.tags && post.tags.map((tag: string) => (
              <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-md text-xs font-medium">
                #{tag}
              </span>
            ))}
          </div>
          
          <button className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-blue-600 transition-colors shadow-lg">
            <Share2 size={16} /> Share Article
          </button>
        </div>
      </div>
    </main>
  )
}
