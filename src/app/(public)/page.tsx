'use client'

import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { useLanguage } from '@/lib/i18n/context'
import { 
  BookOpen, 
  Gamepad2, 
  Brain, 
  Target, 
  Trophy, 
  TrendingUp, 
  CheckCircle2, 
  Sparkles, 
  Activity, 
  ShieldCheck, 
  Zap, 
  ArrowRight,
  Check,
  Star,
  Minus,
  Quote,
  TrendingDown,
  Coins
} from 'lucide-react'
import AdPlacement from '@/components/AdPlacement'
import { supabase } from '@/lib/supabase/client'

export default function LandingPage() {
  const { dict } = useLanguage()
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -50])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 50])
  const rotate = useTransform(scrollYProgress, [0, 1], [2, -2])
  
  // Floating achievements state (mock)
  const [showAchievement, setShowAchievement] = useState(true)
  const [activeAchievement, setActiveAchievement] = useState(0)
  const [settings, setSettings] = useState<any>({})
  
  const achievements = [
    { name: "Minh T.", action: "vừa đạt Level 15", award: "Discipline Master", icon: "🏆" },
    { name: "Alex K.", action: "vừa chốt +4.5R", award: "Precision Strike", icon: "🔥" },
    { name: "Hoàng N.", action: "vừa hoàn thành 30 ngày Journal", award: "Consistent Trader", icon: "📅" },
    { name: "Sarah L.", action: "vừa mở khóa 'Trend Rider' Pro", award: "Game Unlocked", icon: "🎮" },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveAchievement((prev: number) => (prev + 1) % achievements.length)
    }, 5000)
    
    // Fetch site settings from DB
    const loadSettings = async () => {
      const { data } = await supabase.from('site_settings').select('*')
      if (data) {
        const mapped = data.reduce((acc: any, curr: any) => ({ ...acc, [curr.key]: curr.value }), {})
        setSettings(mapped)
      }
    }
    loadSettings()
    
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen bg-[#fafafa] text-slate-900 overflow-x-hidden relative">
      {/* Floating Achievement Ticker */}
      <div className="fixed bottom-8 left-8 z-[100] hidden md:block">
        <motion.div 
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          key={activeAchievement}
          className="bg-white/90 backdrop-blur-xl border border-slate-200 p-4 rounded-2xl shadow-2xl flex items-center gap-4 min-w-[280px]"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center text-lg shadow-lg shadow-blue-500/20">
            {achievements[activeAchievement].icon}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">{achievements[activeAchievement].name}</span>
              <span className="text-[10px] font-medium text-slate-400">{achievements[activeAchievement].action}</span>
            </div>
            <div className="text-xs font-black text-blue-600 uppercase tracking-tighter">{achievements[activeAchievement].award}</div>
          </div>
          <motion.div 
            initial={{ scaleX: 1 }}
            animate={{ scaleX: 0 }}
            transition={{ duration: 5, ease: "linear" }}
            className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 origin-left"
          />
        </motion.div>
      </div>
      {/* Live Intelligence Feed Ticker */}
      <div className="bg-slate-900 py-3 overflow-hidden border-b border-white/5 relative z-50">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap gap-12 items-center"
        >
          {[1,2,3,4,5].map(i => (
            <div key={i} className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-[10px] font-black text-white uppercase tracking-widest">Protocol Active: Journal Intelligence Unit</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Global Avg R:</span>
                <span className="text-[10px] font-black text-blue-400">3.42R</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Sentiment:</span>
                <span className="text-[10px] font-black text-blue-400">Bullish Neutral</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Active Units:</span>
                <span className="text-[10px] font-black text-white">4,281</span>
              </div>
              <div className="w-px h-3 bg-white/10 mx-4" />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-6 overflow-hidden text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-5xl mx-auto relative z-10 space-y-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 text-blue-600 text-[10px] font-black uppercase tracking-[0.2em] border border-blue-100 shadow-sm">
            <Sparkles size={12} className="animate-pulse" /> {settings.hero?.badge || dict.hero.badge}
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-[1.1] text-slate-900">
            {settings.hero?.title_1 || dict.hero.title_1}<br />
            <span className="text-blue-600">{settings.hero?.title_2 || dict.hero.title_2}</span>
          </h1>
          
          <p className="text-slate-500 text-lg md:text-xl max-w-3xl mx-auto font-medium leading-relaxed">
            {settings.hero?.subtitle || dict.hero.subtitle}
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 pt-4">
            <Link href={settings.hero?.cta1_url || "/register"} className="group relative px-10 py-6 bg-blue-600 hover:bg-blue-700 text-white font-black text-sm uppercase tracking-[0.2em] rounded-2xl transition-all shadow-2xl shadow-blue-500/20 flex items-center gap-3 overflow-hidden">
              <span className="relative z-10 flex items-center gap-3">
                {settings.hero?.cta1_text || dict.hero.cta} <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
              </span>
              <motion.div 
                className="absolute inset-0 bg-white/20"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.5 }}
              />
            </Link>
            
            {settings.hero?.cta2_text && (
               <Link href={settings.hero?.cta2_url || "/login"} className="group relative px-10 py-6 bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 font-black text-sm uppercase tracking-[0.2em] rounded-2xl transition-all flex items-center gap-3">
                 {settings.hero.cta2_text}
               </Link>
            )}
            
            <div className="flex items-center gap-4 text-slate-400 text-xs font-bold uppercase tracking-widest">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <motion.div 
                    key={i} 
                    whileHover={{ y: -5, scale: 1.1, zIndex: 10 }}
                    className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[10px] shadow-sm cursor-help relative"
                  >
                    {String.fromCharCode(64 + i)}
                  </motion.div>
                ))}
              </div>
              {settings.hero?.title_3 || dict.hero.social}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Ad Placement: Public Top */}
      <div className="max-w-7xl mx-auto px-6 mb-24">
        <AdPlacement position="public_top" />
      </div>

      {/* Dual Board Preview */}
      <section ref={containerRef} className="px-6 pb-48 relative">
        <div className="max-w-7xl mx-auto">
          <div className="relative">
            <motion.div style={{ y: y1 }} className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />
            <motion.div style={{ y: y2 }} className="absolute -bottom-24 -right-24 w-96 h-96 bg-purple-500/5 blur-[120px] rounded-full pointer-events-none" />

            <motion.div style={{ rotateX: rotate }} className="relative perspective-1000">
              <div className="relative bg-white border border-slate-100 rounded-[2.5rem] p-4 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] overflow-hidden">
                <div className="grid md:grid-cols-2 gap-4 h-[450px] md:h-[550px]">
                  {/* Journal Side */}
                  <div className="relative bg-slate-50/50 rounded-[2rem] p-8 overflow-hidden border border-slate-100/50 group">
                    <div className="space-y-8">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/20">
                            <BookOpen size={24} />
                          </div>
                          <div>
                            <div className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{dict.dual_board.journal.badge}</div>
                            <div className="text-xl font-black text-slate-900">{dict.dual_board.journal.title}</div>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        {[
                          { label: dict.dual_board.journal.psychology, val: dict.dual_board.journal.focused, color: 'bg-blue-100 text-blue-700' },
                          { label: dict.dual_board.journal.risk, val: dict.dual_board.journal.within_limits, color: 'bg-blue-100 text-blue-700' },
                        ].map((item, i) => (
                          <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
                            <span className="text-sm font-bold text-slate-500">{item.label}</span>
                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${item.color}`}>{item.val}</span>
                          </motion.div>
                        ))}
                      </div>
                      <div className="relative h-48 bg-white rounded-3xl border border-slate-100 shadow-sm p-6 flex items-end justify-between gap-2 overflow-hidden">
                        {[40, 70, 45, 90, 65, 80, 50, 85, 95, 60].map((h, i) => (
                          <motion.div key={i} initial={{ height: 0 }} whileInView={{ height: `${h}%` }} transition={{ duration: 1, delay: i * 0.05 }} className="flex-1 bg-blue-600/10 hover:bg-blue-600/30 transition-colors rounded-t-lg relative group" />
                        ))}
                      </div>
                    </div>
                    <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-10 right-10 p-6 bg-white rounded-[2rem] shadow-2xl border border-slate-100 flex items-center gap-4 z-20">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600"><TrendingUp size={20} /></div>
                      <div><div className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{dict.dual_board.journal.r_multiple}</div><div className="text-xl font-black text-blue-600">+3.42</div></div>
                    </motion.div>
                  </div>
                  {/* Arcade Side */}
                  <div className="relative bg-slate-900 rounded-[2rem] p-8 overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent" />
                    <div className="relative z-10 space-y-8">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-purple-500 text-white flex items-center justify-center shadow-lg shadow-purple-500/20">
                            <Gamepad2 size={24} />
                          </div>
                          <div><div className="text-[10px] font-black text-purple-400 uppercase tracking-widest">Global Arcade</div><div className="text-xl font-black text-white">{dict.dual_board.arcade.title}</div></div>
                        </div>
                        <div className="px-4 py-2 bg-white/10 rounded-xl text-[10px] font-black text-white uppercase tracking-widest">{dict.dual_board.arcade.badge} 12</div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        {[
                          { name: 'Trend Rider', icon: TrendingUp, color: 'text-blue-400' },
                          { name: 'Level Hunter', icon: Target, color: 'text-blue-400' },
                          { name: 'Fear Factor', icon: Activity, color: 'text-amber-400' },
                          { name: 'Pattern Blitz', icon: Zap, color: 'text-purple-400' },
                        ].map((game, i) => (
                          <motion.div key={i} whileHover={{ scale: 1.05, y: -5 }} className="bg-white/5 border border-white/10 p-4 rounded-2xl flex flex-col gap-3 hover:bg-white/10 transition-all cursor-pointer">
                            <game.icon size={20} className={game.color} /><div className="text-[10px] font-black text-white uppercase tracking-widest">{game.name}</div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                    <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="absolute top-40 -right-4 p-5 bg-purple-600 rounded-l-[1.5rem] shadow-2xl flex items-center gap-4 z-20 border-l border-t border-b border-purple-400">
                      <Star size={20} className="text-white animate-spin-slow" />
                      <div className="text-white"><div className="text-[8px] font-black uppercase tracking-widest opacity-60">{dict.dual_board.arcade.achievement}</div><div className="text-xs font-black">{dict.dual_board.arcade.pattern_master}</div></div>
                    </motion.div>
                  </div>
                </div>
                {/* AI Coach Overlay */}
                <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
                  <div className="relative group">
                    <div className="absolute inset-0 bg-blue-500/20 blur-[40px] rounded-full animate-pulse" />
                    <div className="relative bg-white/90 backdrop-blur-3xl border border-blue-100 p-8 rounded-[3rem] shadow-2xl flex items-center gap-6 max-w-sm">
                      <div className="w-16 h-16 rounded-3xl bg-blue-500 text-white flex items-center justify-center shadow-lg shadow-blue-500/20"><Brain size={32} /></div>
                      <div><div className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">{dict.dual_board.ai_coach.title}</div><p className="text-xs font-bold text-slate-700 leading-relaxed italic">"{dict.dual_board.ai_coach.insight}"</p></div>
                    </div>
                  </div>
                </motion.div>
                <motion.div animate={{ left: ['-100%', '200%'] }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} className="absolute top-0 bottom-0 w-32 bg-gradient-to-r from-transparent via-blue-500/10 to-transparent skew-x-12 z-40 pointer-events-none" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bento Features Section */}
      <section className="py-48 px-6 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-[0.4]" />
        <div className="max-w-6xl mx-auto space-y-24 relative z-10">
          <div className="text-center space-y-6">
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-xs font-black text-blue-600 uppercase tracking-[0.4em]">{dict.features.tagline}</motion.div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-[1.1]">{dict.features.title}</h2>
            <p className="text-slate-500 max-w-xl mx-auto font-medium">{dict.features.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-4 md:grid-rows-2 gap-6 h-auto md:h-[800px]">
            {/* Journal - Large Hero Card */}
            <motion.div 
              whileHover={{ y: -5 }} 
              className="md:col-span-2 md:row-span-2 bg-slate-50 rounded-[3rem] p-10 flex flex-col justify-between group relative overflow-hidden border border-slate-200/60 shadow-sm transition-all duration-500"
            >
              <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-all transform group-hover:scale-110 pointer-events-none">
                <BookOpen size={320} />
              </div>
              
              <div className="space-y-8 relative z-10">
                <div className="w-20 h-20 rounded-3xl bg-white flex items-center justify-center text-blue-600 shadow-xl shadow-blue-500/5 border border-blue-50">
                  <BookOpen size={40} />
                </div>
                <div className="space-y-4">
                  <h3 className="text-4xl lg:text-5xl font-black text-slate-900 tracking-tighter leading-none">{dict.features.journal.title}</h3>
                  <p className="text-slate-500 text-lg leading-relaxed font-medium max-w-sm">{dict.features.journal.desc}</p>
                </div>
              </div>

              <div className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 gap-3">
                  {dict.features.journal.items.map((item, i) => (
                    <div key={item} className="flex items-center gap-3 bg-white/80 backdrop-blur-sm p-4 rounded-2xl border border-slate-100 shadow-sm group-hover:border-blue-200 transition-colors">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                        <CheckCircle2 size={18} />
                      </div>
                      <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="p-5 bg-blue-600 rounded-2xl flex items-center justify-between text-white shadow-lg shadow-blue-600/20 group-hover:shadow-blue-600/40 transition-all">
                  <span className="text-[10px] font-black uppercase tracking-widest">Khởi tạo Intelligence Sync</span>
                  <ArrowRight size={18} />
                </div>
              </div>
            </motion.div>

            {/* AI Coach - Wide Feature Card */}
            <motion.div 
              whileHover={{ y: -5 }} 
              className="md:col-span-2 bg-slate-900 rounded-[3rem] p-10 flex flex-col justify-between group relative overflow-hidden shadow-2xl border border-white/5 transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-transparent to-transparent opacity-50" />
              <div className="relative z-10 space-y-6">
                <div className="flex items-center justify-between">
                  <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-xl shadow-blue-600/40">
                    <Brain size={32} />
                  </div>
                  <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[10px] font-black text-blue-400 uppercase tracking-widest backdrop-blur-md">
                    Neural Engine v4.0
                  </div>
                </div>
                <div className="space-y-3">
                  <h3 className="text-3xl font-black text-white tracking-tight">{dict.features.ai.title}</h3>
                  <p className="text-slate-400 text-base leading-relaxed font-medium max-w-md">{dict.features.ai.desc}</p>
                </div>
              </div>
              <div className="relative z-10 flex gap-1.5 h-10 items-end px-2">
                {[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(i => (
                  <motion.div 
                    key={i}
                    animate={{ height: ['20%', '100%', '20%'] }}
                    transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.08 }}
                    className="flex-1 bg-blue-500/20 rounded-full group-hover:bg-blue-500/40 transition-colors"
                  />
                ))}
              </div>
            </motion.div>

            {/* Arcade - Tactical Card */}
            <motion.div 
              whileHover={{ y: -5 }} 
              className="md:col-span-1 bg-white border border-slate-100 rounded-[3rem] p-8 flex flex-col justify-between group relative overflow-hidden hover:shadow-xl transition-all duration-500"
            >
              <div className="space-y-4 relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600 border border-purple-100">
                  <Gamepad2 size={28} />
                </div>
                <h3 className="text-xl font-black text-slate-900 leading-tight">{dict.features.arcade.title}</h3>
                <p className="text-slate-500 text-[11px] font-medium leading-relaxed">{dict.features.arcade.desc}</p>
              </div>
              <div className="relative z-10 mt-6 pt-6 border-t border-slate-50">
                <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest text-slate-400 mb-2">
                  <span>30+ Games</span>
                  <span className="text-purple-600">Active</span>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: '85%' }}
                    className="h-full bg-purple-500 rounded-full" 
                  />
                </div>
              </div>
            </motion.div>

            {/* Risk - Safety Card */}
            <motion.div 
              whileHover={{ y: -5 }} 
              className="md:col-span-1 bg-white border border-slate-100 rounded-[3rem] p-8 flex flex-col justify-between group relative overflow-hidden hover:shadow-xl transition-all duration-500"
            >
              <div className="space-y-4 relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-100">
                  <ShieldCheck size={28} />
                </div>
                <h3 className="text-xl font-black text-slate-900 leading-tight">{dict.features.risk.title}</h3>
                <p className="text-slate-500 text-[11px] font-medium leading-relaxed">{dict.features.risk.desc}</p>
              </div>
              <div className="relative z-10 mt-6">
                <div className="p-3.5 rounded-2xl bg-emerald-50/50 border border-emerald-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[9px] font-black text-emerald-700 uppercase tracking-widest">Safe Protocol</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-48 px-6 bg-[#fafafa]">
        <div className="max-w-5xl mx-auto space-y-20">
          <div className="text-center space-y-6">
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight">{dict.comparison.title}</h2>
            <p className="text-slate-500 font-medium">{dict.comparison.subtitle}</p>
          </div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} className="bg-white border border-slate-100 rounded-[4rem] overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="p-6 text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">{dict.comparison.feature} Protocol</th>
                  <th className="p-6 text-[10px] font-black uppercase tracking-[0.4em] text-blue-600 bg-blue-600/5 text-center">{dict.comparison.vfpilot}</th>
                  <th className="p-6 text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 text-center">{dict.comparison.others}</th>
                </tr>
              </thead>
              <tbody className="text-sm font-bold text-slate-600">
                {dict.comparison.rows.map((row, i) => (
                  <tr key={i} className="border-b border-slate-50 hover:bg-slate-50/30 transition-colors">
                    <td className="p-6 text-slate-900 font-black">{row.name}</td>
                    <td className="p-6 bg-blue-600/5 text-center"><div className="flex justify-center"><Check className="text-blue-600" size={20} strokeWidth={4} /></div></td>
                    <td className="p-6 text-center text-slate-300">{typeof row.o === 'string' ? row.o : <Minus size={20} className="mx-auto" />}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* Interactive Growth Simulator */}
      <section className="py-48 px-6 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white opacity-[0.05]" />
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />
        
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-24 items-center relative z-10">
          <div className="space-y-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-400 text-[10px] font-black uppercase tracking-[0.3em]">
              <TrendingUp size={12} /> ROI Simulator
            </div>
            <h2 className="text-4xl md:text-7xl j-heading text-white tracking-tight leading-tight">
              Discipline is <span className="text-blue-600 italic">Profit.</span>
            </h2>
            <p className="text-slate-400 text-xl font-medium leading-relaxed">
              Slide to see how consistent journaling improves your R:R and trading efficiency over 100 trades.
            </p>
            
            <div className="space-y-12 pt-8">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-slate-500 uppercase tracking-widest">Journal Consistency</span>
                  <span className="text-blue-400 font-black">95% Consistency</span>
                </div>
                <div className="relative h-1 bg-slate-800 rounded-full">
                  <div className="absolute inset-0 bg-blue-600 w-[95%] rounded-full shadow-[0_0_15px_rgba(37,99,235,0.5)]" />
                  <div className="absolute top-1/2 left-[95%] -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full border-4 border-blue-600 shadow-xl cursor-pointer" />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-8">
                <div className="p-8 rounded-[2rem] bg-white/5 border border-white/10 space-y-2">
                  <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Win Rate</div>
                  <div className="text-4xl font-black text-white">52% <span className="text-blue-600 text-xs font-bold leading-none">+12%</span></div>
                </div>
                <div className="p-8 rounded-[2rem] bg-white/5 border border-white/10 space-y-2">
                  <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Avg R-Multiple</div>
                  <div className="text-4xl font-black text-white">2.8R <span className="text-blue-600 text-xs font-bold leading-none">+0.8R</span></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative group">
            <div className="absolute inset-0 bg-blue-600/10 blur-[100px] rounded-full group-hover:bg-blue-600/20 transition-all" />
            <div className="relative bg-slate-800/50 backdrop-blur-3xl border border-white/10 p-1 rounded-[4rem] shadow-2xl overflow-hidden">
              <div className="bg-slate-900 rounded-[3.8rem] p-12 aspect-square flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Growth Projection</div>
                    <div className="text-2xl font-black text-white">$142,500.00</div>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-blue-600/10 border border-blue-600/20 flex items-center justify-center text-blue-400">
                    <TrendingUp size={24} />
                  </div>
                </div>
                
                <div className="flex-1 flex items-end justify-between gap-3 pt-12 pb-8">
                  {[30, 45, 35, 60, 55, 80, 75, 95, 85, 110, 100, 130].map((h, i) => (
                    <motion.div 
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${h}%` }}
                      transition={{ duration: 1.5, delay: i * 0.1 }}
                      className={`flex-1 rounded-t-xl relative group/bar ${i > 8 ? 'bg-blue-600' : 'bg-slate-700'}`}
                    >
                      {i === 11 && (
                        <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white text-slate-900 text-[10px] font-black px-2 py-1 rounded shadow-xl whitespace-nowrap">
                          +242% ROI
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
                
                <div className="pt-6 border-t border-white/5 flex items-center justify-between text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  <span>Start: $10,000</span>
                  <span className="text-white font-bold">12 Months Protocol</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-48 px-6 relative overflow-hidden">
        <div className="max-w-6xl mx-auto space-y-24 relative z-10">
          <div className="text-center space-y-6">
            <h2 className="text-4xl md:text-7xl font-black text-slate-900 tracking-tight leading-[1.1]">{dict.pricing.title}</h2>
            <p className="text-slate-500 font-medium italic">{dict.pricing.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto items-center">
            {/* Free Plan */}
            <motion.div whileHover={{ y: -10 }} className="bg-white border border-slate-100 rounded-[4rem] p-12 flex flex-col group transition-all shadow-sm">
              <div className="space-y-10 flex-1 relative z-10">
                <div className="space-y-2">
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">{dict.pricing.free.badge}</div>
                  <h3 className="text-4xl font-black text-slate-900">{dict.pricing.free.name}</h3>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-6xl font-black text-slate-900">{dict.pricing.free.price}</span>
                  <span className="text-lg text-slate-400 font-bold">{dict.pricing.free.period}</span>
                </div>
                <ul className="space-y-5">
                  {dict.pricing.free.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-4 text-sm font-bold text-slate-600"><Check size={14} className="text-slate-300" /> {feat}</li>
                  ))}
                </ul>
              </div>
              <Link href="/register" className="mt-12 w-full py-6 bg-slate-900 text-white font-black text-sm uppercase tracking-widest rounded-[2rem] text-center">{dict.pricing.free.cta}</Link>
            </motion.div>

            {/* Pro Plan */}
            <motion.div whileHover={{ scale: 1.05 }} className="bg-slate-900 rounded-[4rem] p-14 flex flex-col relative group shadow-2xl border-2 border-blue-600/30">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 px-8 py-3 bg-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest text-white shadow-xl shadow-blue-500/30">Recommended</div>
              <div className="space-y-10 flex-1 relative z-10 text-white">
                <div className="space-y-2">
                  <div className="text-[10px] font-black text-blue-400 uppercase tracking-[0.3em]">{dict.pricing.pro.badge}</div>
                  <h3 className="text-4xl font-black">{dict.pricing.pro.name}</h3>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-6xl font-black">{dict.pricing.pro.price}</span>
                  <span className="text-lg text-slate-500 font-bold">{dict.pricing.pro.period}</span>
                </div>
                <ul className="space-y-5">
                  {dict.pricing.pro.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-4 text-sm font-bold text-slate-300"><Check size={14} className="text-blue-600" /> {feat}</li>
                  ))}
                </ul>
              </div>
              <Link href="/register" className="mt-12 w-full py-6 bg-blue-600 text-white font-black text-sm uppercase tracking-widest rounded-[2rem] text-center">{dict.pricing.pro.cta}</Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Ad Placement: Public Bottom */}
      <div className="max-w-7xl mx-auto px-6 mb-24">
        <AdPlacement position="public_bottom" />
      </div>

      {/* Final CTA */}
      <section className="py-48 px-6">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} className="max-w-5xl mx-auto bg-slate-900 rounded-[5rem] p-24 text-center relative overflow-hidden shadow-2xl shadow-slate-900/30">
          <div className="relative z-10 space-y-12">
            <div className="space-y-6">
              <h2 className="text-5xl md:text-7xl font-black text-white tracking-tight leading-tight">{dict.cta.title} <span className="text-blue-600 italic">{dict.cta.title_accent}</span></h2>
              <p className="text-slate-400 text-xl max-w-2xl mx-auto font-medium">{dict.cta.subtitle}</p>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <Link href="/register" className="group px-16 py-8 bg-blue-600 text-white font-black text-sm uppercase tracking-[0.2em] rounded-3xl shadow-2xl shadow-blue-500/40 flex items-center gap-4">{dict.cta.button} <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" /></Link>
              <div className="text-slate-500 text-xs font-black uppercase tracking-[0.3em]">{dict.cta.no_card}</div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
