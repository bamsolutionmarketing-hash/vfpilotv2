'use client'

import { useEffect, useState } from 'react'

interface NewsItem {
  id: string
  source: string
  headline: string
  category: 'markets' | 'crypto' | 'forex' | 'stocks' | 'economy'
  timestamp: string
}

// Sample financial news headlines
const SAMPLE_NEWS: NewsItem[] = [
  { id: '1', source: 'Bloomberg', headline: 'Fed giữ nguyên lãi suất, báo hiệu có thể cắt giảm vào cuối năm', category: 'economy', timestamp: '2 giờ trước' },
  { id: '2', source: 'Reuters', headline: 'Bitcoin vượt $67,000, lập đỉnh mới trong 2 năm', category: 'crypto', timestamp: '3 giờ trước' },
  { id: '3', source: 'CNBC', headline: 'S&P 500 chạm mức cao nhất mọi thời đại', category: 'stocks', timestamp: '4 giờ trước' },
  { id: '4', source: 'ForexLive', headline: 'EUR/USD tăng vọt sau dữ liệu lạm phát Eurozone', category: 'forex', timestamp: '5 giờ trước' },
  { id: '5', source: 'WSJ', headline: 'Giá vàng lên $2,100 do lo ngại địa chính trị', category: 'markets', timestamp: '6 giờ trước' },
  { id: '6', source: 'CoinDesk', headline: 'Ethereum ETF được phê duyệt, ETH tăng 15%', category: 'crypto', timestamp: '8 giờ trước' },
  { id: '7', source: 'FT', headline: 'BOE cân nhắc giảm lãi suất trong quý tới', category: 'economy', timestamp: '10 giờ trước' },
  { id: '8', source: 'MarketWatch', headline: 'Apple, Microsoft dẫn đầu đà phục hồi của tech sector', category: 'stocks', timestamp: '12 giờ trước' },
  { id: '9', source: 'FXStreet', headline: 'USD/JPY giảm sau khi BOJ phát tín hiệu diều hâu', category: 'forex', timestamp: '14 giờ trước' },
  { id: '10', source: 'CryptoSlate', headline: 'Tổng vốn hóa DeFi tăng 25% trong tuần qua', category: 'crypto', timestamp: '16 giờ trước' },
]

const CATEGORY_COLORS: Record<NewsItem['category'], string> = {
  markets: 'text-amber-400',
  crypto: 'text-purple-400',
  forex: 'text-cyan-400',
  stocks: 'text-emerald-400',
  economy: 'text-blue-400',
}

const CATEGORY_LABELS: Record<NewsItem['category'], string> = {
  markets: 'Thị trường',
  crypto: 'Crypto',
  forex: 'Forex',
  stocks: 'Cổ phiếu',
  economy: 'Kinh tế',
}

export default function NewsTicker() {
  const [news, setNews] = useState<NewsItem[]>(SAMPLE_NEWS)

  // In real implementation, this would fetch from an API
  useEffect(() => {
    // Fetch news every 5 minutes
    const interval = setInterval(() => {
      // Mock rotation - in production, fetch real news
      setNews(prev => [...prev.slice(1), prev[0]])
    }, 300_000)
    return () => clearInterval(interval)
  }, [])

  // Duplicate news for seamless scroll
  const duplicatedNews = [...news, ...news, ...news]

  return (
    <div className="h-7 bg-surface-900 border-b border-surface-800 overflow-hidden relative">
      <div 
        className="flex items-center h-full gap-8 px-4 whitespace-nowrap absolute"
        style={{
          animation: 'news-scroll 60s linear infinite',
        }}
      >
        {duplicatedNews.map((item, idx) => (
          <div 
            key={`${item.id}-${idx}`}
            className="flex items-center gap-2 text-xs shrink-0 hover:bg-surface-800 px-2 py-0.5 rounded transition-colors cursor-pointer"
          >
            <span className={`font-bold ${CATEGORY_COLORS[item.category]}`}>
              [{CATEGORY_LABELS[item.category]}]
            </span>
            <span className="text-surface-300 font-medium">
              {item.headline}
            </span>
            <span className="text-surface-500 text-[10px]">
              — {item.source}
            </span>
          </div>
        ))}
      </div>
      <style jsx>{`
        @keyframes news-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
      `}</style>
    </div>
  )
}
