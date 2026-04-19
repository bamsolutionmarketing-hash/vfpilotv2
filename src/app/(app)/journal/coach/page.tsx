'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Sparkles, BarChart3, Brain, MessageCircle, Lock, ChevronRight } from 'lucide-react'
import { evaluateInsights, PRIORITY_CONFIG, type UserInsightData, type CoachInsight } from '@/lib/coach-insights'

type CoachTab = 'insights' | 'chat' | 'review' | 'emotion' | 'quick'

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

// Default user data for development
const defaultUserData: UserInsightData = {
  journals: 0, postTrades: 0, winRate: 0, planAdherence: 0,
  emotionScore: 0, streak: 0, habitScore: 0, level: 1,
  recentEmotions: [], avgRR: 0, daysSinceLastEntry: 99, overtradingFlag: false,
}

const QUICK_PROMPTS = [
  'Tôi có đang overtrading không?',
  'Phân tích pattern thua lỗ',
  'Cần cải thiện gì?',
  'Điểm mạnh nhất của tôi?',
  'Có nên thay đổi cách tiếp cận?',
]

export default function CoachPage() {
  const [tab, setTab] = useState<CoachTab>('insights')
  const [insights] = useState<CoachInsight[]>(() => evaluateInsights(defaultUserData))
  const [dismissedInsights, setDismissedInsights] = useState<Set<string>>(new Set())
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([])
  const [chatInput, setChatInput] = useState('')
  const [streaming, setStreaming] = useState(false)
  const [streamContent, setStreamContent] = useState('')
  const chatEndRef = useRef<HTMLDivElement>(null)
  const userLevel = 1
  const requiresLevel2 = userLevel < 2

  // Scroll to bottom on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatMessages, streamContent])

  const dismissInsight = (id: string) => {
    setDismissedInsights(prev => new Set(prev).add(id))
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
          userContext: defaultUserData,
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
          userContext: defaultUserData,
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
            Level hiện tại: <span className="text-emerald-400 font-medium">{userLevel}</span> — Cần thêm {100} XP
          </div>
        </div>
      </div>
    )
  }

  const activeInsights = insights.filter(i => !dismissedInsights.has(i.id))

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
                  </div>
                  <button
                    onClick={() => dismissInsight(insight.id)}
                    className="text-xs text-surface-500 hover:text-surface-300 shrink-0"
                  >
                    Ẩn
                  </button>
                </div>
              </div>
            )
          }) : (
            <div className="glass rounded-xl p-8 text-center text-surface-400 text-sm">
              Không có insight mới. Tiếp tục ghi nhật ký để nhận coaching!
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
                    userContext: defaultUserData,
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
