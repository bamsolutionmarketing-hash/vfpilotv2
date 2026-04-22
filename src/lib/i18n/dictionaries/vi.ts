export const vi = {
  nav: {
    about: "Giới thiệu",
    login: "Đăng nhập",
    register: "Bắt đầu miễn phí",
    home: "Trang chủ",
  },
  hero: {
    badge: "Nền tảng Nhật ký & Game hàng đầu cho Trader Việt",
    title_1: "Nhật Ký & Game",
    title_2: "Cho Trader.",
    subtitle: "Nền tảng giao dịch với Nhật ký thông minh và Arcade - hơn 30 trò chơi luyện tập, dự đoán giá, và hệ thống AI Coach phân tích tâm lý.",
    cta: "Bắt đầu miễn phí",
    social: "Cùng 1,000+ Trader chuyên nghiệp",
  },
  dual_board: {
    journal: {
      title: "Bảng Nhật Ký",
      badge: "Phiên hoạt động",
      psychology: "Kiểm tra tâm lý",
      risk: "Thông số rủi ro",
      context: "Bối cảnh thị trường",
      focused: "Tập trung",
      within_limits: "Trong giới hạn",
      high_volatility: "Biến động cao",
      r_multiple: "Hệ số R",
    },
    arcade: {
      title: "Khu Arcade",
      badge: "Cấp độ",
      top_players: "Xếp hạng",
      achievement: "Thành tựu",
      pattern_master: "Bậc thầy mô hình",
    },
    ai_coach: {
      title: "AI Coach Phân Tích",
      insight: "Bạn có xu hướng gồng lỗ lâu hơn gồng lãi. Hãy xem lại quy tắc thoát lệnh của mình.",
    }
  },
  features: {
    tagline: "Hệ sinh thái VFPilot",
    title: "Mọi thứ bạn cần để thành công.",
    subtitle: "Thiết kế bởi trader chuyên nghiệp để tối ưu hóa hiệu suất của bạn.",
    journal: {
      title: "Bảng Nhật Ký",
      desc: "Phân tích cảm xúc và thói quen qua quy trình Pre/Post-trade chuyên sâu.",
      items: ["Trí tuệ thực thi", "Bản đồ cảm xúc", "Theo dõi hệ số R"],
    },
    ai: {
      title: "AI Coach Thông Minh",
      desc: "Feedback thời gian thực về hành vi giao dịch và các lỗi tâm lý lặp lại.",
    },
    arcade: {
      title: "Luyện tập Arcade",
      desc: "Hơn 30 trò chơi luyện tập Chart Reading và tư duy trading.",
    },
    risk: {
      title: "Quản lý Rủi ro",
      desc: "Theo dõi rủi ro và Drawdown hoàn toàn tự động.",
    }
  },
  comparison: {
    title: "Sự khác biệt tại VFPilot.",
    subtitle: "Lý do các trader chuyên nghiệp rời bỏ Excel và Notion.",
    feature: "Tính năng",
    vfpilot: "VFPilot",
    others: "Excel / Notion",
    rows: [
      { name: "Phân tích tâm lý AI chuyên sâu", v: true, o: false },
      { name: "Game luyện tập Trade Arcade", v: true, o: false },
      { name: "Theo dõi thói quen 12 cấp độ", v: true, o: false },
      { name: "Hệ thống Cấp độ & Huy hiệu", v: true, o: false },
      { name: "Tính toán Rủi ro & Hệ số R tự động", v: true, o: "Thủ công" },
    ]
  },
  pricing: {
    title: "Lựa chọn Gói.",
    subtitle: "Tối ưu hóa hành trình trading của bạn ngay hôm nay.",
    free: {
      badge: "Gói Cơ Bản",
      name: "Alpha Core",
      price: "$0",
      period: "/trọn đời",
      features: [
        "Truy cập Nhật ký cơ bản",
        "3 bài viết chiến thuật",
        "Thống kê hiệu suất cơ bản",
        "Truy cập cộng đồng Global"
      ],
      cta: "Khởi tạo ngay",
    },
    pro: {
      badge: "Gói Chuyên Nghiệp",
      name: "Pro Protocol",
      price: "$29",
      period: "/tháng",
      features: [
        "AI Coach phân tích chuyên sâu",
        "Hơn 30 trò chơi Premium",
        "Hệ thống Quản lý rủi ro",
        "Cộng đồng Alpha riêng tư",
        "Truy cập Academy không giới hạn"
      ],
      cta: "Nâng cấp Pro",
    }
  },
  cta: {
    title: "Sẵn sàng nâng tầm",
    title_accent: "Kỷ Luật Trading?",
    subtitle: "Tham gia cùng cộng đồng 1,000+ trader chuyên nghiệp và bắt đầu rèn luyện kỹ năng ngay hôm nay.",
    button: "Khởi tạo ngay",
    no_card: "Không cần thẻ tín dụng",
  },
  footer: {
    desc: "Xây dựng kỷ luật và kỹ năng cho trader thông qua phản ánh có hệ thống và luyện tập tương tác.",
    platform: "Nền tảng",
    ops: "Vận hành",
    terms: "Điều khoản",
    settings: "Cài đặt",
    disclaimer: "Giao dịch luôn đi kèm rủi ro. Kỷ luật là ưu tiên hàng đầu.",
  }
}

export type Dictionary = typeof vi;
