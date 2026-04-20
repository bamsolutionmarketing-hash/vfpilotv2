'use client'

import { useEffect, useState } from 'react'
import { ChevronUp, ChevronDown } from 'lucide-react'

// TradingView RSS News Feed
interface TradingViewNews {
  title: string
  source: string
  published: number
  category: string
  url: string
}

const TV_NEWS_API = 'https://news-headlines.tradingview.com/v2/headlines?platform=web&lang=en&locale=us'

const DEFAULT_NEWS: TradingViewNews[] = [
  { title: 'Fed giữ nguyên lãi suất, báo hiệu cắt giảm vào cuối năm', source: 'Bloomberg', published: Date.now(), category: 'forex', url: '#' },
  { title: 'Bitcoin vượt $67,000 sau khi ETF được phê duyệt', source: 'CoinDesk', published: Date.now(), category: 'crypto', url: '#' },
  { title: 'EUR/USD tăng vọt sau dữ liệu lạm phát Eurozone', source: 'Reuters', published: Date.now(), category: 'forex', url: '#' },
  { title: 'S&P 500 chạm mức cao nhất mọi thời đại', source: 'CNBC', published: Date.now(), category: 'stock', url: '#' },
  { title: 'Giá vàng lên $2,100 do lo ngại địa chính trị', source: 'WSJ', published: Date.now(), category: 'futures', url: '#' },
  { title: 'Apple, Microsoft dẫn đầu đà phục hồi tech sector', source: 'MarketWatch', published: Date.now(), category: 'stock', url: '#' },
  { title: 'BOJ phát tín hiệu diều hâu, USD/JPY giảm', source: 'FXStreet', published: Date.now(), category: 'forex', url: '#' },
  { title: 'Tổng vốn hóa DeFi tăng 25% trong tuần', source: 'CryptoSlate', published: Date.now(), category: 'crypto', url: '#' },
]

const CATEGORY_COLORS: Record<string, string> = {
  'general': 'text-surface-400',
  'forex': 'text-cyan-400',
  'crypto': 'text-purple-400',
  'stock': 'text-emerald-400',
  'index': 'text-amber-400',
  'futures': 'text-blue-400',
  'bond': 'text-rose-400',
}

const CATEGORY_LABELS: Record<string, string> = {
  'general': 'Tin',
  'forex': 'Forex',
  'crypto': 'Crypto',
  'stock': 'Stock',
  'index': 'Chỉ số',
  'futures': 'Futures',
  'bond': 'Bond',
}

const ITEMS_PER_VIEW = 2

export default function NewsTicker() {
  const [news, setNews] = useState<TradingViewNews[]>(DEFAULT_NEWS)
  const [currentIndex, setCurrentIndex] = useState(0)

  const fetchNews = async () => {
    try {
      const response = await fetch(TV_NEWS_API, {
        headers: { 'Accept': 'application/json' }
      })
      if (!response.ok) throw new Error('Failed to fetch news')
      
      const data = await response.json()
      if (data.items && Array.isArray(data.items)) {
        const formattedNews = data.items.slice(0, 20).map((item: any) => ({
          title: item.title || 'No title',
          source: item.source || 'TradingView',
          published: item.published || Date.now(),
          category: item.category || 'general',
          url: item.url || '#'
        }))
        setNews(formattedNews)
        setCurrentIndex(0)
      }
    } catch (error) {
      console.log('News fetch error:', error)
    }
  }

  useEffect(() => {
    fetchNews()
    const fetchInterval = setInterval(fetchNews, 300_000) // Refresh data every 5 min
    return () => clearInterval(fetchInterval)
  }, [])

  // Auto slide every 1 minute
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentIndex(prev => (prev + ITEMS_PER_VIEW) % news.length)
    }, 60_000)
    return () => clearInterval(slideInterval)
  }, [news.length])

  const visibleNews = news.slice(currentIndex, currentIndex + ITEMS_PER_VIEW)
  const displayNews = visibleNews.length < ITEMS_PER_VIEW 
    ? [...visibleNews, ...news.slice(0, ITEMS_PER_VIEW - visibleNews.length)]
    : visibleNews

  const handlePrev = () => {
    setCurrentIndex(prev => {
      const newIndex = prev - ITEMS_PER_VIEW
      return newIndex < 0 ? news.length - (Math.abs(newIndex) % news.length || ITEMS_PER_VIEW) : newIndex
    })
  }

  const handleNext = () => {
    setCurrentIndex(prev => (prev + ITEMS_PER_VIEW) % news.length)
  }

  // Ensure we always have data to display
  const finalNews = displayNews.length > 0 ? displayNews : DEFAULT_NEWS.slice(0, ITEMS_PER_VIEW)

  return (
    <div className="bg-surface-900 border-b border-surface-800 p-2 min-h-[40px]">
      <div className="flex items-center gap-2">
        {/* Navigation - horizontal */}
        <div className="flex items-center gap-1">
          <button 
            onClick={handlePrev}
            className="p-1 rounded hover:bg-surface-700 text-surface-400 hover:text-white transition-colors"
          >
            <ChevronUp size={12} />
          </button>
          <button 
            onClick={handleNext}
            className="p-1 rounded hover:bg-surface-700 text-surface-400 hover:text-white transition-colors"
          >
            <ChevronDown size={12} />
          </button>
        </div>

        {/* News List - 2 columns */}
        <div className="flex-1 grid grid-cols-2 gap-2">
          {finalNews.map((item, idx) => (
            <a
              key={`${currentIndex}-${idx}-${item.published}`}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs hover:bg-surface-800 px-2 py-1 rounded transition-colors"
            >
              <span className={`font-bold shrink-0 ${CATEGORY_COLORS[item.category] || 'text-surface-400'}`}>
                [{CATEGORY_LABELS[item.category] || item.category.toUpperCase()}]
              </span>
              <span className="text-surface-300 truncate flex-1">
                {item.title}
              </span>
              <span className="text-surface-500 text-[10px] shrink-0">
                {item.source}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
