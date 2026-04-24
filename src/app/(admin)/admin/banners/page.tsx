'use client'

import React, { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase/client'
import { 
  ImageIcon, 
  Plus, 
  Search, 
  Settings, 
  Trash2, 
  ExternalLink,
  Eye,
  MousePointer2,
  CheckCircle2,
  XCircle,
  MoreVertical,
  Activity,
  Layout,
  X
} from 'lucide-react'

interface BannerPlacement {
  id: string
  title: string
  image_url: string
  click_url: string
  is_active: boolean
  position: string
  format: 'image' | 'text'
  bg_color: string | null
  text_color: string | null
  weight: number
  impressions: number
  clicks: number
}

const ZONES = [
  { id: 'public_top', label: 'Public Top Header', size: '970x150' },
  { id: 'public_bottom', label: 'Public Footer', size: '970x250' },
  { id: 'home_top', label: 'Home Top Board', size: '728x120' },
  { id: 'home_sidebar', label: 'Home Sidebar Card', size: '300x250' },
  { id: 'arcade_header', label: 'Arcade Header', size: '800x180' },
  { id: 'journal_sidebar', label: 'Journal Sidebar Skyscraper', size: '160x600' },
  { id: 'journal_bottom', label: 'Journal Bottom', size: '728x120' },
]

export default function BannerManagement() {
  const [banners, setBanners] = useState<BannerPlacement[]>([])
  const [loading, setLoading] = useState(true)
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  
  // Form State
  const [formData, setFormData] = useState<Partial<BannerPlacement>>({
    title: '',
    position: 'public_top',
    format: 'image',
    image_url: '',
    click_url: '',
    bg_color: '#0f172a',
    text_color: '#ffffff',
    weight: 1,
    is_active: true
  })
  const [uploading, setUploading] = useState(false)

  // Compress and convert image to WebP under target KB (increased to 60kb for better sharpness)
  const compressImageToWebp = (file: File, maxSizeKb: number = 60): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        const img = new Image()
        img.onload = () => {
          // Reject images that are too small
          if (img.width < 400 && img.height < 200) {
            return reject('Image is too small. Please use a higher resolution asset (min 400px width).')
          }

          const canvas = document.createElement('canvas')
          const ctx = canvas.getContext('2d')
          if (!ctx) return reject('No canvas context')

          // Cap width at 1440px for high-density displays (Retina)
          let width = img.width
          let height = img.height
          const MAX_WIDTH = 1440 
          if (width > MAX_WIDTH) {
            height = Math.round((height * MAX_WIDTH) / width)
            width = MAX_WIDTH
          }

          canvas.width = width
          canvas.height = height
          ctx.drawImage(img, 0, 0, width, height)

          let quality = 0.85 // Start with high quality
          let dataUrl = canvas.toDataURL('image/webp', quality)
          
          const getKb = (dataUrl: string) => Math.round((dataUrl.length * (3/4)) / 1024)

          // Gradually reduce quality to hit target size, but don't go below 0.3 to avoid total blurring
          while (getKb(dataUrl) > maxSizeKb && quality > 0.3) {
            quality -= 0.05
            dataUrl = canvas.toDataURL('image/webp', quality)
          }

          resolve(dataUrl)
        }
        img.onerror = reject
        img.src = e.target?.result as string
      }
      reader.onerror = reject
      reader.readAsDataURL(file)
    })
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      setUploading(true)
      const compressedDataUrl = await compressImageToWebp(file, 60)
      
      const res = await fetch(compressedDataUrl)
      const blob = await res.blob()
      
      const fileName = `banner-${Date.now()}.webp`
      
      const { data, error } = await supabase.storage
        .from('banners')
        .upload(fileName, blob, {
          contentType: 'image/webp',
          cacheControl: '3600',
          upsert: true
        })
        
      if (error) throw error
      
      const { data: { publicUrl } } = supabase.storage
        .from('banners')
        .getPublicUrl(fileName)
        
      setFormData({ ...formData, image_url: publicUrl })
    } catch (err) {
      console.error('Error uploading image', err)
      alert('Failed to upload and compress image')
    } finally {
      setUploading(false)
    }
  }

  useEffect(() => {
    loadBanners()
  }, [])

  const loadBanners = async () => {
    setLoading(true)
    const { data } = await supabase
      .from('banner_placements')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (data) setBanners(data as BannerPlacement[])
    setLoading(false)
  }

  const toggleBanner = async (id: string, currentStatus: boolean) => {
    await supabase
      .from('banner_placements')
      .update({ is_active: !currentStatus })
      .eq('id', id)
    loadBanners()
  }

  const deleteBanner = async (id: string) => {
    if (!confirm('Are you sure you want to delete this placement?')) return
    await supabase.from('banner_placements').delete().eq('id', id)
    loadBanners()
  }

  const openCreateModal = () => {
    setEditingId(null)
    setFormData({
      title: '',
      position: 'public_top',
      format: 'image',
      image_url: '',
      click_url: '',
      bg_color: '#0f172a',
      text_color: '#ffffff',
      weight: 1,
      is_active: true
    })
    setIsModalOpen(true)
  }

  const openEditModal = (banner: BannerPlacement) => {
    setEditingId(banner.id)
    setFormData({ ...banner })
    setIsModalOpen(true)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (editingId) {
      await supabase
        .from('banner_placements')
        .update(formData)
        .eq('id', editingId)
    } else {
      await supabase
        .from('banner_placements')
        .insert([formData])
    }
    
    setIsModalOpen(false)
    loadBanners()
  }

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="j-heading text-4xl mb-2">Banner Placements</h1>
          <p className="j-data-label">Setup and manage strategic ad zones for Broker Partners</p>
        </div>
        <button onClick={openCreateModal} className="j-btn-primary flex items-center gap-3">
          <Plus size={18} /> Setup Banner
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-80 j-card animate-pulse bg-slate-50/50" />
          ))
        ) : (
          banners.map((banner) => (
            <div key={banner.id} className="j-card j-card-hover !p-0 flex flex-col overflow-hidden">
              <div 
                className="h-44 relative group/img overflow-hidden flex items-center justify-center"
                style={{ backgroundColor: banner.bg_color || '#f8fafc' }}
              >
                {banner.format === 'image' && banner.image_url ? (
                  <img 
                    src={banner.image_url} 
                    alt={banner.title} 
                    className="w-full h-full object-cover opacity-90 group-hover/img:scale-110 transition-transform duration-700" 
                  />
                ) : (
                  <h3 className="text-xl font-black italic uppercase text-center px-4" style={{ color: banner.text_color || '#333' }}>
                    {banner.title}
                  </h3>
                )}
                <div className="absolute top-4 right-4 flex gap-2 translate-y-[-10px] opacity-0 group-hover/img:translate-y-0 group-hover/img:opacity-100 transition-all">
                  <button 
                    onClick={() => openEditModal(banner)}
                    className="p-2.5 bg-white/90 backdrop-blur rounded-lg shadow-lg text-slate-500 hover:text-blue-600"
                  >
                    <Settings size={14} />
                  </button>
                </div>
                <div className="absolute bottom-4 left-4 flex gap-2">
                  <span className={`px-3 py-1 rounded text-[9px] font-black uppercase tracking-widest border backdrop-blur-md ${
                    banner.is_active ? 'bg-emerald-500/90 text-white border-emerald-400' : 'bg-slate-900/90 text-slate-400 border-slate-700'
                  }`}>
                    {banner.is_active ? 'Online' : 'Standby'}
                  </span>
                  <span className="px-3 py-1 rounded text-[9px] font-black uppercase tracking-widest border border-white/20 bg-black/40 text-white backdrop-blur-md">
                    W: {banner.weight}
                  </span>
                </div>
              </div>

              <div className="p-8 flex-1 flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="j-heading text-lg leading-tight truncate pr-4">{banner.title}</h3>
                    <button onClick={() => toggleBanner(banner.id, banner.is_active)} className="mt-1">
                      {banner.is_active ? (
                        <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                      ) : (
                        <div className="w-3 h-3 rounded-full bg-slate-200" />
                      )}
                    </button>
                  </div>
                  <div className="flex items-center gap-2 j-data-label text-slate-400">
                    <Layout size={10} />
                    {ZONES.find(z => z.id === banner.position)?.label || banner.position}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="space-y-0.5">
                    <div className="j-data-label !text-[8px]">Impressions</div>
                    <div className="j-data-value !text-lg flex items-center gap-2">
                      <Eye size={14} className="text-blue-500" /> 
                      {banner.impressions?.toLocaleString() || 0}
                    </div>
                  </div>
                  <div className="space-y-0.5">
                    <div className="j-data-label !text-[8px]">Clicks</div>
                    <div className="j-data-value !text-lg flex items-center gap-2">
                      <MousePointer2 size={14} className="text-purple-500" /> 
                      {banner.clicks?.toLocaleString() || 0}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <a href={banner.click_url} target="_blank" className="j-btn-outline !px-4 !py-3 flex-1 flex items-center justify-center gap-2">
                    <ExternalLink size={12} /> Target Link
                  </a>
                  <button onClick={() => deleteBanner(banner.id)} className="p-3 text-red-500 hover:bg-red-50 rounded-lg transition-all border border-transparent hover:border-red-100">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
        {!loading && banners.length === 0 && (
          <div className="col-span-full j-card p-20 text-center j-data-label text-slate-400">
            No active placements detected. Click "Setup Banner" to deploy one.
          </div>
        )}
      </div>

      {/* Setup Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-[2rem] w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-white/80 backdrop-blur-md p-6 border-b border-slate-100 flex items-center justify-between z-10">
              <h2 className="j-heading text-2xl">{editingId ? 'Edit Placement' : 'Setup Banner'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-900 rounded-full hover:bg-slate-100 transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSave} className="p-8 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2 md:col-span-2">
                  <label className="j-data-label">Internal Title</label>
                  <input 
                    type="text" 
                    required
                    value={formData.title}
                    onChange={e => setFormData({...formData, title: e.target.value})}
                    className="w-full j-input"
                    placeholder="e.g., Exness Q3 Campaign"
                  />
                </div>

                <div className="space-y-2">
                  <label className="j-data-label">Ad Zone Position</label>
                  <select 
                    value={formData.position}
                    onChange={e => setFormData({...formData, position: e.target.value})}
                    className="w-full j-input mb-1"
                  >
                    {ZONES.map(z => <option key={z.id} value={z.id}>{z.label}</option>)}
                  </select>
                  <p className="text-[10px] text-blue-600 font-bold uppercase tracking-widest mt-1">
                    Recommended Size: {ZONES.find(z => z.id === formData.position)?.size}
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="j-data-label">Format</label>
                  <select 
                    value={formData.format}
                    onChange={e => setFormData({...formData, format: e.target.value as 'image' | 'text'})}
                    className="w-full j-input"
                  >
                    <option value="image">Image Banner</option>
                    <option value="text">Native Text Ad</option>
                  </select>
                </div>

                {formData.format === 'image' && (
                  <div className="space-y-4 md:col-span-2">
                    <div className="space-y-2">
                      <label className="j-data-label">Image Upload (Auto-optimized WebP &lt;60kb)</label>
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={handleFileUpload}
                        disabled={uploading}
                        className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition-all cursor-pointer"
                      />
                      {uploading && <p className="text-xs text-blue-600 animate-pulse">Optimizing and uploading...</p>}
                    </div>
                    
                    <div className="space-y-2">
                      <label className="j-data-label">Or Image URL</label>
                      <input 
                        type="url" 
                        value={formData.image_url || ''}
                        onChange={e => setFormData({...formData, image_url: e.target.value})}
                        className="w-full j-input"
                        placeholder="https://..."
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-2 md:col-span-2">
                  <label className="j-data-label">Target Click URL</label>
                  <input 
                    type="url" 
                    required
                    value={formData.click_url || ''}
                    onChange={e => setFormData({...formData, click_url: e.target.value})}
                    className="w-full j-input"
                    placeholder="https://..."
                  />
                </div>

                {formData.format === 'text' && (
                  <>
                    <div className="space-y-2">
                      <label className="j-data-label">Background Color</label>
                      <input 
                        type="color" 
                        value={formData.bg_color || '#0f172a'}
                        onChange={e => setFormData({...formData, bg_color: e.target.value})}
                        className="w-full h-12 p-1 rounded-xl border border-slate-200"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="j-data-label">Text Color</label>
                      <input 
                        type="color" 
                        value={formData.text_color || '#ffffff'}
                        onChange={e => setFormData({...formData, text_color: e.target.value})}
                        className="w-full h-12 p-1 rounded-xl border border-slate-200"
                      />
                    </div>
                  </>
                )}

                <div className="space-y-2">
                  <label className="j-data-label">Rotation Weight (1-10)</label>
                  <input 
                    type="number" 
                    min="1" max="10"
                    value={formData.weight || 1}
                    onChange={e => setFormData({...formData, weight: parseInt(e.target.value)})}
                    className="w-full j-input"
                  />
                </div>
                
                <div className="space-y-2 flex items-center pt-8 gap-4">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      checked={formData.is_active}
                      onChange={e => setFormData({...formData, is_active: e.target.checked})}
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                  </label>
                  <span className="text-sm font-bold text-slate-700">Status: Active</span>
                </div>

              </div>
              
              <div className="pt-6 border-t border-slate-100 flex justify-end gap-4">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-3 rounded-xl text-slate-500 hover:bg-slate-100 font-bold transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30"
                >
                  Save Placement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
