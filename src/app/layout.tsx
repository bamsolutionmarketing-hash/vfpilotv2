import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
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
    <html lang="vi">
      <body className={`${poppins.className} antialiased selection:bg-emerald-500/30`}>
        {children}
      </body>
    </html>
  )
}
