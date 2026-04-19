import Link from 'next/link'
import { BookOpen, Gamepad2, Brain, Target, Trophy, TrendingUp } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/10 via-transparent to-transparent" />
        
        <div className="relative max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Nhật Ký & Game
            </span>
            <br />
            <span className="text-white">Cho Trader</span>
          </h1>
          
          <p className="text-lg md:text-xl text-surface-400 max-w-2xl mx-auto mb-4">
            Hai con đường. Một sứ mệnh.
          </p>
          <p className="text-surface-500 max-w-xl mx-auto mb-10">
            Trở thành trader tốt hơn thông qua phản ánh có hệ thống và luyện tập qua trò chơi.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="px-8 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-lg transition-all hover:scale-105"
            >
              Bắt đầu miễn phí →
            </Link>
            <Link
              href="/about"
              className="px-8 py-4 rounded-xl glass hover:bg-surface-800 text-white font-semibold text-lg transition-all"
            >
              Tìm hiểu thêm
            </Link>
          </div>
        </div>
      </section>

      {/* Two Board Preview */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
            Chọn con đường của bạn
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Journal Card */}
            <div className="group relative rounded-3xl overflow-hidden gradient-emerald p-8 border border-emerald-500/20">
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 flex items-center justify-center mb-6">
                  <BookOpen className="w-7 h-7 text-emerald-400" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Journal Board</h3>
                <p className="text-surface-300 mb-6">
                  Viết nhật ký giao dịch, nhận phân tích từ AI Coach, theo dõi thói quen, 
                  và học hỏi từ thư viện kiến thức.
                </p>
                <ul className="space-y-2 text-sm text-surface-400 mb-8">
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-400">✓</span> 3 loại nhật ký (Pre/Post/Daily)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-400">✓</span> AI Coach phân tích cảm xúc
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-400">✓</span> Theo dõi 12 thói quen trading
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-400">✓</span> Test tính cách trader
                  </li>
                </ul>
                <div className="text-emerald-400 font-medium group-hover:translate-x-2 transition-transform">
                  Khám phá Journal →
                </div>
              </div>
            </div>

            {/* Arcade Card */}
            <div className="group relative rounded-3xl overflow-hidden gradient-purple p-8 border border-purple-500/20">
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center mb-6">
                  <Gamepad2 className="w-7 h-7 text-purple-400" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Trade Arcade</h3>
                <p className="text-surface-300 mb-6">
                  Luyện tập kỹ năng trading qua 20 trò chơi, dự đoán giá hàng ngày, 
                  và thi đua trên bảng xếp hạng.
                </p>
                <ul className="space-y-2 text-sm text-surface-400 mb-8">
                  <li className="flex items-center gap-2">
                    <span className="text-purple-400">✓</span> 20 game: Platformer, Rhythm, RPG
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-purple-400">✓</span> Dự đoán BTC, ETH, XAU, Forex
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-purple-400">✓</span> Bảng xếp hạng theo ngày/tuần/tháng
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-purple-400">✓</span> 20 huy hiệu để sưu tầm
                  </li>
                </ul>
                <div className="text-purple-400 font-medium group-hover:translate-x-2 transition-transform">
                  Vào Arcade →
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Stats */}
      <section className="py-16 px-4 border-y border-surface-800">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-emerald-400 mb-2">20+</div>
              <div className="text-surface-400">Trò chơi trading</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-cyan-400 mb-2">3</div>
              <div className="text-surface-400">Loại nhật ký</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-purple-400 mb-2">11</div>
              <div className="text-surface-400">Cấp độ trader</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-yellow-400 mb-2">20</div>
              <div className="text-surface-400">Huy hiệu thành tích</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">
            Tất cả tính năng bạn cần
          </h2>
          <p className="text-surface-400 text-center mb-12 max-w-xl mx-auto">
            Thiết kế để giúp trader xây dựng thói quen tốt và luyện tập kỹ năng
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="glass rounded-2xl p-6 hover:border-emerald-500/30 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="font-semibold mb-2">Journal</h3>
              <p className="text-sm text-surface-400">
                Viết nhật ký pre-trade, post-trade, và daily review có cấu trúc
              </p>
            </div>

            {/* Feature 2 */}
            <div className="glass rounded-2xl p-6 hover:border-cyan-500/30 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="font-semibold mb-2">AI Coach</h3>
              <p className="text-sm text-surface-400">
                Phân tích cảm xúc, nhận insights, và chat với AI về trading
              </p>
            </div>

            {/* Feature 3 */}
            <div className="glass rounded-2xl p-6 hover:border-emerald-500/30 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="font-semibold mb-2">Habits</h3>
              <p className="text-sm text-surface-400">
                Theo dõi 12 thói quen trading với heatmap và thử thách 30 ngày
              </p>
            </div>

            {/* Feature 4 */}
            <div className="glass rounded-2xl p-6 hover:border-purple-500/30 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-4">
                <Gamepad2 className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="font-semibold mb-2">20 Games</h3>
              <p className="text-sm text-surface-400">
                Platformers, rhythm games, tycoon, và RPG với chủ đề trading
              </p>
            </div>

            {/* Feature 5 */}
            <div className="glass rounded-2xl p-6 hover:border-cyan-500/30 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="font-semibold mb-2">Predictions</h3>
              <p className="text-sm text-surface-400">
                Dự đoán giá BTC, ETH, XAU, Forex hàng ngày và nhận XP
              </p>
            </div>

            {/* Feature 6 */}
            <div className="glass rounded-2xl p-6 hover:border-yellow-500/30 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center mb-4">
                <Trophy className="w-6 h-6 text-yellow-400" />
              </div>
              <h3 className="font-semibold mb-2">Leaderboard</h3>
              <p className="text-sm text-surface-400">
                Bảng xếp hạng theo ngày/tuần/tháng với giải thưởng hấp dẫn
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="glass rounded-3xl p-8 md:p-12 border border-emerald-500/20">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Sẵn sàng trở thành trader tốt hơn?
            </h2>
            <p className="text-surface-400 mb-8 max-w-lg mx-auto">
              Tham gia cùng hàng nghìn trader đang sử dụng VFPilot để cải thiện 
              kỷ luật và kỹ năng giao dịch.
            </p>
            <Link
              href="/register"
              className="inline-block px-8 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-lg transition-all hover:scale-105"
            >
              Tạo tài khoản miễn phí →
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
