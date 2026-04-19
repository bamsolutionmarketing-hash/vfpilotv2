'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { getPrice } from '@/lib/price-api'

type JournalType = 'pre_trade' | 'post_trade' | 'daily'
type Emotion = '😤' | '😰' | '😐' | '😊' | '😎' | '🔥'
type Direction = 'LONG' | 'SHORT'
type PlanFollowed = 'yes' | 'partial' | 'no'
type TradeResult = 'win' | 'loss' | 'be'

const EMOTIONS: Emotion[] = ['😤', '😰', '😐', '😊', '😎', '🔥']

const SYMBOLS = ['BTCUSDT', 'ETHUSDT', 'BNBUSDT', 'SOLUSDT', 'XRPUSDT', 'XAUUSDT', 'EURUSD', 'USDJPY', 'GBPUSD', 'AUDUSD']

export default function WriteJournalPage() {
  const router = useRouter()
  const [journalType, setJournalType] = useState<JournalType>('pre_trade')
  const [submitting, setSubmitting] = useState(false)

  // Pre-trade fields
  const [thesis, setThesis] = useState('')
  const [invalidation, setInvalidation] = useState('')
  const [emotion, setEmotion] = useState<Emotion | ''>('')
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
  const [wentWell, setWentWell] = useState('')
  const [wouldChange, setWouldChange] = useState('')
  const [lesson, setLesson] = useState('')
  const [postEmotion, setPostEmotion] = useState<Emotion | ''>('')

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

      if (journalType === 'pre_trade') {
        content = {
          thesis, invalidation, emotion, fits_rules: fitsRules,
          symbol, direction, entry_price: entryPrice, sl_price: slPrice, tp_price: tpPrice,
          rr: rr,
        }
      } else if (journalType === 'post_trade') {
        content = {
          symbol, direction, entry_price: entryPrice, sl_price: slPrice, tp_price: tpPrice,
          result, close_price: closePrice, actual_rr: actualRR,
          plan_followed: planFollowed, went_well, would_change, lesson,
          emotion: postEmotion,
        }
      } else {
        content = {
          markets, setups, trades_vs_missed: tradesVsMissed, mood, tomorrow_focus,
        }
      }

      // TODO: Insert into DB, award XP, update streak
      console.log('Journal entry:', { type: journalType, content })

      router.push('/journal')
    } catch {
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Viết nhật ký</h1>

      {/* Tab selector */}
      <div className="flex gap-1 bg-surface-800 rounded-xl p-1">
        {([
          ['pre_trade', 'Pre-Trade'],
          ['post_trade', 'Post-Trade'],
          ['daily', 'Daily Review'],
        ] as [JournalType, string][]).map(([type, label]) => (
          <button
            key={type}
            onClick={() => setJournalType(type)}
            className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              journalType === type ? 'bg-emerald-500 text-white' : 'text-surface-400 hover:text-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Pre-Trade Form */}
      {journalType === 'pre_trade' && (
        <div className="space-y-5">
          {/* Emotion selector */}
          <div>
            <label className="block text-sm text-surface-400 mb-2">Cảm xúc hiện tại</label>
            <div className="flex gap-2">
              {EMOTIONS.map(e => (
                <button
                  key={e}
                  onClick={() => setEmotion(e)}
                  className={`w-12 h-12 rounded-xl text-2xl flex items-center justify-center transition-all ${
                    emotion === e ? 'bg-emerald-500/20 ring-2 ring-emerald-400 scale-110' : 'bg-surface-800 hover:bg-surface-700'
                  }`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          {/* Thesis */}
          <div>
            <label className="block text-sm text-surface-400 mb-2">Luận điểm giao dịch</label>
            <textarea
              value={thesis}
              onChange={e => setThesis(e.target.value)}
              placeholder="Tại sao bạn muốn vào lệnh này?"
              className="w-full px-4 py-3 rounded-xl bg-surface-800 border border-surface-700 text-white placeholder-surface-500 focus:ring-2 focus:ring-emerald-400 focus:border-transparent resize-none h-24"
            />
          </div>

          {/* Invalidation */}
          <div>
            <label className="block text-sm text-surface-400 mb-2">Điểm vô hiệu</label>
            <textarea
              value={invalidation}
              onChange={e => setInvalidation(e.target.value)}
              placeholder="Điều gì sẽ làm luận điểm của bạn sai?"
              className="w-full px-4 py-3 rounded-xl bg-surface-800 border border-surface-700 text-white placeholder-surface-500 focus:ring-2 focus:ring-emerald-400 focus:border-transparent resize-none h-20"
            />
          </div>

          {/* Fits rules */}
          <div>
            <label className="block text-sm text-surface-400 mb-2">Phù hợp với quy tắc?</label>
            <div className="flex gap-3">
              {(['yes', 'no'] as const).map(v => (
                <button
                  key={v}
                  onClick={() => setFitsRules(v)}
                  className={`px-5 py-2 rounded-xl text-sm font-medium transition-colors ${
                    fitsRules === v ? 'bg-emerald-500 text-white' : 'bg-surface-800 text-surface-400 hover:text-white'
                  }`}
                >
                  {v === 'yes' ? '✓ Có' : '✗ Không'}
                </button>
              ))}
            </div>
          </div>

          {/* Trade Setup */}
          <div className="glass rounded-2xl p-5 space-y-4">
            <h3 className="font-semibold">Thiết lập giao dịch</h3>

            {/* Symbol + Direction */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-surface-400 mb-1">Symbol</label>
                <select
                  value={symbol}
                  onChange={e => setSymbol(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-surface-800 border border-surface-700 text-white text-sm"
                >
                  {SYMBOLS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs text-surface-400 mb-1">Hướng</label>
                <div className="flex gap-2">
                  {(['LONG', 'SHORT'] as Direction[]).map(d => (
                    <button
                      key={d}
                      onClick={() => setDirection(d)}
                      className={`flex-1 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                        direction === d
                          ? d === 'LONG' ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'
                          : 'bg-surface-800 text-surface-400'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Entry / SL / TP */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Entry', value: entryPrice, setter: setEntryPrice, field: 'entry' as const },
                { label: 'Stop Loss', value: slPrice, setter: setSlPrice, field: 'sl' as const },
                { label: 'Take Profit', value: tpPrice, setter: setTpPrice, field: 'tp' as const },
              ].map(({ label, value, setter, field }) => (
                <div key={field}>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs text-surface-400">{label}</label>
                    <button
                      onClick={() => fetchTickerPrice(field)}
                      className="text-[10px] text-emerald-400 hover:text-emerald-300"
                    >
                      Lấy giá ticker
                    </button>
                  </div>
                  <input
                    type="number"
                    step="any"
                    value={value}
                    onChange={e => setter(e.target.value)}
                    placeholder="0.00"
                    className="w-full px-3 py-2 rounded-xl bg-surface-800 border border-surface-700 text-white text-sm placeholder-surface-500 focus:ring-2 focus:ring-emerald-400"
                  />
                </div>
              ))}
            </div>

            {/* R:R display */}
            {rr && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-surface-400">R:R Ratio</span>
                  <span className={`font-bold ${rrRatio >= 2 ? 'text-emerald-400' : rrRatio >= 1 ? 'text-amber-400' : 'text-red-400'}`}>
                    {rr}R
                  </span>
                </div>
                {/* Visual R:R bar */}
                <div className="h-3 rounded-full overflow-hidden bg-surface-800 flex">
                  <div
                    className="bg-red-500/60 h-full"
                    style={{ width: `${100 / (1 + rrRatio)}%` }}
                  />
                  <div
                    className="bg-emerald-500/60 h-full"
                    style={{ width: `${(rrRatio * 100) / (1 + rrRatio)}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-surface-500">
                  <span>Risk (SL)</span>
                  <span>Reward (TP)</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Post-Trade Form */}
      {journalType === 'post_trade' && (
        <div className="space-y-5">
          {/* Trade Setup (same fields) */}
          <div className="glass rounded-2xl p-5 space-y-4">
            <h3 className="font-semibold">Chi tiết giao dịch</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-surface-400 mb-1">Symbol</label>
                <select value={symbol} onChange={e => setSymbol(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-surface-800 border border-surface-700 text-white text-sm">
                  {SYMBOLS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs text-surface-400 mb-1">Hướng</label>
                <div className="flex gap-2">
                  {(['LONG', 'SHORT'] as Direction[]).map(d => (
                    <button key={d} onClick={() => setDirection(d)} className={`flex-1 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${direction === d ? (d === 'LONG' ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white') : 'bg-surface-800 text-surface-400'}`}>
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Entry', value: entryPrice, setter: setEntryPrice, field: 'entry' as const },
                { label: 'Stop Loss', value: slPrice, setter: setSlPrice, field: 'sl' as const },
                { label: 'Take Profit', value: tpPrice, setter: setTpPrice, field: 'tp' as const },
              ].map(({ label, value, setter, field }) => (
                <div key={field}>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs text-surface-400">{label}</label>
                    <button onClick={() => fetchTickerPrice(field)} className="text-[10px] text-emerald-400 hover:text-emerald-300">Lấy giá ticker</button>
                  </div>
                  <input type="number" step="any" value={value} onChange={e => setter(e.target.value)} placeholder="0.00" className="w-full px-3 py-2 rounded-xl bg-surface-800 border border-surface-700 text-white text-sm placeholder-surface-500 focus:ring-2 focus:ring-emerald-400" />
                </div>
              ))}
            </div>
          </div>

          {/* Result */}
          <div>
            <label className="block text-sm text-surface-400 mb-2">Kết quả</label>
            <div className="flex gap-3">
              {([
                ['win', 'Win ✓', 'bg-emerald-500'],
                ['loss', 'Loss ✗', 'bg-red-500'],
                ['be', 'BE —', 'bg-surface-600'],
              ] as [TradeResult, string, string][]).map(([val, label, activeClass]) => (
                <button
                  key={val}
                  onClick={() => setResult(val)}
                  className={`flex-1 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    result === val ? `${activeClass} text-white` : 'bg-surface-800 text-surface-400 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Close price + actual R:R */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs text-surface-400">Giá đóng</label>
                <button onClick={() => fetchTickerPrice('close')} className="text-[10px] text-emerald-400">Lấy giá</button>
              </div>
              <input type="number" step="any" value={closePrice} onChange={e => setClosePrice(e.target.value)} placeholder="0.00" className="w-full px-3 py-2 rounded-xl bg-surface-800 border border-surface-700 text-white text-sm placeholder-surface-500 focus:ring-2 focus:ring-emerald-400" />
            </div>
            <div>
              <label className="text-xs text-surface-400 mb-1 block">Actual R:R</label>
              <input type="text" value={actualRR} onChange={e => setActualRR(e.target.value)} placeholder="e.g. 2.5" className="w-full px-3 py-2 rounded-xl bg-surface-800 border border-surface-700 text-white text-sm placeholder-surface-500 focus:ring-2 focus:ring-emerald-400" />
            </div>
          </div>

          {/* Plan followed */}
          <div>
            <label className="block text-sm text-surface-400 mb-2">Theo kế hoạch?</label>
            <div className="flex gap-3">
              {([
                ['yes', '✓ Có', 'bg-emerald-500'],
                ['partial', '~ Một phần', 'bg-amber-500'],
                ['no', '✗ Không', 'bg-red-500'],
              ] as [PlanFollowed, string, string][]).map(([val, label, activeClass]) => (
                <button
                  key={val}
                  onClick={() => setPlanFollowed(val)}
                  className={`flex-1 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    planFollowed === val ? `${activeClass} text-white` : 'bg-surface-800 text-surface-400 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Reflections */}
          <div>
            <label className="block text-sm text-surface-400 mb-2">Đi đúng hướng</label>
            <textarea value={wentWell} onChange={e => setWentWell(e.target.value)} placeholder="Điều gì đã đi đúng?" className="w-full px-4 py-3 rounded-xl bg-surface-800 border border-surface-700 text-white placeholder-surface-500 focus:ring-2 focus:ring-emerald-400 resize-none h-20" />
          </div>
          <div>
            <label className="block text-sm text-surface-400 mb-2">Thay đổi gì?</label>
            <textarea value={wouldChange} onChange={e => setWouldChange(e.target.value)} placeholder="Bạn sẽ làm gì khác?" className="w-full px-4 py-3 rounded-xl bg-surface-800 border border-surface-700 text-white placeholder-surface-500 focus:ring-2 focus:ring-emerald-400 resize-none h-20" />
          </div>
          <div>
            <label className="block text-sm text-surface-400 mb-2">Bài học</label>
            <textarea value={lesson} onChange={e => setLesson(e.target.value)} placeholder="Bài học rút ra từ giao dịch này?" className="w-full px-4 py-3 rounded-xl bg-surface-800 border border-surface-700 text-white placeholder-surface-500 focus:ring-2 focus:ring-emerald-400 resize-none h-20" />
          </div>

          {/* Post-trade emotion */}
          <div>
            <label className="block text-sm text-surface-400 mb-2">Cảm xúc sau giao dịch</label>
            <div className="flex gap-2">
              {EMOTIONS.map(e => (
                <button key={e} onClick={() => setPostEmotion(e)} className={`w-12 h-12 rounded-xl text-2xl flex items-center justify-center transition-all ${postEmotion === e ? 'bg-emerald-500/20 ring-2 ring-emerald-400 scale-110' : 'bg-surface-800 hover:bg-surface-700'}`}>
                  {e}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Daily Review Form */}
      {journalType === 'daily' && (
        <div className="space-y-5">
          <div>
            <label className="block text-sm text-surface-400 mb-2">Tổng quan thị trường</label>
            <textarea value={markets} onChange={e => setMarkets(e.target.value)} placeholder="Thị trường hôm nay diễn biến thế nào?" className="w-full px-4 py-3 rounded-xl bg-surface-800 border border-surface-700 text-white placeholder-surface-500 focus:ring-2 focus:ring-emerald-400 resize-none h-24" />
          </div>
          <div>
            <label className="block text-sm text-surface-400 mb-2">Setups quan sát</label>
            <textarea value={setups} onChange={e => setSetups(e.target.value)} placeholder="Có setup nào đáng chú ý không?" className="w-full px-4 py-3 rounded-xl bg-surface-800 border border-surface-700 text-white placeholder-surface-500 focus:ring-2 focus:ring-emerald-400 resize-none h-20" />
          </div>
          <div>
            <label className="block text-sm text-surface-400 mb-2">Trades vs cơ hội bỏ lỡ</label>
            <textarea value={tradesVsMissed} onChange={e => setTradesVsMissed(e.target.value)} placeholder="Bạn đã giao dịch gì? Bỏ lỡ cơ hội nào?" className="w-full px-4 py-3 rounded-xl bg-surface-800 border border-surface-700 text-white placeholder-surface-500 focus:ring-2 focus:ring-emerald-400 resize-none h-20" />
          </div>
          <div>
            <label className="block text-sm text-surface-400 mb-2">Tâm trạng</label>
            <div className="flex gap-2">
              {EMOTIONS.map(e => (
                <button key={e} onClick={() => setEmotion(e)} className={`w-12 h-12 rounded-xl text-2xl flex items-center justify-center transition-all ${emotion === e ? 'bg-emerald-500/20 ring-2 ring-emerald-400 scale-110' : 'bg-surface-800 hover:bg-surface-700'}`}>
                  {e}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm text-surface-400 mb-2">Ngày mai tập trung vào?</label>
            <textarea value={tomorrowFocus} onChange={e => setTomorrowFocus(e.target.value)} placeholder="Mục tiêu cho ngày mai là gì?" className="w-full px-4 py-3 rounded-xl bg-surface-800 border border-surface-700 text-white placeholder-surface-500 focus:ring-2 focus:ring-emerald-400 resize-none h-20" />
          </div>
        </div>
      )}

      {/* Submit */}
      <button
        onClick={handleSubmit}
        disabled={submitting}
        className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {submitting ? 'Đang lưu...' : 'Lưu nhật ký'}
      </button>
    </div>
  )
}
