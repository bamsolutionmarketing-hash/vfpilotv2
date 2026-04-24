'use client'

import React, { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase/client'
import { compressImage } from '@/lib/utils/image'
import dynamic from 'next/dynamic'
import { 
  ArrowLeft, 
  Save, 
  Image as ImageIcon, 
  Tag, 
  Clock, 
  Layout, 
  AlertCircle
} from 'lucide-react'

// Dynamic import for React Quill to avoid SSR issues
const ReactQuill = dynamic(() => import('react-quill'), { 
  ssr: false,
  loading: () => <div className="h-96 w-full animate-pulse bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 font-medium">Loading Editor...</div>
})

// Need to import styles in the file where Quill is used, but since it's dynamic, 
// we ensure it's loaded globally or in this component.
import 'react-quill/dist/quill.snow.css'

interface Post {
  id?: string
  title: string
  slug: string
  content: string
  excerpt: string
  featured_image: string | null
  category: string
  reading_time: number
  status: 'draft' | 'published'
  tags: string[]
}

const DEFAULT_POST: Post = {
  title: '',
  slug: '',
  content: '',
  excerpt: '',
  featured_image: null,
  category: 'General',
  reading_time: 5,
  status: 'draft',
  tags: []
}

interface ArticleEditorProps {
  postId?: string // If provided, edit mode. If not, create mode.
}

export default function ArticleEditor({ postId }: ArticleEditorProps) {
  const router = useRouter()
  const [post, setPost] = useState<Post>(DEFAULT_POST)
  const [loading, setLoading] = useState(postId ? true : false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const [coverFile, setCoverFile] = useState<File | null>(null)
  const [coverPreview, setCoverPreview] = useState<string | null>(null)
  
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Quill modules configuration
  const modules = {
    toolbar: [
      [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
      ['bold', 'italic', 'underline', 'strike', 'blockquote'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }, { 'indent': '-1'}, { 'indent': '+1' }],
      ['link', 'image', 'video'],
      ['clean']
    ],
  }

  useEffect(() => {
    if (postId) {
      loadPost(postId)
    }
  }, [postId])

  const loadPost = async (id: string) => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .eq('id', id)
        .single()
      
      if (error) throw error
      if (data) {
        setPost(data as Post)
        setCoverPreview(data.featured_image)
      }
    } catch (err: any) {
      console.error('Error loading post:', err)
      setError(err.message || 'Failed to load article')
    } finally {
      setLoading(false)
    }
  }

  // Auto-generate slug from title if slug is empty
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value
    setPost(prev => {
      const newPost = { ...prev, title }
      // Only auto-generate slug for new posts
      if (!postId) {
        newPost.slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
      }
      return newPost
    })
  }

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      // Compress immediately for preview and ready to upload
      const compressed = await compressImage(file, { maxDimension: 1200, quality: 0.85 })
      setCoverFile(compressed)
      setCoverPreview(URL.createObjectURL(compressed))
    } catch (err: any) {
      console.error('Compression error:', err)
      alert('Failed to process image: ' + err.message)
    }
  }

  const handleSave = async (publish: boolean = false) => {
    if (!post.title) {
      setError('Title is required')
      return
    }

    setSaving(true)
    setError(null)
    try {
      let featured_image_url = post.featured_image

      // Upload new cover image if selected
      if (coverFile) {
        const fileExt = coverFile.name.split('.').pop()
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`
        const filePath = `article-covers/${fileName}`

        const { error: uploadError } = await supabase.storage
          .from('assets')
          .upload(filePath, coverFile)

        if (uploadError) throw uploadError

        const { data: { publicUrl } } = supabase.storage
          .from('assets')
          .getPublicUrl(filePath)

        featured_image_url = publicUrl
      }

      const payload = {
        title: post.title,
        slug: post.slug,
        content: post.content,
        excerpt: post.excerpt,
        featured_image: featured_image_url,
        category: post.category,
        reading_time: post.reading_time,
        status: publish ? 'published' : 'draft',
        tags: post.tags,
        updated_at: new Date().toISOString(),
        ...(publish && !post.id ? { published_at: new Date().toISOString() } : {})
      }

      if (postId) {
        const { error } = await supabase
          .from('posts')
          .update(payload)
          .eq('id', postId)
        if (error) throw error
      } else {
        const { error } = await supabase
          .from('posts')
          .insert([payload])
        if (error) throw error
      }

      router.push('/admin/articles')
      router.refresh()
    } catch (err: any) {
      console.error('Error saving post:', err)
      setError(err.message || 'Failed to save article')
      setSaving(false)
    }
  }

  if (loading) {
    return <div className="p-10 flex justify-center text-slate-400">Loading editor...</div>
  }

  return (
    <div className="max-w-5xl mx-auto pb-24">
      {/* Header Bar */}
      <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-100">
        <button 
          onClick={() => router.push('/admin/articles')}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft size={18} />
          <span className="text-sm font-bold tracking-widest uppercase">Back</span>
        </button>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => handleSave(false)}
            disabled={saving}
            className="px-6 py-2.5 rounded-lg border border-slate-200 text-slate-600 font-bold text-xs uppercase tracking-widest hover:bg-slate-50 transition-colors disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save Draft'}
          </button>
          <button 
            onClick={() => handleSave(true)}
            disabled={saving}
            className="j-btn-primary flex items-center gap-2"
          >
            <Save size={16} />
            {saving ? 'Publishing...' : 'Publish'}
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-8 p-4 bg-red-50 text-red-600 rounded-xl flex items-center gap-3 border border-red-100">
          <AlertCircle size={20} />
          <p className="font-medium text-sm">{error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main Editor */}
        <div className="lg:col-span-2 space-y-8">
          {/* Title */}
          <div className="space-y-2">
            <input
              type="text"
              placeholder="Article Title..."
              value={post.title}
              onChange={handleTitleChange}
              className="w-full text-4xl font-black text-slate-900 placeholder:text-slate-300 border-none focus:ring-0 px-0 bg-transparent"
            />
            <div className="flex items-center gap-2 text-sm text-slate-400 font-mono bg-slate-50 px-3 py-1.5 rounded-md inline-flex">
              <span className="text-slate-300">/academy/</span>
              <input 
                type="text" 
                value={post.slug}
                onChange={(e) => setPost({...post, slug: e.target.value})}
                className="bg-transparent border-none focus:ring-0 p-0 m-0 min-w-[200px]"
                placeholder="url-slug"
              />
            </div>
          </div>

          {/* Excerpt */}
          <div className="space-y-2">
            <label className="j-data-label">Excerpt / Summary</label>
            <textarea
              value={post.excerpt}
              onChange={(e) => setPost({...post, excerpt: e.target.value})}
              placeholder="A brief summary of the article..."
              className="w-full j-input resize-none h-24"
            />
          </div>

          {/* Rich Text Editor */}
          <div className="space-y-2 rounded-xl border border-slate-200 overflow-hidden bg-white shadow-sm">
            <div className="bg-slate-50 px-4 py-2 border-b border-slate-200 j-data-label flex items-center gap-2">
              <Layout size={14} /> Article Content
            </div>
            {/* The Quill editor wrapper needs specific styling to look good */}
            <div className="prose-editor-container">
              <ReactQuill 
                theme="snow"
                value={post.content}
                onChange={(content) => setPost({...post, content})}
                modules={modules}
                className="h-[600px] border-none"
              />
            </div>
          </div>
          
          <style dangerouslySetInnerHTML={{__html: `
            .prose-editor-container .ql-toolbar {
              border: none !important;
              border-bottom: 1px solid #e2e8f0 !important;
              background: #f8fafc;
            }
            .prose-editor-container .ql-container {
              border: none !important;
              font-family: 'Inter', sans-serif;
              font-size: 16px;
            }
            .prose-editor-container .ql-editor {
              padding: 2rem;
            }
          `}} />
        </div>

        {/* Sidebar Settings */}
        <div className="space-y-8">
          {/* Featured Image */}
          <div className="j-card space-y-4">
            <div className="j-data-label flex items-center gap-2">
              <ImageIcon size={14} /> Featured Image
            </div>
            
            <div 
              className={`relative aspect-video rounded-xl border-2 border-dashed ${coverPreview ? 'border-transparent' : 'border-slate-200 hover:border-blue-400 bg-slate-50'} overflow-hidden group cursor-pointer transition-colors`}
              onClick={() => fileInputRef.current?.click()}
            >
              {coverPreview ? (
                <>
                  <img src={coverPreview} alt="Cover" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white font-bold text-sm tracking-widest uppercase">Change Image</span>
                  </div>
                </>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400">
                  <ImageIcon size={32} className="mb-2 opacity-50" />
                  <span className="text-xs font-bold uppercase tracking-widest">Upload Cover</span>
                  <span className="text-[10px] mt-1 opacity-70">JPEG/PNG/WEBP (Max 1200px)</span>
                </div>
              )}
            </div>
            <input 
              type="file" 
              accept="image/*"
              className="hidden" 
              ref={fileInputRef}
              onChange={handleCoverUpload}
            />
          </div>

          {/* Metadata */}
          <div className="j-card space-y-6">
            <div className="space-y-2">
              <label className="j-data-label flex items-center gap-2"><Layout size={14} /> Category</label>
              <select 
                className="w-full j-input"
                value={post.category}
                onChange={(e) => setPost({...post, category: e.target.value})}
              >
                <option value="General">General</option>
                <option value="Trading">Trading Strategies</option>
                <option value="Psychology">Psychology</option>
                <option value="Tutorials">Platform Tutorials</option>
                <option value="News">Market News</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="j-data-label flex items-center gap-2"><Clock size={14} /> Reading Time (mins)</label>
              <input 
                type="number" 
                min="1"
                className="w-full j-input"
                value={post.reading_time}
                onChange={(e) => setPost({...post, reading_time: parseInt(e.target.value) || 5})}
              />
            </div>

            <div className="space-y-2">
              <label className="j-data-label flex items-center gap-2"><Tag size={14} /> Tags (comma separated)</label>
              <input 
                type="text" 
                className="w-full j-input"
                placeholder="forex, strategy, tips"
                value={post.tags.join(', ')}
                onChange={(e) => setPost({
                  ...post, 
                  tags: e.target.value.split(',').map(t => t.trim()).filter(Boolean)
                })}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
