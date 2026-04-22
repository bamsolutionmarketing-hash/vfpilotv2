'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Sparkles, BarChart3, Brain, MessageCircle, Lock, ChevronRight, Unlock } from 'lucide-react'
import { evaluateInsights, PRIORITY_CONFIG, getCooldownRemaining, type UserInsightData, type CoachInsight, type DismissedInsight } from '@/lib/coach-insights'
import { useMockUser } from '@/components/dev-mode'
import { calculateProgress } from '@/lib/mock-users'

type CoachTab = 'insights' | 'chat' | 'review' | 'emotion' | 'quick'

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

// Build user data from mock user
function buildUserData(user: any, dismissed: DismissedInsight[] = []): UserInsightData {
  return {
    journals: user.journalsWritten || 0,
    postTrades: user.postTrades || 0,
    winRate: user.winRate || 0,
    planAdherence: user.planAdherence || 0,
    emotionScore: user.personality?.emotional || 50,
    streak: user.streak || 0,
    habitScore: user.habitStreak ? Math.min(100, user.habitStreak * 5) : 0,
    level: user.level || 1,
    recentEmotions: ['confident', 'calm', 'focused'],
    avgRR: user.avgRR || 1.5,
    daysSinceLastEntry: 0,
    overtradingFlag: false,
    dismissedInsights: dismissed,
  }
}

// Storage key for dismissed insights
const DISMISSED_KEY = 'vfpilot_dismissed_insights'

const QUICK_PROMPTS = [
  'Tôi có đang overtrading không?',
  'Phân tích pattern thua lỗ',
  'Cần cải thiện gì?',
  'Điểm mạnh nhất của tôi?',
  'Có nên thay đổi cách tiếp cận?',
]

