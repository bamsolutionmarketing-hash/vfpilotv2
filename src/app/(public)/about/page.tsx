'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useLanguage } from '@/lib/i18n/context'
import { Activity, Brain, Target, Zap, Gamepad2, PenLine, Sparkles, ChevronRight, BarChart3, TrendingUp, ShieldCheck, ArrowRight } from 'lucide-react'

export default function AboutPage() {
  const { dict, language } = useLanguage()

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
    <main className="min-h-screen py-24 px-6 bg-[#fafafa] text-slate-900">
      <div className="max-w-5xl mx-auto space-y-24">
        
        {/* Hero Section */}
        <div className="text-center space-y-8 pt-20">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-100 text-emerald-600 text-[10px] font-black uppercase tracking-[0.2em]">
            <Sparkles size={12} /> {t.badge}
          </motion.div>
          <h1 className="text-6xl md:text-7xl font-black tracking-tight text-slate-900">{t.title}</h1>
          <p className="text-2xl md:text-3xl text-emerald-600 font-bold leading-tight max-w-3xl mx-auto italic">
            {t.quote}
          </p>
        </div>

        {/* Mission Statement */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="bg-white border border-slate-100 rounded-[3rem] p-12 md:p-16 shadow-2xl shadow-slate-200/50 relative overflow-hidden group">
          <div className="absolute -right-20 -top-20 p-20 opacity-[0.02] text-slate-900">
            <Target size={300} />
          </div>
          <div className="max-w-3xl relative z-10 space-y-6">
            <h2 className="text-[12px] font-black text-slate-400 uppercase tracking-[0.4em] flex items-center gap-3">
              <ShieldCheck size={16} className="text-emerald-500" /> {t.mission}
            </h2>
            <p className="text-2xl text-slate-500 font-medium leading-relaxed">
              {t.mission_desc}
            </p>
          </div>
        </motion.div>

        {/* Differences Grid */}
        <div className="space-y-12">
          <div className="text-center">
            <h2 className="text-[12px] font-black text-slate-400 uppercase tracking-[0.4em] mb-4">{t.diff}</h2>
            <h3 className="text-4xl font-black text-slate-900">{t.diff_title}</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: dict.features.journal.title, icon: BarChart3, color: 'emerald', desc: dict.features.journal.desc },
              { title: dict.features.ai.title, icon: Brain, color: 'blue', desc: dict.features.ai.desc },
              { title: dict.features.arcade.title, icon: Gamepad2, color: 'purple', desc: dict.features.arcade.desc },
            ].map((item, i) => (
              <motion.div key={i} whileHover={{ y: -10 }} className="bg-white border border-slate-100 rounded-[2.5rem] p-10 shadow-sm transition-all group">
                <div className={`w-16 h-16 rounded-3xl bg-${item.color}-50 flex items-center justify-center mb-8`}>
                  <item.icon size={28} className={`text-${item.color}-500`} />
                </div>
                <h4 className="text-xl font-black text-slate-900 mb-4">{item.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed font-medium">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Values Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center pt-12">
          <div className="space-y-8 px-6">
            <div className="space-y-2">
              <h3 className="text-4xl font-black text-slate-900">{t.values}</h3>
              <p className="text-slate-500 font-medium">{t.values_subtitle}</p>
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
          
          <div className="bg-slate-900 border border-slate-800 rounded-[3rem] p-12 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 p-8 opacity-[0.05]">
              <TrendingUp size={200} />
            </div>
            <div className="relative z-10 space-y-8">
              <div className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.4em]">{t.philosophy}</div>
              <p className="text-3xl font-medium leading-tight">
                {t.philosophy_quote}
              </p>
              <div className="pt-8 flex items-center gap-4">
                <div className="w-12 h-px bg-slate-800" />
                <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">VFPilot Official</div>
              </div>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="pt-12">
          <div className="bg-emerald-500 rounded-[3rem] p-16 text-center text-white shadow-2xl shadow-emerald-500/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 p-20 opacity-10">
              <PenLine size={250} />
            </div>
            <div className="relative z-10 space-y-8">
              <h2 className="text-4xl md:text-5xl font-black">{t.cta_title}</h2>
              <p className="text-emerald-50 text-lg font-medium max-w-xl mx-auto italic">
                {t.cta_subtitle}
              </p>
              <Link
                href="/register"
                className="inline-flex items-center gap-3 px-10 py-5 rounded-3xl bg-white text-emerald-600 font-black text-lg uppercase tracking-widest transition-all hover:scale-105 shadow-xl"
              >
                {t.cta_button} <ChevronRight size={20} />
              </Link>
            </div>
          </div>
        </div>

      </div>
    </main>
  )
}
