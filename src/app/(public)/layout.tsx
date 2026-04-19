import Link from 'next/link'

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="text-xl font-bold text-emerald-400">
              VFPilot
            </Link>
            <div className="flex items-center gap-4">
              <Link
                href="/about"
                className="text-surface-300 hover:text-white transition-colors"
              >
                Giới thiệu
              </Link>
              <Link
                href="/login"
                className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-medium transition-colors"
              >
                Đăng nhập
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main content with padding for fixed navbar */}
      <div className="pt-16">
        {children}
      </div>

      {/* Footer */}
      <footer className="border-t border-surface-800 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-surface-500">
          <p>&copy; 2026 VF Caput. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}
