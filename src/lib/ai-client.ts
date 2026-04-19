// AI Client for VFPilot — OpenRouter API wrapper
// Supports streaming responses and error handling

export interface AIMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

export interface AIOptions {
  model?: string
  temperature?: number
  max_tokens?: number
  stream?: boolean
}

export interface AIResponse {
  content: string
  model: string
  usage?: {
    prompt_tokens: number
    completion_tokens: number
    total_tokens: number
  }
}

const DEFAULT_MODEL = 'google/gemini-2.0-flash-001'
const DEFAULT_TEMPERATURE = 0.7
const DEFAULT_MAX_TOKENS = 1024

export function getAIConfig() {
  return {
    apiKey: process.env.AI_API_KEY || process.env.OPENROUTER_API_KEY || '',
    baseUrl: process.env.AI_API_BASE_URL || 'https://openrouter.ai/api/v1',
    model: process.env.AI_MODEL || DEFAULT_MODEL,
  }
}

// Non-streaming call
export async function callAI(
  messages: AIMessage[],
  options: AIOptions = {}
): Promise<AIResponse> {
  const config = getAIConfig()

  if (!config.apiKey) {
    return {
      content: 'AI chưa được cấu hình. Vui lòng thiết lập API key.',
      model: 'none',
    }
  }

  const model = options.model || config.model
  const temperature = options.temperature ?? DEFAULT_TEMPERATURE
  const max_tokens = options.max_tokens ?? DEFAULT_MAX_TOKENS

  try {
    const response = await fetch(`${config.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.apiKey}`,
        'HTTP-Referer': 'https://vfpilot.com',
        'X-Title': 'VFPilot',
      },
      body: JSON.stringify({
        model,
        messages,
        temperature,
        max_tokens,
        stream: false,
      }),
    })

    if (!response.ok) {
      const error = await response.text()
      console.error('AI API error:', response.status, error)
      return {
        content: 'Không thể kết nối AI. Vui lòng thử lại sau.',
        model,
      }
    }

    const data = await response.json()
    const choice = data.choices?.[0]

    return {
      content: choice?.message?.content || 'AI không trả lời được.',
      model: data.model || model,
      usage: data.usage,
    }
  } catch (error) {
    console.error('AI call failed:', error)
    return {
      content: 'Lỗi kết nối AI. Vui lòng thử lại.',
      model,
    }
  }
}

// Streaming call — returns ReadableStream of text chunks
export async function callAIStream(
  messages: AIMessage[],
  options: AIOptions = {}
): Promise<ReadableStream<Uint8Array> | null> {
  const config = getAIConfig()

  if (!config.apiKey) {
    const fallback = 'AI chưa được cấu hình. Vui lòng thiết lập API key.'
    return new ReadableStream({
      start(controller) {
        controller.enqueue(new TextEncoder().encode(fallback))
        controller.close()
      },
    })
  }

  const model = options.model || config.model
  const temperature = options.temperature ?? DEFAULT_TEMPERATURE
  const max_tokens = options.max_tokens ?? DEFAULT_MAX_TOKENS

  try {
    const response = await fetch(`${config.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.apiKey}`,
        'HTTP-Referer': 'https://vfpilot.com',
        'X-Title': 'VFPilot',
      },
      body: JSON.stringify({
        model,
        messages,
        temperature,
        max_tokens,
        stream: true,
      }),
    })

    if (!response.ok) {
      const fallback = 'Không thể kết nối AI. Vui lòng thử lại sau.'
      return new ReadableStream({
        start(controller) {
          controller.enqueue(new TextEncoder().encode(fallback))
          controller.close()
        },
      })
    }

    // Transform SSE stream to plain text stream
    return response.body?.pipeThrough(new TransformStream({
      transform(chunk, controller) {
        const text = new TextDecoder().decode(chunk)
        const lines = text.split('\n')
        
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6).trim()
            if (data === '[DONE]') continue
            
            try {
              const parsed = JSON.parse(data)
              const content = parsed.choices?.[0]?.delta?.content
              if (content) {
                controller.enqueue(new TextEncoder().encode(content))
              }
            } catch {
              // Skip malformed JSON
            }
          }
        }
      },
    })) || null
  } catch (error) {
    console.error('AI stream failed:', error)
    const fallback = 'Lỗi kết nối AI. Vui lòng thử lại.'
    return new ReadableStream({
      start(controller) {
        controller.enqueue(new TextEncoder().encode(fallback))
        controller.close()
      },
    })
  }
}
