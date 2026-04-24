import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/lib/i18n/context'
import { DevModeProvider } from '@/components/dev-mode'

const inter = Inter({ 
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'VFPilot - Nhật Ký & Game Cho Trader',
  description: 'Nền tảng giao dịch với Journal Board và Trade Arcade - 30+ trò chơi trading, dự đoán giá, và bảng xếp hạng.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi">
      <body className={`${inter.className} antialiased selection:bg-blue-500/30`}>
        <DevModeProvider>
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </DevModeProvider>
      </body>
    </html>
  )
}
