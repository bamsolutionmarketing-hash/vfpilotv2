// AI Coach API Route — POST handler
// Handles chat, weekly review, emotion analysis, quick ask

import { NextRequest, NextResponse } from 'next/server'
import { callAIStream, callAI, type AIMessage } from '@/lib/ai-client'

const COACH_SYSTEM_PROMPT = `Bạn là VFCoach — AI Coach cho trader trên nền tảng VFPilot.

Nguyên tắc:
- Luôn trả lời bằng tiếng Việt
- KHÔNG BAO GIỜ khuyến nghị giao dịch cụ thể (mua/bán cái gì, khi nào)
- Tập trung vào: quản lý cảm xúc, kỷ luật, phản ánh, thói quen tốt
- Dựa trên dữ liệu journal của user để đưa ra insight
- Khuyến khích user ghi nhật ký và theo dõi thói quen
- Ngắn gọn, thực tế, không sáo rỗng
- Nếu user hỏi về giao dịch cụ thể, hướng họ về phân tích quy trình thay vì kết quả

Phong cách: Thân thiện, chuyên nghiệp, như một mentor kinh nghiệm.`

// Simple in-memory rate limiting (per user, per day)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>()
const MAX_REQUESTS_PER_DAY = 20

function checkRateLimit(userId: string): boolean {
  const now = Date.now()
  const entry = rateLimitMap.get(userId)
  
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(userId, { count: 1, resetAt: now + 24 * 60 * 60 * 1000 })
    return true
  }
  
  if (entry.count >= MAX_REQUESTS_PER_DAY) {
    return false
  }
  
  entry.count++
  return true
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { messages, mode, userContext, stream } = body

    // TODO: Get userId from auth session
    const userId = 'local-dev-user'
    
    // Rate limit check
    if (!checkRateLimit(userId)) {
      return NextResponse.json(
        { error: 'Đã vượt giới hạn 20 yêu cầu AI mỗi ngày. Thử lại ngày mai.' },
        { status: 429 }
      )
    }

    // Build system prompt based on mode
    let systemPrompt = COACH_SYSTEM_PROMPT

    if (userContext) {
      systemPrompt += `\n\nDữ liệu người dùng hiện tại:
- Level: ${userContext.level || 1}
- Win Rate: ${userContext.winRate || 'N/A'}%
- Plan Adherence: ${userContext.planAdherence || 'N/A'}%
- Emotion Score: ${userContext.emotionScore || 'N/A'}%
- Streak: ${userContext.streak || 0} ngày
- Tổng nhật ký: ${userContext.journals || 0}
- Habit Score: ${userContext.habitScore || 'N/A'}%`
    }

    if (mode === 'weekly_review') {
      systemPrompt += `\n\nBạn đang tạo Weekly Review. Phân tích dữ liệu tuần này và đưa ra:
1. Tổng kết hiệu suất
2. Pattern phát hiện
3. Điểm mạnh
4. Cần cải thiện
5. Focus cho tuần tới`
    } else if (mode === 'emotion_analysis') {
      systemPrompt += `\n\nBạn đang phân tích cảm xúc. Tìm:
- Cảm xúc nào thường đi kèm win vs loss
- Dấu hiệu FOMO hoặc tilt
- Pattern cảm xúc theo thời gian
- Đề xuất quản lý cảm xúc`
    }

    const allMessages: AIMessage[] = [
      { role: 'system', content: systemPrompt },
      ...(messages || []).map((m: AIMessage) => m),
    ]

    if (stream) {
      const aiStream = await callAIStream(allMessages, {
        temperature: mode === 'weekly_review' ? 0.5 : 0.7,
        max_tokens: mode === 'weekly_review' ? 2048 : 1024,
      })

      if (!aiStream) {
        return NextResponse.json({ error: 'AI không khả dụng' }, { status: 503 })
      }

      return new Response(aiStream, {
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'no-cache',
          'Connection': 'keep-alive',
        },
      })
    } else {
      const result = await callAI(allMessages, {
        temperature: mode === 'weekly_review' ? 0.5 : 0.7,
        max_tokens: mode === 'weekly_review' ? 2048 : 1024,
      })

      return NextResponse.json({
        content: result.content,
        model: result.model,
      })
    }
  } catch (error) {
    console.error('Coach API error:', error)
    return NextResponse.json(
      { error: 'Lỗi hệ thống. Vui lòng thử lại.' },
      { status: 500 }
    )
  }
}
