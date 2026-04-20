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
      <div className="max-w-2xl mx-auto text-center py-16">
        <div className="glass rounded-3xl p-8 border border-surface-700">
          <Lock size={48} className="mx-auto text-surface-500 mb-4" />
          <h2 className="text-xl font-bold mb-2">AI Coach cần Level 2+</h2>
          <p className="text-surface-400 text-sm mb-6">
            Viết thêm nhật ký để đạt Level 2 và mở khóa AI Coach.
          </p>
          <div className="text-sm text-surface-500">
            Level hiện tại: <span className="text-emerald-400 font-medium">{userLevel}</span> — Cần thêm {progress.toNextLevel} XP
          </div>
        </div>
      </div>
    )
  }

  // Insights are already filtered by evaluateInsights with smart logic
  const activeInsights = insights

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">AI Coach</h1>

      {/* Tab selector */}
      <div className="flex gap-1 bg-surface-800 rounded-xl p-1 overflow-x-auto">
        {([
          ['insights', 'Insights', Sparkles],
          ['chat', 'Chat', MessageCircle],
          ['review', 'Weekly Review', BarChart3],
          ['emotion', 'Emotion', Brain],
          ['quick', 'Quick Ask', ChevronRight],
        ] as [CoachTab, string, React.ElementType][]).map(([key, label, Icon]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              tab === key ? 'bg-emerald-500 text-white' : 'text-surface-400 hover:text-white'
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
              <div key={insight.id} className={`rounded-xl p-4 border ${config.color}`}>
                <div className="flex items-start gap-3">
                  <span className="text-lg">{config.pill}</span>
                  <div className="flex-1">
                    <p className="text-sm text-surface-200">{insight.message}</p>
                    {insight.actionLabel && (
                      <a href={insight.actionLink} className="inline-flex items-center gap-1 mt-2 text-xs text-emerald-400 hover:text-emerald-300">
                        {insight.actionLabel} →
                      </a>
                    )}
                    {/* Smart config info */}
                    {smartConfig && (
                      <div className="flex items-center gap-2 mt-2 text-[10px] text-surface-500">
                        {smartConfig.maxShowCount && dismissedRecord && (
                          <span>Đã hiển thị: {dismissedRecord.showCount}/{smartConfig.maxShowCount}</span>
                        )}
                        {smartConfig.cooldownDays && (
                          <span>• Cooldown: {smartConfig.cooldownDays} ngày</span>
                        )}
                        {smartConfig.resetOnConditionFalse && (
                          <span>• Tự động reset khi đã fix</span>
                        )}
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => dismissInsight(insight.id)}
                    className="text-xs text-surface-500 hover:text-surface-300 shrink-0 px-2 py-1 rounded hover:bg-surface-800"
                    title={cooldownDays ? `Sẽ hiển thị lại sau ${cooldownDays} ngày` : 'Ẩn insight này'}
                  >
                    {cooldownDays ? `${cooldownDays}d` : 'Ẩn'}
                  </button>
                </div>
              </div>
            )
          }) : (
            <div className="glass rounded-xl p-8 text-center text-surface-400 text-sm">
              <p className="mb-2">Không có insight mới.</p>
              <p className="text-xs">Tất cả insights đang trong thời gian cooldown hoặc đã đạt giới hạn hiển thị.</p>
              <p className="text-xs mt-2">Tiếp tục ghi nhật ký để kích hoạt insights mới!</p>
            </div>
          )}
        </div>
      )}

      {/* Chat Tab */}
      {tab === 'chat' && (
        <div className="flex flex-col h-[60vh]">
          <div className="flex-1 overflow-auto space-y-3 mb-3">
            {chatMessages.length === 0 && (
              <div className="text-center text-surface-500 text-sm py-8">
                Chào bạn! Hỏi tôi bất cứ gì về trading journal, cảm xúc, hoặc kỷ luật.
              </div>
            )}
            {chatMessages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                  msg.role === 'user'
                    ? 'bg-emerald-500/20 text-white'
                    : 'bg-surface-800 text-surface-200'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {streamContent && (
              <div className="flex justify-start">
                <div className="max-w-[80%] rounded-2xl px-4 py-2.5 text-sm bg-surface-800 text-surface-200">
                  {streamContent}
                  <span className="animate-pulse">▌</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={e => setChatInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendChat()}
              placeholder="Hỏi AI Coach..."
              disabled={streaming}
              className="flex-1 px-4 py-2.5 rounded-xl bg-surface-800 border border-surface-700 text-white placeholder-surface-500 text-sm focus:ring-2 focus:ring-emerald-400 disabled:opacity-50"
            />
            <button
              onClick={() => sendChat()}
              disabled={streaming || !chatInput.trim()}
              className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white transition-colors disabled:opacity-50"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Weekly Review Tab */}
      {tab === 'review' && (
        <div className="space-y-4">
          {!streamContent && !streaming && (
            <div className="glass rounded-xl p-8 text-center">
              <BarChart3 size={32} className="mx-auto text-surface-500 mb-3" />
              <h3 className="font-semibold mb-2">Weekly Review</h3>
              <p className="text-surface-400 text-sm mb-4">AI sẽ phân tích dữ liệu tuần này và đưa ra nhận xét.</p>
              <button
                onClick={generateReview}
                className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-medium text-sm transition-colors"
              >
                Tạo Weekly Review
              </button>
            </div>
          )}
          {(streamContent || streaming) && (
            <div className="glass rounded-xl p-5">
              <h3 className="font-semibold mb-3">Weekly Review</h3>
              <div className="text-sm text-surface-200 whitespace-pre-wrap">
                {streamContent}
                {streaming && <span className="animate-pulse">▌</span>}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Emotion Analysis Tab */}
      {tab === 'emotion' && (
        <div className="glass rounded-xl p-8 text-center">
          <Brain size={32} className="mx-auto text-surface-500 mb-3" />
          <h3 className="font-semibold mb-2">Phân tích cảm xúc</h3>
          <p className="text-surface-400 text-sm mb-4">AI sẽ phân tích xu hướng cảm xúc và phát hiện FOMO/tilt.</p>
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
                setStreamContent('Lỗi phân tích. Vui lòng thử lại.')
              } finally {
                setStreaming(false)
              }
            }}
            disabled={streaming}
            className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-medium text-sm transition-colors disabled:opacity-50"
          >
            {streaming ? 'Đang phân tích...' : 'Phân tích cảm xúc'}
          </button>
          {streamContent && (
            <div className="mt-4 text-left text-sm text-surface-200 whitespace-pre-wrap">
              {streamContent}
              {streaming && <span className="animate-pulse">▌</span>}
            </div>
          )}
        </div>
      )}

      {/* Quick Ask Tab */}
      {tab === 'quick' && (
        <div className="space-y-3">
          <p className="text-sm text-surface-400">Chọn câu hỏi nhanh hoặc tự nhập:</p>
          {QUICK_PROMPTS.map(prompt => (
            <button
              key={prompt}
              onClick={() => {
                setTab('chat')
                setTimeout(() => sendChat(prompt), 100)
              }}
              className="w-full text-left glass rounded-xl p-4 hover:bg-surface-800 transition-colors text-sm text-surface-200"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
