import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="text-center space-y-8 max-w-2xl">
        <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
          VFPilot
        </h1>
        <p className="text-xl text-surface-300">
          Nhật Ký & Game Cho Trader
        </p>
        <p className="text-surface-400">
          Two paths. One mission. Become a better trader through reflection and play.
        </p>
        
        <div className="flex gap-4 justify-center pt-4">
          <Link
            href="/login"
            className="px-8 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold transition-colors"
          >
            Đăng nhập
          </Link>
          <Link
            href="/register"
            className="px-8 py-3 rounded-xl glass hover:bg-surface-700 text-white font-semibold transition-colors"
          >
            Đăng ký
          </Link>
        </div>
      </div>
    </main>
  )
}