export default function CoachPage() {
  const user = useMockUser()
  const progress = calculateProgress(user)
  
  // Load dismissed insights from localStorage
  const [dismissedInsights, setDismissedInsights] = useState<DismissedInsight[]>(() => {
    if (typeof window === 'undefined') return []
    const saved = localStorage.getItem(DISMISSED_KEY)
    return saved ? JSON.parse(saved) : []
  })
  
  // Build user data with dismissed insights
  const userData = buildUserData(user, dismissedInsights)
  
  // Re-evaluate insights whenever dismissed insights change
  const [insights, setInsights] = useState<CoachInsight[]>(() => evaluateInsights(userData))
  
  useEffect(() => {
    setInsights(evaluateInsights(buildUserData(user, dismissedInsights)))
  }, [dismissedInsights, user])
  
  const [tab, setTab] = useState<CoachTab>('insights')
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([])
  const [chatInput, setChatInput] = useState('')
  const [streaming, setStreaming] = useState(false)
  const [streamContent, setStreamContent] = useState('')
  const chatEndRef = useRef<HTMLDivElement>(null)
  
  const userLevel = user.level
  const requiresLevel2 = userLevel < 2

  // Scroll to bottom on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatMessages, streamContent])

  // Save dismissed insights to localStorage
  useEffect(() => {
    localStorage.setItem(DISMISSED_KEY, JSON.stringify(dismissedInsights))
  }, [dismissedInsights])

  const dismissInsight = (id: string) => {
    setDismissedInsights(prev => {
      const existing = prev.find(p => p.id === id)
      if (existing) {
        // Update existing record
        return prev.map(p => p.id === id ? {
          ...p,
          dismissedAt: new Date().toISOString(),
          showCount: p.showCount + 1
        } : p)
      }
      // Add new record
      return [...prev, {
        id,
        dismissedAt: new Date().toISOString(),
        showCount: 1
      }]
    })
  }

  const sendChat = async (message?: string) => {
    const text = message || chatInput.trim()
    if (!text || streaming) return

    setChatMessages(prev => [...prev, { role: 'user', content: text }])
    setChatInput('')
    setStreaming(true)
    setStreamContent('')

    try {
      const res = await fetch('/api/ai/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...chatMessages, { role: 'user', content: text }],
          mode: 'chat',
          stream: true,
          userContext: userData,
        }),
      })

      if (!res.ok) {
        setStreamContent('Lỗi kết nối AI. Vui lòng thử lại.')
        return
      }

      const reader = res.body?.getReader()
      if (!reader) return

      const decoder = new TextDecoder()
      let fullContent = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        const chunk = decoder.decode(value, { stream: true })
        fullContent += chunk
        setStreamContent(fullContent)
      }

      setChatMessages(prev => [...prev, { role: 'assistant', content: fullContent }])
      setStreamContent('')
    } catch {
      setStreamContent('Lỗi kết nối. Vui lòng thử lại.')
    } finally {
      setStreaming(false)
    }
  }

  const generateReview = async () => {
    setStreaming(true)
    setStreamContent('')

    try {
      const res = await fetch('/api/ai/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [{ role: 'user', content: 'Tạo weekly review cho tôi' }],
          mode: 'weekly_review',
          stream: true,
          userContext: userData,
        }),
      })

      const reader = res.body?.getReader()
      if (!reader) return

      const decoder = new TextDecoder()
      let fullContent = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        fullContent += decoder.decode(value, { stream: true })
        setStreamContent(fullContent)
      }

      setStreamContent(fullContent)
    } catch {
      setStreamContent('Lỗi tạo review. Vui lòng thử lại.')
    } finally {
      setStreaming(false)
    }
  }

  // Level 2 gate
  if (requiresLevel2) {
    return (
      <div className="max-w-xl mx-auto py-20 px-6">
        <div className="bg-white border border-slate-100 rounded-[2.5rem] p-12 text-center shadow-sm">
          <div className="w-24 h-24 bg-slate-50 rounded-[2rem] flex items-center justify-center mx-auto mb-8">
            <Lock size={48} className="text-slate-200" />
          </div>
          <h2 className="text-3xl j-heading text-slate-900 mb-3">Coach Protocol <span className="text-slate-300">Locked</span></h2>
          <p className="text-slate-500 text-sm mb-10 leading-relaxed">
            Your analytical level is insufficient to access the AI Coaching engine. 
            Continue logging your trading missions to synchronize with the neural core.
          </p>
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Clearance Level</span>
              <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Target: LVL 2</span>
            </div>
            <div className="h-2 bg-white rounded-full overflow-hidden border border-slate-100">
              <div 
                className="h-full bg-emerald-500 rounded-full transition-all duration-1000" 
                style={{ width: `${(userLevel / 2) * 100}%` }}
              />
            </div>
            <div className="mt-4 text-[10px] font-bold text-slate-400">
              Current: <span className="text-slate-900">LVL {userLevel}</span> — Need <span className="text-slate-900">{progress.toNextLevel} XP</span> more
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Insights are already filtered by evaluateInsights with smart logic
  const activeInsights = insights

  return (
    <div className="max-w-4xl mx-auto space-y-10 py-10">
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-widest border border-emerald-100">
            Neural Intelligence
          </span>
        </div>
        <h1 className="text-5xl j-heading text-slate-900">
          AI <span className="text-emerald-500">Coach</span>
        </h1>
        <p className="text-slate-500 text-lg font-medium max-w-xl">
          Deep behavioral analysis and strategic guidance powered by your trading data.
        </p>
      </div>

      {/* Tab selector */}
      <div className="bg-white border border-slate-100 rounded-3xl p-2 shadow-sm flex overflow-x-auto gap-1">
        {([
          ['insights', 'INSIGHTS', Sparkles],
          ['chat', 'CONSULT', MessageCircle],
          ['review', 'WEEKLY INTEL', BarChart3],
          ['emotion', 'NEURAL SCAN', Brain],
          ['quick', 'RAPID FIRE', ChevronRight],
        ] as [CoachTab, string, React.ElementType][]).map(([key, label, Icon]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
              tab === key ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Icon size={14} />
            {label}
          </button>
        ))}
      </div>

      {/* Insights Tab */}
      {tab === 'insights' && (
        <div className="space-y-3">
          {activeInsights.length > 0 ? activeInsights.map(insight => {
            const config = PRIORITY_CONFIG[insight.priority]
            const dismissedRecord = dismissedInsights.find(d => d.id === insight.id)
            const cooldownDays = getCooldownRemaining(insight, dismissedInsights)
            const smartConfig = insight.smartConfig
            
            return (
              <div key={insight.id} className={`bg-white rounded-[2rem] p-8 border shadow-sm transition-all hover:shadow-md ${config.color.includes('emerald') ? 'border-emerald-100' : config.color.includes('cyan') ? 'border-blue-100' : 'border-purple-100'}`}>
                <div className="flex items-start gap-6">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${config.color.includes('emerald') ? 'bg-emerald-50' : config.color.includes('cyan') ? 'bg-blue-50' : 'bg-purple-50'}`}>
                    {config.pill}
                  </div>
                  <div className="flex-1 space-y-4">
                    <div>
                      <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Observation Protocol</div>
                      <p className="text-base text-slate-700 font-bold leading-relaxed">{insight.message}</p>
                    </div>
                    
                    {insight.actionLabel && (
                      <a href={insight.actionLink} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 text-white text-[9px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all">
                        {insight.actionLabel} <ChevronRight size={12} />
                      </a>
                    )}

                    {/* Smart config info */}
                    {smartConfig && (
                      <div className="flex items-center gap-4 pt-4 border-t border-slate-50">
                        {smartConfig.maxShowCount && dismissedRecord && (
                          <div className="flex flex-col">
                            <span className="text-[8px] font-black text-slate-300 uppercase tracking-widest">Visibility</span>
                            <span className="text-[10px] font-bold text-slate-500">{dismissedRecord.showCount}/{smartConfig.maxShowCount} Cycles</span>
                          </div>
                        )}
                        {smartConfig.cooldownDays && (
                          <div className="flex flex-col">
                            <span className="text-[8px] font-black text-slate-300 uppercase tracking-widest">Refresh Rate</span>
                            <span className="text-[10px] font-bold text-slate-500">{smartConfig.cooldownDays} Days</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => dismissInsight(insight.id)}
                    className="p-3 rounded-xl hover:bg-slate-50 text-slate-300 hover:text-slate-600 transition-all group"
                    title={cooldownDays ? `Sẽ hiển thị lại sau ${cooldownDays} ngày` : 'Ẩn insight này'}
                  >
                    <ChevronRight size={20} className="group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            )
          }) : (
            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-16 text-center shadow-sm">
              <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Sparkles size={32} className="text-slate-200" />
              </div>
              <h3 className="text-2xl j-heading text-slate-900 mb-2">Neural Scan Complete</h3>
              <p className="text-slate-400 text-sm max-w-xs mx-auto italic">"No immediate tactical deviations detected. Continue mission execution for deeper behavioral profiling."</p>
            </div>
          )}
        </div>
      )}

      {/* Chat Tab */}
      {tab === 'chat' && (
        <div className="flex flex-col h-[60vh]">
          <div className="flex-1 overflow-auto space-y-6 mb-6 pr-2 custom-scrollbar">
            {chatMessages.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center px-10">
                <div className="w-16 h-16 bg-slate-50 rounded-[1.5rem] flex items-center justify-center mb-4">
                  <MessageCircle size={24} className="text-slate-300" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Initiate Consultation</h3>
                <p className="text-xs text-slate-400 leading-relaxed max-w-[240px]">
                  Seek guidance on mission psychology, pattern recognition, or tactical discipline.
                </p>
              </div>
            )}
            {chatMessages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-[1.5rem] px-6 py-4 text-sm font-medium leading-relaxed shadow-sm ${
                  msg.role === 'user'
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-100 text-slate-700'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {streamContent && (
              <div className="flex justify-start">
                <div className="max-w-[85%] rounded-[1.5rem] px-6 py-4 text-sm font-medium leading-relaxed bg-white border border-slate-100 text-slate-700 shadow-sm italic">
                  {streamContent}
                  <span className="inline-block w-1 h-4 bg-emerald-500 animate-pulse ml-1 align-middle" />
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
          <div className="bg-white border border-slate-100 rounded-[2rem] p-3 shadow-sm flex gap-3">
            <input
              type="text"
              value={chatInput}
              onChange={e => setChatInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendChat()}
              placeholder="Query the Coach..."
              disabled={streaming}
              className="flex-1 px-6 py-3.5 rounded-2xl bg-slate-50 border-none text-slate-900 placeholder-slate-300 text-xs font-bold focus:ring-2 focus:ring-emerald-400 disabled:opacity-50 transition-all"
            />
            <button
              onClick={() => sendChat()}
              disabled={streaming || !chatInput.trim()}
              className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center hover:bg-slate-800 transition-all disabled:opacity-50 shadow-lg shadow-slate-100"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      )}

      {/* Weekly Review Tab */}
      {tab === 'review' && (
        <div className="space-y-6">
          {!streamContent && !streaming && (
            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-16 text-center shadow-sm">
              <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <BarChart3 size={40} className="text-slate-200" />
              </div>
              <h3 className="text-3xl j-heading text-slate-900 mb-2">Weekly Mission Intel</h3>
              <p className="text-slate-400 text-sm mb-10 max-w-xs mx-auto">Analyze your tactical performance over the past 7 days to identify efficiency leaks and optimization vectors.</p>
              <button
                onClick={generateReview}
                className="inline-flex items-center gap-3 px-10 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-black text-[10px] uppercase tracking-widest transition-all shadow-xl shadow-slate-100"
              >
                <Sparkles size={16} /> Generate Intelligence Report
              </button>
            </div>
          )}
          {(streamContent || streaming) && (
            <div className="bg-white border border-slate-100 rounded-[2rem] p-10 shadow-sm animate-in fade-in zoom-in-95 duration-500">
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-50">
                <h3 className="text-[10px] font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                  <BarChart3 size={14} className="text-emerald-500" /> Intelligence Report 
                </h3>
                <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">Protocol 7-Day Sync</span>
              </div>
              <div className="text-sm text-slate-700 font-medium leading-relaxed whitespace-pre-wrap italic bg-slate-50 rounded-2xl p-6 border border-slate-100">
                {streamContent}
                {streaming && <span className="inline-block w-1 h-4 bg-emerald-500 animate-pulse ml-1 align-middle" />}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Emotion Analysis Tab */}
      {tab === 'emotion' && (
        <div className="bg-white border border-slate-100 rounded-[2.5rem] p-16 text-center shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-10 opacity-[0.02]">
            <Brain size={150} />
          </div>
          <div className="relative z-10 space-y-6">
            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Brain size={32} className="text-emerald-500" />
            </div>
            <h3 className="text-2xl j-heading text-slate-900">Psychological Protocol</h3>
            <p className="text-slate-500 text-sm font-medium max-w-xs mx-auto leading-relaxed italic">
              AI-driven scan of your emotional data points to detect FOMO, Tilt, and operational fatigue.
            </p>
            <button
              onClick={async () => {
                setStreaming(true)
                setStreamContent('')
                try {
                  const res = await fetch('/api/ai/coach', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      messages: [{ role: 'user', content: 'Phân tích cảm xúc trading của tôi' }],
                      mode: 'emotion_analysis',
                      stream: true,
                      userContext: userData,
                    }),
                  })
                  const reader = res.body?.getReader()
                  if (!reader) return
                  const decoder = new TextDecoder()
                  let content = ''
                  while (true) {
                    const { done, value } = await reader.read()
                    if (done) break
                    content += decoder.decode(value, { stream: true })
                    setStreamContent(content)
                  }
                } catch {
                  setStreamContent('Analysis failed. Protocol error.')
                } finally {
                  setStreaming(false)
                }
              }}
              disabled={streaming}
              className="inline-flex items-center gap-3 px-10 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-black text-[10px] uppercase tracking-widest transition-all shadow-xl shadow-slate-100 disabled:opacity-50"
            >
              {streaming ? 'ANALYZING NEURAL DATA...' : 'INITIATE EMOTION SCAN'}
            </button>
            {streamContent && (
              <div className="mt-10 text-left text-sm text-slate-700 italic bg-slate-50 rounded-2xl p-6 border border-slate-100 animate-in fade-in slide-in-from-top-4">
                {streamContent}
                {streaming && <span className="animate-pulse ml-1 text-emerald-500">▌</span>}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Quick Ask Tab */}
      {tab === 'quick' && (
        <div className="grid gap-3">
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest ml-4 mb-2">Rapid Inquiry Protocols</p>
          {QUICK_PROMPTS.map(prompt => (
            <button
              key={prompt}
              onClick={() => {
                setTab('chat')
                setTimeout(() => sendChat(prompt), 100)
              }}
              className="w-full text-left bg-white border border-slate-100 rounded-2xl p-5 hover:bg-slate-50 hover:border-emerald-200 hover:shadow-md transition-all group"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-700 group-hover:text-emerald-600 transition-colors">{prompt}</span>
                <ChevronRight size={16} className="text-slate-200 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
