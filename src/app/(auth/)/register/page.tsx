'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    // TODO: Implement actual registration
    console.log('Register:', { name, email, password })
    
    setLoading(false)
  }

  return (
    <div className="glass rounded-2xl p-8">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-emerald-400">VFPilot</h1>
        <p className="text-surface-400 mt-2">Tạo tài khoản mới</p>
      </div>

      <form onSubmit={handleRegister} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-surface-300 mb-1">
            Tên hiển thị
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-surface-800 border border-surface-700 text-white focus:border-emerald-500 focus:outline-none"
            placeholder="Trader Pro"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-surface-300 mb-1">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-surface-800 border border-surface-700 text-white focus:border-emerald-500 focus:outline-none"
            placeholder="you@example.com"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-surface-300 mb-1">
            Mật khẩu
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-surface-800 border border-surface-700 text-white focus:border-emerald-500 focus:outline-none"
            placeholder="••••••••"
            required
          />
        </div>

        {error && (
          <p className="text-red-400 text-sm">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white font-semibold transition-colors"
        >
          {loading ? 'Đang tạo...' : 'Tạo tài khoản'}
        </button>
      </form>

      <p className="text-center mt-6 text-surface-400">
        Đã có tài khoản?{' '}
        <Link href="/login" className="text-emerald-400 hover:underline">
          Đăng nhập
        </Link>
      </p>
    </div>
  )
}
