'use client'

import DataFeedReview from '@/components/DataFeedReview'

export default function SettingsPage() {
  return (
    <main className="p-8 max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Cài đặt</h1>
      
      {/* Data Feed Review */}
      <DataFeedReview />
      
      <div className="glass rounded-2xl p-6 space-y-6">
        <div>
          <label className="block text-sm font-medium text-surface-300 mb-2">
            Tên hiển thị
          </label>
          <input
            type="text"
            className="w-full px-4 py-2 rounded-xl bg-surface-800 border border-surface-700 text-white focus:border-emerald-500 focus:outline-none"
            placeholder="Trader"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-surface-300 mb-2">
            Email
          </label>
          <input
            type="email"
            disabled
            className="w-full px-4 py-2 rounded-xl bg-surface-800/50 border border-surface-700 text-surface-400 cursor-not-allowed"
            value="user@example.com"
          />
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-surface-800">
          <span>Thông báo email</span>
          <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-emerald-500">
            <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white" />
          </button>
        </div>
        
        <div className="pt-4 border-t border-surface-800">
          <button className="w-full py-3 rounded-xl bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors">
            Đăng xuất
          </button>
        </div>
      </div>
    </main>
  )
}
