import { DevModeProvider } from '@/components/dev-mode'
import ClientLayout from './ClientLayout'

export default function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <DevModeProvider>
      <ClientLayout>
        {children}
      </ClientLayout>
    </DevModeProvider>
  )
}
