import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'VFPilot - Nhật Ký & Game Cho Trader',
  description: 'Nền tảng giao dịch với Journal Board và Trade Arcade - 20 trò chơi trading, dự đoán giá, và bảng xếp hạng.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi" className="dark">
      <body className={`${inter.variable} font-sans`}>
        {children}
      </body>
    </html>
  )
}
