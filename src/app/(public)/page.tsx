'use client'

import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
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
  Minus
} from 'lucide-react'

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

  return (
    <div className="min-h-screen bg-[#fafafa] text-slate-900 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-6 overflow-hidden text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-5xl mx-auto relative z-10 space-y-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-600 text-[10px] font-black uppercase tracking-[0.2em] border border-emerald-100 shadow-sm">
            <Sparkles size={12} className="animate-pulse" /> {dict.hero.badge}
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-[1.1] text-slate-900">
            {dict.hero.title_1}<br />
            <span className="text-emerald-500">{dict.hero.title_2}</span>
          </h1>
          
          <p className="text-slate-500 text-lg md:text-xl max-w-3xl mx-auto font-medium leading-relaxed">
            {dict.hero.subtitle}
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 pt-4">
            <Link href="/register" className="group relative px-10 py-6 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-sm uppercase tracking-[0.2em] rounded-2xl transition-all shadow-2xl shadow-emerald-500/20 flex items-center gap-3 overflow-hidden">
              <span className="relative z-10 flex items-center gap-3">
                {dict.hero.cta} <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
              </span>
              <motion.div 
                className="absolute inset-0 bg-white/20"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.5 }}
              />
            </Link>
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
              {dict.hero.social}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Dual Board Preview */}
      <section ref={containerRef} className="px-6 pb-48 relative">
        <div className="max-w-7xl mx-auto">
          <div className="relative">
            <motion.div style={{ y: y1 }} className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />
            <motion.div style={{ y: y2 }} className="absolute -bottom-24 -right-24 w-96 h-96 bg-purple-500/5 blur-[120px] rounded-full pointer-events-none" />

            <motion.div style={{ rotateX: rotate }} className="relative perspective-1000">
              <div className="relative bg-white border border-slate-100 rounded-[2.5rem] p-4 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] overflow-hidden">
                <div className="grid md:grid-cols-2 gap-4 h-[450px] md:h-[550px]">
                  {/* Journal Side */}
                  <div className="relative bg-slate-50/50 rounded-[2rem] p-8 overflow-hidden border border-slate-100/50 group">
                    <div className="space-y-8">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/20">
                            <BookOpen size={24} />
                          </div>
                          <div>
                            <div className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">{dict.dual_board.journal.badge}</div>
                            <div className="text-xl font-black text-slate-900">{dict.dual_board.journal.title}</div>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        {[
                          { label: dict.dual_board.journal.psychology, val: dict.dual_board.journal.focused, color: 'bg-emerald-100 text-emerald-700' },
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
                          <motion.div key={i} initial={{ height: 0 }} whileInView={{ height: `${h}%` }} transition={{ duration: 1, delay: i * 0.05 }} className="flex-1 bg-emerald-500/10 hover:bg-emerald-500/30 transition-colors rounded-t-lg relative group" />
                        ))}
                      </div>
                    </div>
                    <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-10 right-10 p-6 bg-white rounded-[2rem] shadow-2xl border border-slate-100 flex items-center gap-4 z-20">
                      <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-500"><TrendingUp size={20} /></div>
                      <div><div className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{dict.dual_board.journal.r_multiple}</div><div className="text-xl font-black text-emerald-600">+3.42</div></div>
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
                          { name: 'Trend Rider', icon: TrendingUp, color: 'text-emerald-400' },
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
                <motion.div animate={{ left: ['-100%', '200%'] }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} className="absolute top-0 bottom-0 w-32 bg-gradient-to-r from-transparent via-emerald-500/10 to-transparent skew-x-12 z-40 pointer-events-none" />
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
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-xs font-black text-emerald-500 uppercase tracking-[0.4em]">{dict.features.tagline}</motion.div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-[1.1]">{dict.features.title}</h2>
            <p className="text-slate-500 max-w-xl mx-auto font-medium">{dict.features.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-4 md:grid-rows-2 gap-8 h-[800px]">
            <motion.div 
              whileHover={{ scale: 1.01 }} 
              className="md:col-span-2 md:row-span-2 bg-slate-50 rounded-[2.5rem] p-10 flex flex-col justify-between group relative overflow-hidden border border-slate-100 transition-all shadow-sm"
            >
              {/* Background Sparkline Decoration */}
              <div className="absolute top-1/2 left-0 right-0 h-40 opacity-[0.03] pointer-events-none group-hover:opacity-[0.06] transition-opacity">
                <svg width="100%" height="100%" viewBox="0 0 400 100" preserveAspectRatio="none">
                  <path d="M0,80 Q50,20 100,50 T200,30 T300,70 T400,10" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </div>
              
              <div className="space-y-8 relative z-10">
                <div className="w-20 h-20 rounded-[2rem] bg-white flex items-center justify-center text-emerald-500 shadow-xl shadow-emerald-500/5">
                  <BookOpen size={40} />
                </div>
                <div className="space-y-4">
                  <h3 className="text-4xl font-black text-slate-900">{dict.features.journal.title}</h3>
                  <p className="text-slate-500 text-xl leading-relaxed font-medium">{dict.features.journal.desc}</p>
                </div>
              </div>
              <div className="space-y-4 relative z-10">
                {dict.features.journal.items.map((item, i) => (
                  <div key={item} className="flex items-center gap-3 text-xs font-black text-slate-400 uppercase tracking-widest">
                    <CheckCircle2 size={20} className="text-emerald-500" /> {item}
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.02 }} 
              className="md:col-span-2 bg-emerald-500 rounded-[2rem] p-10 flex items-center justify-between group relative overflow-hidden shadow-2xl shadow-emerald-500/20"
            >
              {/* Decorative Mesh */}
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 blur-[60px] rounded-full" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-300/30 blur-[40px] rounded-full" />
              </div>

              <div className="relative z-10 space-y-4 max-w-sm text-white">
                <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-xl flex items-center justify-center"><Brain size={28} /></div>
                <h3 className="text-3xl font-black">{dict.features.ai.title}</h3>
                <p className="text-white/80 text-sm leading-relaxed font-medium italic">"{dict.features.ai.desc}"</p>
              </div>
            </motion.div>

            {[
              { 
                title: dict.features.arcade.title, 
                icon: Gamepad2, 
                color: 'purple', 
                text: dict.features.arcade.desc,
                decoration: (
                  <div className="absolute bottom-4 right-4 left-4 space-y-2 opacity-40 group-hover:opacity-80 transition-opacity">
                    <div className="flex justify-between items-center text-[8px] font-black uppercase tracking-widest text-purple-600">
                      <span>32 Games Active</span>
                      <span>Level 12</span>
                    </div>
                    <div className="h-1 bg-purple-100 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-500 w-[70%]" />
                    </div>
                  </div>
                )
              },
              { 
                title: dict.features.risk.title, 
                icon: ShieldCheck, 
                color: 'amber', 
                text: dict.features.risk.desc,
                decoration: (
                  <div className="absolute -bottom-2 -right-2 w-32 h-20 opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none">
                    <svg width="100%" height="100%" viewBox="0 0 100 40">
                      <path d="M0,35 L20,30 L40,32 L60,10 L80,15 L100,5" fill="none" stroke="currentColor" strokeWidth="4" className="text-amber-600" />
                    </svg>
                  </div>
                )
              },
            ].map((item, i) => (
              <motion.div key={i} whileHover={{ y: -10 }} className="bg-white border border-slate-100 rounded-[2rem] p-8 flex flex-col justify-between group hover:shadow-xl transition-all relative overflow-hidden">
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-slate-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className={`w-14 h-14 rounded-2xl bg-${item.color}-50 flex items-center justify-center text-${item.color}-500 mb-6 relative z-10`}><item.icon size={28} /></div>
                <div className="space-y-2 relative z-10 mb-12">
                  <h3 className="text-2xl font-black text-slate-900">{item.title}</h3>
                  <p className="text-slate-500 text-xs font-medium leading-relaxed">{item.text}</p>
                </div>
                {item.decoration}
              </motion.div>
            ))}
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
                  <th className="p-6 text-[10px] font-black uppercase tracking-[0.4em] text-emerald-600 bg-emerald-500/5 text-center">{dict.comparison.vfpilot}</th>
                  <th className="p-6 text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 text-center">{dict.comparison.others}</th>
                </tr>
              </thead>
              <tbody className="text-sm font-bold text-slate-600">
                {dict.comparison.rows.map((row, i) => (
                  <tr key={i} className="border-b border-slate-50 hover:bg-slate-50/30 transition-colors">
                    <td className="p-6 text-slate-900 font-black">{row.name}</td>
                    <td className="p-6 bg-emerald-500/5 text-center"><div className="flex justify-center"><Check className="text-emerald-500" size={20} strokeWidth={4} /></div></td>
                    <td className="p-6 text-center text-slate-300">{typeof row.o === 'string' ? row.o : <Minus size={20} className="mx-auto" />}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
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
            <motion.div whileHover={{ scale: 1.05 }} className="bg-slate-900 rounded-[4rem] p-14 flex flex-col relative group shadow-2xl border-2 border-emerald-500/30">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 px-8 py-3 bg-emerald-500 rounded-full text-[10px] font-black uppercase tracking-widest text-black shadow-xl shadow-emerald-500/30">Recommended</div>
              <div className="space-y-10 flex-1 relative z-10 text-white">
                <div className="space-y-2">
                  <div className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.3em]">{dict.pricing.pro.badge}</div>
                  <h3 className="text-4xl font-black">{dict.pricing.pro.name}</h3>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-6xl font-black">{dict.pricing.pro.price}</span>
                  <span className="text-lg text-slate-500 font-bold">{dict.pricing.pro.period}</span>
                </div>
                <ul className="space-y-5">
                  {dict.pricing.pro.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-4 text-sm font-bold text-slate-300"><Check size={14} className="text-emerald-500" /> {feat}</li>
                  ))}
                </ul>
              </div>
              <Link href="/register" className="mt-12 w-full py-6 bg-emerald-500 text-black font-black text-sm uppercase tracking-widest rounded-[2rem] text-center">{dict.pricing.pro.cta}</Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-48 px-6">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} className="max-w-5xl mx-auto bg-slate-900 rounded-[5rem] p-24 text-center relative overflow-hidden shadow-2xl shadow-slate-900/30">
          <div className="relative z-10 space-y-12">
            <div className="space-y-6">
              <h2 className="text-5xl md:text-7xl font-black text-white tracking-tight leading-tight">{dict.cta.title} <span className="text-emerald-500 italic">{dict.cta.title_accent}</span></h2>
              <p className="text-slate-400 text-xl max-w-2xl mx-auto font-medium">{dict.cta.subtitle}</p>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <Link href="/register" className="group px-16 py-8 bg-emerald-500 text-black font-black text-sm uppercase tracking-[0.2em] rounded-3xl shadow-2xl shadow-emerald-500/40 flex items-center gap-4">{dict.cta.button} <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" /></Link>
              <div className="text-slate-500 text-xs font-black uppercase tracking-[0.3em]">{dict.cta.no_card}</div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
