'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { getPrice } from '@/lib/price-api'
import TagSelector from '@/components/journal/TagSelector'
import ConfidenceSelector from '@/components/journal/ConfidenceSelector'
import JournalChecklist from '@/components/journal/JournalChecklist'
import XPResultModal from '@/components/journal/XPResultModal'
import { XP_REWARDS, awardXP, getJournalQuality, MIN_JOURNAL_CHARS } from '@/lib/gamification'
import { useMockUser } from '@/components/dev-mode'
import { ChevronLeft, Info, Sparkles, Target, Brain, Activity, PenLine, Smile } from 'lucide-react'
import EmotionSelector from '@/components/journal/EmotionSelector'
import Link from 'next/link'

type JournalType = 'pre_trade' | 'post_trade' | 'daily'
type Emotion = '😤' | '😰' | '😐' | '😊' | '😎' | '🔥'
type Direction = 'LONG' | 'SHORT'
type PlanFollowed = 'yes' | 'partial' | 'no'
type TradeResult = 'win' | 'loss' | 'be'

const EMOTIONS: Emotion[] = ['😤', '😰', '😐', '😊', '😎', '🔥']

const SETUP_TAGS = ['Breakout', 'Pullback', 'Reversal', 'Trend Following', 'Mean Reversion', 'News Trade', 'Scalp', 'Gap Fill']
const MISTAKE_TAGS = ['FOMO', 'Revenge Trade', 'Overtrade', 'Too Tight SL', 'Moved SL to BE', 'Early Exit', 'Chasing Price', 'Large Size']
const SYMBOLS = ['BTCUSDT', 'ETHUSDT', 'BNBUSDT', 'SOLUSDT', 'XRPUSDT', 'XAUUSDT', 'EURUSD', 'USDJPY', 'GBPUSD', 'AUDUSD']

const DEFAULT_RULES = [
  { id: 'trend', text: 'Phù hợp với xu hướng khung lớn (HTF)', completed: false },
  { id: 'level', text: 'Giá đang ở vùng Supply/Demand quan trọng', completed: false },
  { id: 'signal', text: 'Có nến xác nhận hoặc tín hiệu từ Indicator', completed: false },
  { id: 'risk', text: 'Rủi ro tối đa 1-2% tài khoản', completed: false },
]

