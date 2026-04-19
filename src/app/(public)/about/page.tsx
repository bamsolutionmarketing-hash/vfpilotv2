import Link from 'next/link'
import { Compass, Target, Users, Zap } from 'lucide-react'

export default function AboutPage() {
  return (
    <main className="min-h-screen py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Về VFPilot</h1>
          <p className="text-xl text-surface-400 max-w-2xl mx-auto">
            Xây dựng bởi trader, cho trader. 
            Sứ mệnh của chúng tôi là giúp bạn trở thành trader tốt hơn.
          </p>
        </div>

        {/* Values Grid */}
        <section className="mb-20">
          <h2 className="text-2xl font-bold text-center mb-10">Giá trị cốt lõi</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-4">
                <Compass className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Phản ánh có hệ thống</h3>
              <p className="text-surface-400 text-sm">
                Mỗi giao dịch đều là cơ hội học hỏi. 
                Nhật ký giao dịch giúp bạn nhìn lại, phân tích, và cải thiện.
              </p>
            </div>

            <div className="glass rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Luyện tập vui vẻ</h3>
              <p className="text-surface-400 text-sm">
                Trading là kỹ năng cần rèn luyện. 
                Các trò chơi giúp bạn luyện tập mà không mất tiền thật.
              </p>
            </div>

            <div className="glass rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Kỷ luật trên hết</h3>
              <p className="text-surface-400 text-sm">
                Thắng không kiêu, bại không nản. 
                Theo dõi thói quen và streak giúp xây dựng kỷ luật trading.
              </p>
            </div>

            <div className="glass rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-yellow-400" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Cộng đồng hỗ trợ</h3>
              <p className="text-surface-400 text-sm">
                Trading đơn độc là khó khăn. 
                Bảng xếp hạng và dự đoán giúp bạn cảm nhận cộng đồng.
              </p>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="mb-20">
          <h2 className="text-2xl font-bold text-center mb-10">Hành trình phát triển</h2>
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-emerald-500" />
                <div className="w-0.5 h-full bg-surface-700" />
              </div>
              <div className="pb-8">
                <div className="text-sm text-emerald-400 font-medium mb-1">2024</div>
                <h3 className="font-semibold mb-1">VF Caput thành lập</h3>
                <p className="text-surface-400 text-sm">
                  Bắt đầu với phát triển Expert Advisors cho MetaTrader
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-cyan-500" />
                <div className="w-0.5 h-full bg-surface-700" />
              </div>
              <div className="pb-8">
                <div className="text-sm text-cyan-400 font-medium mb-1">2025</div>
                <h3 className="font-semibold mb-1">VFPilot v1 ra mắt</h3>
                <p className="text-surface-400 text-sm">
                  Phiên bản đầu tiên với journal và dashboard đơn giản
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-purple-500" />
                <div className="w-0.5 h-full bg-surface-700" />
              </div>
              <div className="pb-8">
                <div className="text-sm text-purple-400 font-medium mb-1">2026</div>
                <h3 className="font-semibold mb-1">VFPilot v2 - Two Boards</h3>
                <p className="text-surface-400 text-sm">
                  Journal Board + Trade Arcade với 20 trò chơi và AI Coach
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-surface-600" />
              </div>
              <div>
                <div className="text-sm text-surface-400 font-medium mb-1">Tương lai</div>
                <h3 className="font-semibold mb-1">VFPilot Pro & Mobile App</h3>
                <p className="text-surface-400 text-sm">
                  Nâng cấp tính năng nâng cao và ứng dụng di động
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Card */}
        <section className="text-center">
          <div className="glass rounded-3xl p-8 md:p-12 border border-emerald-500/20">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Sẵn sàng tham gia hành trình?
            </h2>
            <p className="text-surface-400 mb-8 max-w-lg mx-auto">
              Bắt đầu với tài khoản miễn phí và khám phá cả hai board ngay hôm nay.
            </p>
            <Link
              href="/register"
              className="inline-block px-8 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-lg transition-all hover:scale-105"
            >
              Tạo tài khoản miễn phí →
            </Link>
          </div>
        </section>
      </div>
    </main>
  )
}
