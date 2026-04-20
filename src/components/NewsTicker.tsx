'use client'

import { useEffect, useRef } from 'react'

declare global {
  interface Window {
    TradingView?: any
  }
}

export default function NewsTicker() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Load TradingView script
    const script = document.createElement('script')
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-timeline.js'
    script.async = true
    script.innerHTML = JSON.stringify({
      "feedMode": "all_symbols",
      "isTransparent": true,
      "displayMode": "compact",
      "width": "100%",
      "height": "100%",
      "colorTheme": "dark",
      "locale": "en"
    })

    if (containerRef.current) {
      containerRef.current.innerHTML = ''
      containerRef.current.appendChild(script)
    }

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = ''
      }
    }
  }, [])

  return (
    <div className="h-7 bg-surface-900 border-b border-surface-800 overflow-hidden">
      <div ref={containerRef} className="h-full w-full" />
    </div>
  )
}
