import Link from 'next/link'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen">
      {/* Admin header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-surface-950 border-b border-surface-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <Link href="/admin" className="text-xl font-bold text-red-400">
                VFPilot Admin
              </Link>
              <nav className="hidden md:flex items-center gap-4">
                <Link href="/dashboard/competitions" className="text-surface-300 hover:text-white text-sm">
                  Competitions
                </Link>
                <Link href="/admin/articles" className="text-surface-300 hover:text-white text-sm">
                  Articles
                </Link>
                <Link href="/admin/users" className="text-surface-300 hover:text-white text-sm">
                  Users
                </Link>
                <Link href="/admin/settings" className="text-surface-300 hover:text-white text-sm">
                  Settings
                </Link>
              </nav>
            </div>
            <Link href="/home" className="text-sm text-surface-400 hover:text-white">
              Exit Admin →
            </Link>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="pt-16 p-8">
        {children}
      </main>
    </div>
  )
}
