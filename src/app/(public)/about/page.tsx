import Link from 'next/link'
import { Activity, Brain, Target, Zap, Gamepad2, PenLine, Sparkles, ChevronRight, BarChart3, TrendingUp, ShieldCheck } from 'lucide-react'

export default function AboutPage() {
  return (
    <main className="min-h-screen py-24 px-6 bg-slate-50/50">
      <div className="max-w-5xl mx-auto space-y-24">
        
        {/* Hero Section */}
        <div className="text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-[0.2em] border border-emerald-100">
            <Sparkles size={12} /> Mission Control
          </div>
          <h1 className="text-6xl md:text-7xl j-heading text-slate-900">Về VFPilot</h1>
          <p className="text-2xl md:text-3xl text-emerald-600 font-bold leading-tight max-w-3xl mx-auto italic">
            "Chúng tôi không chỉ làm một công cụ journal. Chúng tôi xây dựng một hệ sinh thái giúp trader Việt Nam phát triển toàn diện."
          </p>
        </div>

        {/* Mission Statement */}
        <div className="bg-white border border-slate-100 rounded-[3rem] p-12 md:p-16 shadow-sm relative overflow-hidden group">
          <div className="absolute -right-20 -top-20 p-20 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity">
            <Target size={300} />
          </div>
          <div className="max-w-3xl relative z-10 space-y-6">
            <h2 className="text-[12px] font-black text-slate-400 uppercase tracking-[0.4em] flex items-center gap-3">
              <ShieldCheck size={16} className="text-emerald-500" /> Sứ mệnh chiến lược
            </h2>
            <p className="text-2xl text-slate-600 font-medium leading-relaxed">
              Giúp trader chuyển từ <span className="text-slate-900 font-black">giao dịch cảm tính</span> sang <span className="text-slate-900 font-black">giao dịch có hệ thống</span>. 
              Kết hợp sức mạnh của Journal thông minh, AI Coach sâu sắc và luyện tập tương tác qua 30 Mini-Games, 
              VFPilot giúp bạn xây dựng kỷ luật, muscle memory và tư duy trading lâu dài.
            </p>
          </div>
        </div>

        {/* Differences Grid */}
        <div className="space-y-12">
          <div className="text-center">
            <h2 className="text-[12px] font-black text-slate-400 uppercase tracking-[0.4em] mb-4">Core Ecosystem</h2>
            <h3 className="text-4xl j-heading text-slate-900">VFPilot khác biệt ở đâu?</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-10 shadow-sm hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-500/5 transition-all group">
              <div className="w-16 h-16 rounded-3xl bg-emerald-50 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <BarChart3 className="w-8 h-8 text-emerald-500" />
              </div>
              <h4 className="text-xl j-heading text-slate-900 mb-4">Journal Thông Minh</h4>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">
                Tương tự Tradezella nhưng được tối ưu cho trader Việt Nam với tagging mạnh, R-Multiple tự động và liên kết trực tiếp với Risk Engine.
              </p>
            </div>

            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-10 shadow-sm hover:border-orange-200 hover:shadow-xl hover:shadow-orange-500/5 transition-all group">
              <div className="w-16 h-16 rounded-3xl bg-orange-50 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Brain className="w-8 h-8 text-orange-500" />
              </div>
              <h4 className="text-xl j-heading text-slate-900 mb-4">AI Coach Cá Nhân</h4>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">
                Không chỉ phân tích dữ liệu, AI Coach thực sự hiểu hành vi và cảm xúc của bạn để đưa ra lời khuyên cụ thể và kế hoạch cải thiện.
              </p>
            </div>

            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-10 shadow-sm hover:border-blue-200 hover:shadow-xl hover:shadow-blue-500/5 transition-all group">
              <div className="w-16 h-16 rounded-3xl bg-blue-50 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Gamepad2 className="w-8 h-8 text-blue-500" />
              </div>
              <h4 className="text-xl j-heading text-slate-900 mb-4">30 Mini-Games</h4>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">
                Xây dựng muscle memory qua chart reading, pattern recognition, psychology training và risk management – điều mà các công cụ journal truyền thống không có.
              </p>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center pt-12">
          <div className="space-y-8 px-6">
            <div className="space-y-2">
              <h3 className="text-4xl j-heading text-slate-900">Operational Integrity</h3>
              <p className="text-slate-500 font-medium">Hệ thống giá trị cốt lõi thúc đẩy hiệu suất</p>
            </div>
            
            <div className="space-y-6">
              {[
                { label: 'Phản ánh có hệ thống', text: 'Mỗi giao dịch là cơ hội học hỏi. Nhật ký giúp bạn nhìn lại và cải thiện.', icon: Activity },
                { label: 'Luyện tập tương tác', text: 'Trading là kỹ năng cần rèn luyện. Các trò chơi giúp bạn rèn muscle memory.', icon: Zap },
                { label: 'Kỷ luật trên hết', text: 'Thắng không kiêu, bại không nản. Xây dựng thói quen trading chuyên nghiệp.', icon: Target },
              ].map((val, i) => (
                <div key={i} className="flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center shrink-0">
                    <val.icon size={20} className="text-slate-400" />
                  </div>
                  <div>
                    <h5 className="font-black text-slate-900 text-sm uppercase tracking-widest mb-1">{val.label}</h5>
                    <p className="text-slate-500 text-sm font-medium leading-relaxed">{val.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <TrendingUp size={200} />
            </div>
            <div className="relative z-10 space-y-8">
              <div className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.4em]">Operational Philosophy</div>
              <p className="text-3xl font-medium leading-tight">
                "Trading không phải là cờ bạc. <br/>
                <span className="text-emerald-400">Trading là một business</span> – và VFPilot là công cụ giúp bạn quản lý business đó một cách chuyên nghiệp."
              </p>
              <div className="pt-8 flex items-center gap-4">
                <div className="w-12 h-px bg-slate-700" />
                <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Official Protocol v2.0</div>
              </div>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="pt-12">
          <div className="bg-emerald-500 rounded-[3rem] p-16 text-center text-white shadow-2xl shadow-emerald-500/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 p-20 opacity-10">
              <PenLine size={250} />
            </div>
            <div className="relative z-10 space-y-8">
              <h2 className="text-4xl md:text-5xl j-heading">Sẵn sàng nâng tầm kỹ năng?</h2>
              <p className="text-emerald-50 text-lg font-medium max-w-xl mx-auto opacity-80 italic">
                Bắt đầu hành trình trading chuyên nghiệp của bạn với Mission Control ngay hôm nay.
              </p>
              <Link
                href="/register"
                className="inline-flex items-center gap-3 px-10 py-5 rounded-3xl bg-white text-emerald-600 font-black text-lg uppercase tracking-widest transition-all hover:scale-105 shadow-xl hover:shadow-emerald-600/20"
              >
                Tạo tài khoản miễn phí <ChevronRight size={20} />
              </Link>
            </div>
          </div>
        </div>

      </div>
    </main>
  )
}
