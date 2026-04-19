'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-surface-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                VFPilot
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <Link 
                href="/about" 
                className="text-surface-300 hover:text-white transition-colors"
              >
                Giới thiệu
              </Link>
              <Link 
                href="/#features" 
                className="text-surface-300 hover:text-white transition-colors"
              >
                Tính năng
              </Link>
              <div className="flex items-center gap-3">
                <Link
                  href="/login"
                  className="px-4 py-2 rounded-xl text-surface-300 hover:text-white transition-colors"
                >
                  Đăng nhập
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-medium transition-colors"
                >
                  Đăng ký miễn phí
                </Link>
              </div>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 text-surface-300 hover:text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Nav */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-surface-800">
              <div className="flex flex-col gap-4">
                <Link 
                  href="/about" 
                  className="text-surface-300 hover:text-white transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Giới thiệu
                </Link>
                <Link 
                  href="/#features" 
                  className="text-surface-300 hover:text-white transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Tính năng
                </Link>
                <Link
                  href="/login"
                  className="text-surface-300 hover:text-white transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Đăng nhập
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-medium transition-colors text-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Đăng ký miễn phí
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Main content */}
      <main className="flex-1 pt-16">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-surface-800 bg-surface-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div className="md:col-span-2">
              <span className="text-xl font-bold text-emerald-400">VFPilot</span>
              <p className="mt-2 text-surface-400 text-sm max-w-sm">
                Nền tảng giao dịch với Journal Board và Trade Arcade. 
                Trở thành trader tốt hơn qua phản ánh và luyện tập.
              </p>
            </div>
            
            {/* Links */}
            <div>
              <h4 className="font-semibold mb-4">Sản phẩm</h4>
              <ul className="space-y-2 text-sm text-surface-400">
                <li><Link href="/journal" className="hover:text-white">Journal</Link></li>
                <li><Link href="/arcade" className="hover:text-white">Trade Arcade</Link></li>
                <li><Link href="/about" className="hover:text-white">Về chúng tôi</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Hỗ trợ</h4>
              <ul className="space-y-2 text-sm text-surface-400">
                <li><Link href="/settings" className="hover:text-white">Cài đặt</Link></li>
                <li><span className="hover:text-white cursor-pointer">Liên hệ</span></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-surface-800 text-center text-sm text-surface-500">
            <p>&copy; 2026 VF Caput. Trading involves risk. Past performance does not guarantee future results.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
