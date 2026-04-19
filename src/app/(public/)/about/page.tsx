export default function AboutPage() {
  return (
    <main className="min-h-screen p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8 text-center">Về VFPilot</h1>
      
      <section className="space-y-6">
        <div className="glass rounded-2xl p-8">
          <h2 className="text-2xl font-semibold mb-4 text-emerald-400">Sứ mệnh</h2>
          <p className="text-surface-300 leading-relaxed">
            VFPilot giúp trader trở nên tốt hơn thông qua hai con đường: 
            phản ánh (Journal Board) và luyện tập (Trade Arcade).
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="glass rounded-2xl p-6">
            <h3 className="text-xl font-semibold mb-3 text-emerald-400">Journal Board</h3>
            <ul className="space-y-2 text-surface-300">
              <li>Viết nhật ký giao dịch</li>
              <li>Theo dõi thói quen</li>
              <li>AI Coach phân tích</li>
              <li>Test tính cách trader</li>
            </ul>
          </div>
          <div className="glass rounded-2xl p-6">
            <h3 className="text-xl font-semibold mb-3 text-purple-400">Trade Arcade</h3>
            <ul className="space-y-2 text-surface-300">
              <li>20 trò chơi trading</li>
              <li>Dự đoán giá</li>
              <li>Bảng xếp hạng XP</li>
              <li>Huy hiệu & Thành tích</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}
