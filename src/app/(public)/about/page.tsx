'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useLanguage } from '@/lib/i18n/context'
import { Activity, Brain, Target, Zap, Gamepad2, PenLine, Sparkles, ChevronRight, BarChart3, TrendingUp, ShieldCheck, ArrowRight } from 'lucide-react'
import { supabase } from '@/lib/supabase/client'

export default function AboutPage() {
  const { dict, language } = useLanguage()
  const [settings, setSettings] = useState<any>({})

  useEffect(() => {
    const loadSettings = async () => {
      const { data } = await supabase.from('site_settings').select('*')
      if (data) {
        const mapped = data.reduce((acc: any, curr: any) => ({ ...acc, [curr.key]: curr.value }), {})
        setSettings(mapped)
      }
    }
    loadSettings()
  }, [])

  // Simplified translations for About Page within the component for now to save time,
  // but pulling core nav from dict.
  
  const aboutDict = {
    vi: {
      badge: "Hệ sinh thái VFPilot",
      title: "Về VFPilot",
      quote: '"Chúng tôi không chỉ làm một công cụ journal. Chúng tôi xây dựng một hệ sinh thái giúp trader Việt Nam phát triển toàn diện."',
      mission: "Sứ mệnh của chúng tôi",
      mission_desc: "Giúp trader chuyển từ giao dịch cảm tính sang giao dịch có hệ thống. Kết hợp sức mạnh của Nhật ký thông minh, AI Coach sâu sắc và luyện tập tương tác, VFPilot giúp bạn xây dựng kỷ luật và tư duy trading lâu dài.",
      diff: "Sự khác biệt",
      diff_title: "VFPilot khác biệt ở đâu?",
      values: "Giá trị cốt lõi",
      values_subtitle: "Hệ thống giúp thúc đẩy hiệu suất giao dịch",
      philosophy: "Triết lý vận hành",
      philosophy_quote: '"Trading không phải là cờ bạc. Trading là một business – và VFPilot là công cụ giúp bạn quản lý business đó."',
      cta_title: "Sẵn sàng nâng tầm kỹ năng?",
      cta_subtitle: "Bắt đầu hành trình trading chuyên nghiệp của bạn với VFPilot ngay hôm nay.",
      cta_button: "Tạo tài khoản miễn phí",
    },
    en: {
      badge: "VFPilot Ecosystem",
      title: "About VFPilot",
      quote: '"We don\'t just build a journal tool. We build an ecosystem that helps traders develop holistically."',
      mission: "Our Mission",
      mission_desc: "Helping traders transition from emotional trading to systematic trading. Combining the power of Intelligent Journaling, Deep AI Coaching, and interactive practice, VFPilot helps you build discipline and a long-term trading mindset.",
      diff: "The Difference",
      diff_title: "What makes VFPilot different?",
      values: "Core Values",
      values_subtitle: "Systems that drive trading performance",
      philosophy: "Operational Philosophy",
      philosophy_quote: '"Trading is not gambling. Trading is a business – and VFPilot is the tool to manage that business professionally."',
      cta_title: "Ready to scale your skills?",
      cta_subtitle: "Start your professional trading journey with VFPilot today.",
      cta_button: "Create Free Account",
    }
  }

  const t = language === 'vi' ? aboutDict.vi : aboutDict.en

  return (
    <main className="min-h-screen pb-48 px-6 bg-[#fafafa] text-slate-900 overflow-x-hidden">
      <div className="max-w-6xl mx-auto space-y-32">
        
        {/* Hero Section */}
        <div className="text-center space-y-10 pt-48 relative">
          {/* Background Decorative Blurs */}
          <div className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-100 text-blue-600 text-[10px] font-black uppercase tracking-[0.3em] shadow-sm relative z-10"
          >
            <Sparkles size={12} className="animate-pulse" /> {settings.about?.badge || t.badge}
          </motion.div>
          
          <h1 className="text-6xl md:text-8xl j-heading tracking-tight text-slate-900 relative z-10">{settings.about?.title || t.title}</h1>
          
          <p className="text-2xl md:text-4xl text-blue-600 font-black leading-tight max-w-4xl mx-auto italic relative z-10">
            {settings.about?.quote || t.quote}
          </p>
        </div>

        {/* Mission Statement */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          className="bg-white border border-slate-100 rounded-[4rem] p-12 md:p-20 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.05)] relative overflow-hidden group"
        >
          <div className="absolute -right-20 -top-20 p-20 opacity-[0.03] text-slate-900 pointer-events-none">
            <Target size={400} />
          </div>
          <div className="max-w-3xl relative z-10 space-y-10">
            <h2 className="text-[12px] font-black text-slate-400 uppercase tracking-[0.5em] flex items-center gap-4">
              <ShieldCheck size={20} className="text-blue-600" /> {settings.about?.mission || t.mission}
            </h2>
            <p className="text-2xl md:text-4xl text-slate-900 j-heading leading-tight">
              {settings.about?.mission_desc || t.mission_desc}
            </p>
          </div>
        </motion.div>

        {/* Differences Grid */}
        <div className="space-y-20">
          <div className="text-center space-y-6">
            <h2 className="text-[12px] font-black text-blue-600 uppercase tracking-[0.5em]">{t.diff}</h2>
            <h3 className="text-4xl md:text-6xl j-heading tracking-tight text-slate-900">{t.diff_title}</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: dict.features.journal.title, icon: BarChart3, color: 'blue', desc: dict.features.journal.desc },
              { title: dict.features.ai.title, icon: Brain, color: 'blue', desc: dict.features.ai.desc },
              { title: dict.features.arcade.title, icon: Gamepad2, color: 'purple', desc: dict.features.arcade.desc },
            ].map((item, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -15, scale: 1.02 }} 
                className="bg-white border border-slate-100 rounded-[3rem] p-12 shadow-sm transition-all group relative overflow-hidden"
              >
                <div className={`w-16 h-16 rounded-[1.5rem] bg-${item.color}-50 flex items-center justify-center mb-10 group-hover:scale-110 transition-transform`}>
                  <item.icon size={32} className={`text-${item.color === 'emerald' ? 'blue' : item.color}-600`} />
                </div>
                <h4 className="text-2xl font-black text-slate-900 mb-6 group-hover:text-blue-600 transition-colors">{item.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed font-medium italic">{item.desc}</p>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-slate-100 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Values Section */}
        <div className="grid md:grid-cols-2 gap-20 items-center pt-12">
          <div className="space-y-12 px-6">
            <div className="space-y-4">
              <h2 className="text-[12px] font-black text-blue-600 uppercase tracking-[0.5em]">{t.values}</h2>
              <h3 className="text-4xl md:text-5xl j-heading text-slate-900 tracking-tight">{t.values_subtitle}</h3>
            </div>
            
            <div className="space-y-6">
              {language === 'vi' ? (
                [
                  { label: 'Phản ánh có hệ thống', text: 'Mỗi giao dịch là cơ hội học hỏi. Nhật ký giúp bạn nhìn lại và cải thiện.', icon: Activity },
                  { label: 'Luyện tập tương tác', text: 'Trading là kỹ năng cần rèn luyện. Các trò chơi giúp bạn rèn muscle memory.', icon: Zap },
                  { label: 'Kỷ luật trên hết', text: 'Thắng không kiêu, bại không nản. Xây dựng thói quen trading chuyên nghiệp.', icon: Target },
                ].map((val, i) => (
                  <div key={i} className="flex gap-6 items-start">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center shrink-0 border border-slate-100">
                      <val.icon size={20} className="text-slate-400" />
                    </div>
                    <div>
                      <h5 className="font-black text-slate-900 text-sm uppercase tracking-widest mb-1">{val.label}</h5>
                      <p className="text-slate-500 text-sm font-medium leading-relaxed">{val.text}</p>
                    </div>
                  </div>
                ))
              ) : (
                [
                  { label: 'Systematic Reflection', text: 'Every trade is a learning opportunity. The journal helps you review and improve.', icon: Activity },
                  { label: 'Interactive Training', text: 'Trading is a skill that needs practice. Games help you build muscle memory.', icon: Zap },
                  { label: 'Discipline First', text: 'Stay humble in win, stay strong in loss. Build professional trading habits.', icon: Target },
                ].map((val, i) => (
                  <div key={i} className="flex gap-6 items-start">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center shrink-0 border border-slate-100">
                      <val.icon size={20} className="text-slate-400" />
                    </div>
                    <div>
                      <h5 className="font-black text-slate-900 text-sm uppercase tracking-widest mb-1">{val.label}</h5>
                      <p className="text-slate-500 text-sm font-medium leading-relaxed">{val.text}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
          
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-slate-900 border border-slate-800 rounded-[4rem] p-16 text-white relative overflow-hidden shadow-2xl transition-all"
          >
            <div className="absolute top-0 right-0 p-8 opacity-[0.04]">
              <TrendingUp size={250} />
            </div>
            <div className="relative z-10 space-y-10">
              <div className="text-[10px] font-black text-blue-500 uppercase tracking-[0.5em]">{t.philosophy}</div>
              <p className="text-3xl md:text-4xl font-medium leading-tight italic">
                {t.philosophy_quote}
              </p>
              <div className="pt-8 flex items-center gap-6">
                <div className="w-16 h-px bg-slate-700" />
                <div className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">VFPilot Operational Ethos</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Final CTA */}
        <div className="pt-24">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="bg-slate-900 rounded-[5rem] p-24 text-center relative overflow-hidden shadow-2xl shadow-slate-900/30"
          >
            <div className="absolute top-0 right-0 p-24 opacity-[0.03] text-white">
              <Zap size={400} />
            </div>
            <div className="relative z-10 space-y-12">
              <div className="space-y-6">
                <h2 className="text-5xl md:text-7xl j-heading text-white tracking-tight leading-tight">
                  {t.cta_title} <span className="text-blue-600 italic">Today.</span>
                </h2>
                <p className="text-slate-400 text-xl max-w-2xl mx-auto font-medium">
                  {t.cta_subtitle}
                </p>
              </div>
              <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                <Link
                  href="/register"
                  className="group px-16 py-8 bg-blue-600 text-white font-black text-sm uppercase tracking-[0.2em] rounded-3xl shadow-2xl shadow-blue-500/40 flex items-center gap-4 hover:scale-105 transition-all"
                >
                  {t.cta_button} <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
                </Link>
                <div className="text-slate-500 text-xs font-black uppercase tracking-[0.3em]">No credit card required.</div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </main>
  )
}
