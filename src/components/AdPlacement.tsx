'use client'

import React, { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase/client'
import { Target, ExternalLink } from 'lucide-react'

interface BannerAd {
  id: string
  title: string
  image_url: string
  click_url: string
  format: string
  bg_color: string | null
  text_color: string | null
}

interface AdPlacementProps {
  position: string
  className?: string
}

// Pre-define dimensions for placeholder rendering
const POSITION_CONFIG: Record<string, { label: string; size: string; classes: string }> = {
  public_top: { label: 'Public Top Header', size: '970x150', classes: 'w-full h-[120px] md:h-[180px]' },
  public_bottom: { label: 'Public Footer', size: '970x250', classes: 'w-full h-[250px]' },
  home_top: { label: 'Home Top Board', size: '728x120', classes: 'w-full h-[120px] md:h-[150px]' },
  home_sidebar: { label: 'Home Sidebar Card', size: '300x250', classes: 'w-full aspect-[1.2]' },
  arcade_header: { label: 'Arcade Header', size: '800x180', classes: 'w-full h-[150px] md:h-[180px]' },
  journal_sidebar: { label: 'Journal Sidebar Skyscraper', size: '160x600', classes: 'w-full aspect-[0.5] md:w-[250px]' },
  journal_bottom: { label: 'Journal Bottom', size: '728x120', classes: 'w-full h-[120px] md:h-[150px]' },
}

export default function AdPlacement({ position, className = '' }: AdPlacementProps) {
  const [ad, setAd] = useState<BannerAd | null>(null)
  const [loading, setLoading] = useState(true)

  const config = POSITION_CONFIG[position] || { label: position, size: 'Auto', classes: 'w-full min-h-[100px]' }

  useEffect(() => {
    let mounted = true

    async function fetchAd() {
      try {
        const { data, error } = await supabase
          .from('banner_placements')
          .select('id, title, image_url, click_url, format, bg_color, text_color')
          .eq('position', position)
          .eq('is_active', true)
          // Simple rotation: get random by order
          .limit(5)

        if (error) throw error

        if (data && data.length > 0 && mounted) {
          // Select a random active ad for this position (Weighted random could be implemented here)
          const randomAd = data[Math.floor(Math.random() * data.length)]
          setAd(randomAd)
          
          // Register impression asynchronously (don't await to avoid blocking UI)
          ;(async () => {
            try {
              await supabase.rpc('increment_banner_impression', { banner_id_param: randomAd.id })
            } catch (e) {
              console.error('Impression track failed', e)
            }
          })()
        }
      } catch (err: any) {
        console.error('Error fetching ad:', err)
      } finally {
        if (mounted) setLoading(false)
      }
    }

    fetchAd()
    return () => { mounted = false }
  }, [position])

  const handleClick = async (e: React.MouseEvent) => {
    if (!ad) return
    e.preventDefault()

    try {
      // Register click
      await supabase.rpc('increment_banner_click', { banner_id_param: ad.id })
      if (ad.click_url) window.open(ad.click_url, '_blank', 'noopener,noreferrer')
    } catch (err: any) {
      console.error('Error tracking click:', err)
      // Still navigate even if tracking fails
      if (ad.click_url) window.open(ad.click_url, '_blank', 'noopener,noreferrer')
    }
  }

  if (loading) {
    return null
  }

  if (!ad) {
    return null
  }

  // Render the actual Ad
  return (
    <div 
      onClick={handleClick}
      className={`relative cursor-pointer overflow-hidden rounded-[2rem] group shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all ${config.classes} ${className}`}
      style={{ backgroundColor: ad.bg_color || '#0f172a' }}
    >
      {ad.format === 'image' && ad.image_url ? (
        <img 
          src={ad.image_url} 
          alt={ad.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
          {/* Native Text Ad Fallback */}
          <h3 className="text-2xl font-black italic uppercase" style={{ color: ad.text_color || '#ffffff' }}>
            {ad.title}
          </h3>
        </div>
      )}

      {/* Ad Label */}
      <div className="absolute top-4 right-4 px-2 py-1 bg-black/40 backdrop-blur-md rounded-md text-[8px] font-black uppercase tracking-widest text-white/70">
        Sponsored
      </div>

      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
        <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
          <ExternalLink size={20} />
        </div>
      </div>
    </div>
  )
}