export default function WriteJournalPage() {
  const router = useRouter()
  const user = useMockUser()
  const [journalType, setJournalType] = useState<JournalType>('pre_trade')
  const [submitting, setSubmitting] = useState(false)
  const [showXPModal, setShowXPModal] = useState(false)
  const [xpAwarded, setXpAwarded] = useState(0)

  // Pre-trade fields
  const [thesis, setThesis] = useState('')
  const [invalidation, setInvalidation] = useState('')
  const [emotion, setEmotion] = useState<Emotion | ''>('')
  const [confidence, setConfidence] = useState(3)
  const [setupTags, setSetupTags] = useState<string[]>([])
  const [rules, setRules] = useState(DEFAULT_RULES)
  const [fitsRules, setFitsRules] = useState<'yes' | 'no'>('yes')
  const [symbol, setSymbol] = useState('BTCUSDT')
  const [direction, setDirection] = useState<Direction>('LONG')
  const [entryPrice, setEntryPrice] = useState('')
  const [slPrice, setSlPrice] = useState('')
  const [tpPrice, setTpPrice] = useState('')

  // Post-trade fields
  const [result, setResult] = useState<TradeResult | ''>('')
  const [closePrice, setClosePrice] = useState('')
  const [actualRR, setActualRR] = useState('')
  const [planFollowed, setPlanFollowed] = useState<PlanFollowed | ''>('')
  const [mistakeTags, setMistakeTags] = useState<string[]>([])
  const [wentWell, setWentWell] = useState('')
  const [wouldChange, setWouldChange] = useState('')
  const [lesson, setLesson] = useState('')
  const [pnl, setPnl] = useState('')
  const [exitReason, setExitReason] = useState('')
  const [chartUrl, setChartUrl] = useState('')
  const [autoRR, setAutoRR] = useState<number | null>(null)
  const [postEmotion, setPostEmotion] = useState<Emotion | ''>('')
  const [openTrades, setOpenTrades] = useState<any[]>([])
  const [selectedTradeId, setSelectedTradeId] = useState<string | null>(null)

  // Daily review fields
  const [markets, setMarkets] = useState('')
  const [setups, setSetups] = useState('')
  const [tradesVsMissed, setTradesVsMissed] = useState('')
  const [mood, setMood] = useState('')
  const [tomorrowFocus, setTomorrowFocus] = useState('')

  // Fetch live price for a field
  const fetchTickerPrice = async (field: 'entry' | 'sl' | 'tp' | 'close') => {
    try {
      const data = await getPrice(symbol)
      const price = data.price.toString()
      if (field === 'entry') setEntryPrice(price)
      else if (field === 'sl') setSlPrice(price)
      else if (field === 'tp') setTpPrice(price)
      else if (field === 'close') setClosePrice(price)
    } catch {
      // Price fetch failed silently
    }
  }

  // Calculate R:R
  const calcRR = () => {
    const entry = parseFloat(entryPrice)
    const sl = parseFloat(slPrice)
    const tp = parseFloat(tpPrice)
    if (!entry || !sl || !tp || entry === sl) return null
    const risk = Math.abs(entry - sl)
    const reward = Math.abs(tp - entry)
    return (reward / risk).toFixed(2)
  }

  const rr = calcRR()
  const rrRatio = rr ? parseFloat(rr) : 0

  const handleSubmit = async () => {
    setSubmitting(true)
    try {
      let content: Record<string, any> = {}
      let awardedAmount = 0

      if (journalType === 'pre_trade') {
        content = {
          thesis, invalidation, emotion, confidence, setup_tags: setupTags, fits_rules: fitsRules,
          symbol, direction, entry_price: entryPrice, sl_price: slPrice, tp_price: tpPrice,
          rr: rr,
        }
        awardedAmount = XP_REWARDS.JOURNAL_PRE
      } else if (journalType === 'post_trade') {
        content = {
          symbol, direction, entry_price: entryPrice, sl_price: slPrice, tp_price: tpPrice,
          result, close_price: closePrice, actual_rr: actualRR,
          plan_followed: planFollowed, mistake_tags: mistakeTags, went_well: wentWell, would_change: wouldChange, lesson,
          emotion: postEmotion,
        }
        awardedAmount = XP_REWARDS.JOURNAL_POST
      } else {
        content = {
          markets, setups, trades_vs_missed: tradesVsMissed, mood, tomorrow_focus: tomorrowFocus,
        }
        awardedAmount = XP_REWARDS.JOURNAL_DAILY
      }

      // Quality Check Lock
      const allText = Object.values(content)
        .filter(v => typeof v === 'string')
        .join(' ')
      
      const quality = getJournalQuality(allText)
      
      if (!quality.isEligible) {
        awardedAmount = 0
      }

      // Mock DB save delay
      await new Promise(resolve => setTimeout(resolve, 800))
      
      console.log('Journal saved:', { type: journalType, content })
      
      setXpAwarded(awardedAmount)
      setShowXPModal(true)
    } catch {
      setSubmitting(false)
    }
  }

  // Load open trades for Post-Trade analysis
  useEffect(() => {
    // In a real app, this would be an API call
    // For now, we use MOCK_JOURNALS filtered for pre_trade without matching post_trade
    const mockJournals = [
      { id: 'j1', symbol: 'BTCUSDT', type: 'pre_trade', entry: '42500', sl: '41400', tp: '44500', direction: 'LONG', createdAt: '2024-04-20T08:30:00Z', thesis: 'BTC test support tại $42,500' },
      { id: 'j3', symbol: 'ETHUSDT', type: 'pre_trade', entry: '2280', sl: '2320', tp: '2150', direction: 'SHORT', createdAt: '2024-04-20T15:30:00Z', thesis: 'ETH reject tại resistance $2,280' },
      { id: 'j7', symbol: 'SOLUSDT', type: 'pre_trade', entry: '145.5', sl: '138', tp: '165', direction: 'LONG', createdAt: '2024-04-18T09:00:00Z', thesis: 'SOL break out of consolidation' },
    ]
    setOpenTrades(mockJournals)
  }, [])

  const handleSelectOpenTrade = (trade: any) => {
    setSelectedTradeId(trade.id)
    setSymbol(trade.symbol)
    setDirection(trade.direction)
    setEntryPrice(trade.entry)
    setSlPrice(trade.sl)
    setTpPrice(trade.tp)
    setThesis(trade.thesis || '')
    // Switch to post_trade form if not already there (though this is called from post_trade tab)
  }

  // Auto-calculate RR
  useEffect(() => {
    if (entryPrice && slPrice && closePrice) {
      const entry = parseFloat(entryPrice)
      const sl = parseFloat(slPrice)
      const exit = parseFloat(closePrice)
      if (!isNaN(entry) && !isNaN(sl) && !isNaN(exit)) {
        const risk = Math.abs(entry - sl)
        const reward = direction === 'LONG' ? exit - entry : entry - exit
        if (risk > 0) {
          const rr = parseFloat((reward / risk).toFixed(2))
          setAutoRR(rr)
          setActualRR(rr.toString())
        }
      }
    }
  }, [entryPrice, slPrice, closePrice, direction])

  const toggleRule = (id: string) => {
    setRules(prev => prev.map(r => r.id === id ? { ...r, completed: !r.completed } : r))
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 space-y-12 bg-white min-h-screen">
      {/* Header with Back Button */}
      <div className="flex items-center justify-between">
        <Link href="/journal" className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors group">
          <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-slate-100">
            <ChevronLeft size={16} />
          </div>
          <span className="text-xs font-bold uppercase tracking-widest">Back to Hub</span>
        </Link>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 border border-blue-100">
          <Sparkles size={14} className="animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-widest">Protocol V2.0 Active</span>
        </div>
      </div>

      <div className="space-y-4">
        <h1 className="text-5xl md:text-6xl j-heading">Operational <span className="text-blue-600">Log</span></h1>
        <p className="text-slate-600 font-medium text-lg">Documenting operational protocols for behavioral analysis.</p>
      </div>

      <div className="grid lg:grid-cols-12 gap-12">
        {/* Sidebar: Navigation & Info */}
        <div className="lg:col-span-4 space-y-6">
          <div className="j-card p-2 bg-slate-50 border-slate-100 space-y-1">
            {([
              ['pre_trade', 'Pre-Trade Log', Target],
              ['post_trade', 'Post-Trade Analysis', Brain],
              ['daily', 'Daily Review', Activity],
            ] as [JournalType, string, any][]).map(([type, label, Icon]) => (
              <button
                key={type}
                onClick={() => setJournalType(type)}
                className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all ${
                  journalType === type 
                    ? 'bg-white text-slate-900 shadow-lg shadow-slate-200 border-slate-200' 
                    : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon size={18} className={journalType === type ? 'text-blue-600' : 'text-slate-400'} />
                {label}
              </button>
            ))}
          </div>

          <div className="j-card p-6 bg-blue-50/30 border-blue-100/50">
            <h4 className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Info size={14} />
              Journaling Protocol
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              A full Pre-Post trade cycle synchronized to the database awards <span className="text-blue-600 font-bold">40 XP</span>.
            </p>
            <div className="pt-4 mt-4 border-t border-emerald-100/50 space-y-3">
              <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest">
                <span className="text-slate-400">Data Density</span>
                <span className={getJournalQuality([thesis, invalidation, lesson, wentWell, wouldChange, markets, tomorrowFocus].join(' ')).isEligible ? 'text-blue-600' : 'text-amber-500'}>
                  {getJournalQuality([thesis, invalidation, lesson, wentWell, wouldChange, markets, tomorrowFocus].join(' ')).percent}% towards XP
                </span>
              </div>
              <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${getJournalQuality([thesis, invalidation, lesson, wentWell, wouldChange, markets, tomorrowFocus].join(' ')).percent}%` }}
                  className={`h-full transition-all duration-500 ${getJournalQuality([thesis, invalidation, lesson, wentWell, wouldChange, markets, tomorrowFocus].join(' ')).isEligible ? 'bg-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.3)]' : 'bg-amber-400'}`}
                />
              </div>
              {!getJournalQuality([thesis, invalidation, lesson, wentWell, wouldChange, markets, tomorrowFocus].join(' ')).isEligible && (
                <p className="text-[9px] text-slate-400 font-medium leading-tight">Write at least {MIN_JOURNAL_CHARS} characters of analysis to unlock XP rewards.</p>
              )}
            </div>
          </div>
        </div>

        {/* Main Form Area */}
        <div className="lg:col-span-8 space-y-10">
          {/* Pre-Trade Form */}
          {journalType === 'pre_trade' && (
            <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="grid md:grid-cols-2 gap-8">
                <EmotionSelector label="Tâm trạng trước lệnh" value={emotion} onChange={setEmotion} />
                <ConfidenceSelector value={confidence} onChange={setConfidence} />
              </div>
              
              <TagSelector 
                label="Setup Type" 
                placeholder="Chọn setup của bạn..." 
                options={SETUP_TAGS} 
                selected={setupTags} 
                onChange={setSetupTags}
                color="blue"
              />

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Luận điểm giao dịch (Thesis)</label>
                  <textarea
                    value={thesis}
                    onChange={e => setThesis(e.target.value)}
                    placeholder="Enter strategic rationale..."
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:bg-white focus:border-transparent transition-all resize-none h-32 text-sm font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Điểm vô hiệu (Invalidation)</label>
                  <textarea
                    value={invalidation}
                    onChange={e => setInvalidation(e.target.value)}
                    placeholder="Define failure conditions..."
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:bg-white focus:border-transparent transition-all resize-none h-32 text-sm font-medium"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Phù hợp hệ thống?</label>
                <div className="flex gap-3">
                  {(['yes', 'no'] as const).map(v => (
                    <button
                      key={v}
                      onClick={() => setFitsRules(v)}
                      className={`px-8 py-3 rounded-2xl text-sm font-black transition-all ${
                        fitsRules === v 
                          ? 'bg-slate-900 text-white shadow-lg' 
                          : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                      }`}
                    >
                      {v === 'yes' ? '✓ CÓ, ĐÚNG RULE' : '✗ KHÔNG, BREAK RULE'}
                    </button>
                  ))}
                </div>
              </div>

              <JournalChecklist rules={rules} onToggle={toggleRule} />

              <div className="j-card p-8 bg-slate-50 border-slate-100 space-y-6">
                <h3 className="text-xs j-heading uppercase tracking-[0.2em] text-slate-600 mb-6">Trade Configuration</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Symbol</label>
                    <select
                      value={symbol}
                      onChange={e => setSymbol(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 text-sm font-bold shadow-sm"
                    >
                      {SYMBOLS.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Direction</label>
                    <div className="flex p-1 bg-white rounded-xl border border-slate-200 shadow-sm">
                      {(['LONG', 'SHORT'] as Direction[]).map(d => (
                        <button
                          key={d}
                          onClick={() => setDirection(d)}
                          className={`flex-1 px-4 py-2 rounded-lg text-xs font-black transition-all ${
                            direction === d
                              ? d === 'LONG' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'bg-red-500 text-white shadow-lg shadow-red-500/20'
                              : 'text-slate-400 hover:text-slate-600'
                          }`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'Entry', value: entryPrice, setter: setEntryPrice, field: 'entry' as const },
                    { label: 'Stop Loss', value: slPrice, setter: setSlPrice, field: 'sl' as const },
                    { label: 'Take Profit', value: tpPrice, setter: setTpPrice, field: 'tp' as const },
                  ].map(({ label, value, setter, field }) => (
                    <div key={field} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{label}</label>
                        <button onClick={() => fetchTickerPrice(field)} className="text-[9px] font-black text-blue-600 uppercase tracking-widest hover:underline">Live Sync</button>
                      </div>
                      <input
                        type="number"
                        step="any"
                        value={value}
                        onChange={e => setter(e.target.value)}
                        placeholder="0.00"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 text-sm font-bold shadow-sm focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all"
                      />
                    </div>
                  ))}
                </div>

                {rr && (
                  <div className="pt-4 space-y-3">
                    <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.2em]">
                      <span className="text-slate-400">Planned Reward/Risk</span>
                      <span className={rrRatio >= 2 ? 'text-blue-600' : rrRatio >= 1 ? 'text-amber-500' : 'text-red-500'}>
                        {rr}R Multiplier
                      </span>
                    </div>
                    <div className="h-2 rounded-full overflow-hidden bg-slate-200 flex">
                      <div className="bg-red-500 h-full transition-all duration-700" style={{ width: `${100 / (1 + rrRatio)}%` }} />
                      <div className="bg-blue-600 h-full transition-all duration-700 shadow-[0_0_15px_rgba(37,99,235,0.3)]" style={{ width: `${(rrRatio * 100) / (1 + rrRatio)}%` }} />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Post-Trade Form */}
          {journalType === 'post_trade' && (
            <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
              {/* Open Trades Selector */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Connect with Pre-Trade Log</label>
                  <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-md">{openTrades.length} ACTIVE SEQUENCES</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {openTrades.map(trade => (
                    <button
                      key={trade.id}
                      onClick={() => handleSelectOpenTrade(trade)}
                      className={`text-left p-4 rounded-2xl border transition-all hover:shadow-md ${
                        selectedTradeId === trade.id 
                          ? 'bg-slate-900 border-slate-900 text-white' 
                          : 'bg-white border-slate-100 text-slate-600 hover:border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-black">{trade.symbol}</span>
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded ${
                          trade.direction === 'LONG' 
                            ? (selectedTradeId === trade.id ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-50 text-blue-600')
                            : (selectedTradeId === trade.id ? 'bg-red-500/20 text-red-400' : 'bg-red-50 text-red-600')
                        }`}>
                          {trade.direction}
                        </span>
                      </div>
                      <div className="text-[10px] opacity-70 mb-1">Entry: {trade.entry}</div>
                      <div className="text-[10px] opacity-50 line-clamp-1">{trade.thesis}</div>
                    </button>
                  ))}
                </div>
                {selectedTradeId && (
                  <button 
                    onClick={() => {
                      setSelectedTradeId(null)
                      // Optional: Reset form? Probably not, user might want to keep the data
                    }}
                    className="text-[10px] font-bold text-slate-400 hover:text-red-500 underline underline-offset-4"
                  >
                    Disconnect and start blank
                  </button>
                )}
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Trade Result</label>
                <div className="grid grid-cols-3 gap-3">
                  {([
                    ['win', 'POSITIVE', 'text-blue-600 bg-blue-50 border-blue-200'],
                    ['loss', 'LOSS', 'text-red-500 bg-red-50 border-red-200'],
                    ['be', 'BREAKEVEN', 'text-slate-600 bg-slate-50 border-slate-200'],
                  ] as [TradeResult, string, string][]).map(([val, label, activeClass]) => (
                    <button
                      key={val}
                      onClick={() => setResult(val)}
                      className={`px-6 py-4 rounded-2xl text-xs font-black transition-all border ${
                        result === val ? `${activeClass} shadow-lg -translate-y-1` : 'bg-white text-slate-400 border-slate-100 hover:border-slate-300'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <TagSelector 
                label="Mistake Identification" 
                placeholder="Chọn lỗi mắc phải (nếu có)..." 
                options={MISTAKE_TAGS} 
                selected={mistakeTags} 
                onChange={setMistakeTags}
                color="red"
              />

              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Exit Price</label>
                    <button onClick={() => fetchTickerPrice('close')} className="text-[9px] font-black text-blue-600 uppercase tracking-widest">Sync</button>
                  </div>
                  <input type="number" step="any" value={closePrice} onChange={e => setClosePrice(e.target.value)} placeholder="0.00" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 text-slate-900 text-sm font-bold focus:ring-2 focus:ring-emerald-400" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">PnL ($)</label>
                  <input type="number" step="any" value={pnl} onChange={e => setPnl(e.target.value)} placeholder="0.00" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 text-slate-900 text-sm font-bold focus:ring-2 focus:ring-emerald-400" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Actual RR {autoRR !== null && <span className="text-blue-600">(Sync)</span>}</label>
                  <input type="text" value={actualRR} onChange={e => setActualRR(e.target.value)} placeholder="e.g. 2.5" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 text-slate-900 text-sm font-bold focus:ring-2 focus:ring-emerald-400" />
                </div>
              </div>

              <div className="space-y-4">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Chart Screenshot</label>
                <div className="border-2 border-dashed border-slate-200 rounded-3xl p-8 text-center bg-slate-50/50 hover:bg-slate-50 transition-all cursor-pointer group">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm group-hover:scale-110 transition-transform">
                    <Smile className="w-6 h-6 text-slate-400" />
                  </div>
                  <p className="text-sm font-bold text-slate-500">Kéo thả hoặc paste chart vào đây</p>
                  <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest">Hỗ trợ PNG, JPG, Clipboard</p>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Plan Adherence</label>
                <div className="grid grid-cols-3 gap-3">
                  {([
                    ['yes', 'FULL COMPLIANCE', 'text-blue-600 bg-blue-50 border-blue-200'],
                    ['partial', 'PARTIAL COMPLIANCE', 'text-amber-600 bg-amber-50 border-amber-200'],
                    ['no', 'NON-COMPLIANT', 'text-red-600 bg-red-50 border-red-200'],
                  ] as [PlanFollowed, string, string][]).map(([val, label, activeClass]) => (
                    <button
                      key={val}
                      onClick={() => setPlanFollowed(val)}
                      className={`px-4 py-4 rounded-2xl text-[10px] font-black transition-all border ${
                        planFollowed === val ? `${activeClass} shadow-md` : 'bg-white text-slate-400 border-slate-100 hover:border-slate-300'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">What went well?</label>
                  <textarea value={wentWell} onChange={e => setWentWell(e.target.value)} placeholder="Điều gì đã đi đúng?" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 text-slate-900 text-sm font-medium h-24" />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">What would you change?</label>
                  <textarea value={wouldChange} onChange={e => setWouldChange(e.target.value)} placeholder="Bạn sẽ thay đổi điều gì?" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 text-slate-900 text-sm font-medium h-24" />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Lý do đóng lệnh (Exit Reason)</label>
                  <textarea value={exitReason} onChange={e => setExitReason(e.target.value)} placeholder="Tại sao bạn chốt lệnh ở đây?" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 text-slate-900 text-sm font-medium h-24" />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Critical Lesson Learned</label>
                  <textarea value={lesson} onChange={e => setLesson(e.target.value)} placeholder="Extract key insight..." className="w-full px-6 py-4 rounded-2xl bg-blue-50/20 border border-blue-100/50 text-slate-900 text-sm font-medium h-24" />
                </div>
              </div>

              <EmotionSelector label="Tâm trạng sau lệnh" value={postEmotion} onChange={setPostEmotion} />
            </div>
          )}

          {/* Daily Review Form */}
          {journalType === 'daily' && (
            <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
              <EmotionSelector label="Tâm trạng của ngày" value={emotion} onChange={setEmotion} />
              
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Market Observation</label>
                <textarea value={markets} onChange={e => setMarkets(e.target.value)} placeholder="Thị trường hôm nay thế nào?" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 text-slate-900 text-sm font-medium h-32" />
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Setups Observed</label>
                  <textarea value={setups} onChange={e => setSetups(e.target.value)} placeholder="Các setup đáng chú ý..." className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 text-slate-900 text-sm font-medium h-24" />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Trades vs Missed Opportunities</label>
                  <textarea value={tradesVsMissed} onChange={e => setTradesVsMissed(e.target.value)} placeholder="Giao dịch vs Cơ hội bỏ lỡ..." className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 text-slate-900 text-sm font-medium h-24" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Tomorrow's Tactical Focus</label>
                <textarea value={tomorrowFocus} onChange={e => setTomorrowFocus(e.target.value)} placeholder="Kế hoạch cho ngày mai..." className="w-full px-6 py-4 rounded-2xl bg-blue-50/20 border border-blue-100/50 text-slate-900 text-sm font-medium h-32" />
              </div>
            </div>
          )}

          {/* Submission Area */}
          <div className="pt-8 border-t border-slate-100">
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="w-full py-5 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-3xl transition-all shadow-2xl shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 uppercase tracking-widest active:scale-95"
            >
              {submitting ? (
                <>
                  <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Saving to Mission Control...</span>
                </>
              ) : (
                <>
                  <PenLine size={20} />
                  <span>Secure Journal Log</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <XPResultModal 
        isOpen={showXPModal} 
        onClose={() => {
          setShowXPModal(false)
          router.push('/journal')
        }}
        xpAwarded={xpAwarded}
        type={journalType}
        newTotalXP={user.xp + xpAwarded}
      />
    </div>
  )
}
