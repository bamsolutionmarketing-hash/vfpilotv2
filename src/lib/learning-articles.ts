// ── Learning Articles — static data for journal/learn ──────────────────────────

export type ArticleCategory = 'Psychology' | 'Risk' | 'Charts' | 'Structure' | 'Discipline'

export interface Article {
  slug: string
  title: string
  category: ArticleCategory
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  readingTime: number
  excerpt: string
  content: string
}

export const ARTICLES: Article[] = [
  {
    slug: 'fear-greed-cycle',
    title: 'Vòng lặp Sợ hãi – Tham lam',
    category: 'Psychology',
    difficulty: 'Beginner',
    readingTime: 5,
    excerpt: 'Hiểu 2 cảm xúc chi phối mọi quyết định trading của bạn.',
    content: `## Vòng lặp Sợ hãi – Tham lam

Mọi quyết định trading đều bị ảnh hưởng bởi **sợ hãi** và **tham lam**.

### Sợ hãi
- Sợ thua → cắt lãi quá sớm
- Sợ bỏ lỡ (FOMO) → vào lệnh không có setup
- Sợ sai → không dám vào lệnh dù setup hoàn hảo

### Tham lam
- Thêm lot khi đang thắng → mất lợi nhuận
- Không chốt khi đủ target → quay lại thua
- Trade quá nhiều vì "đang hot"

### Cách phá vòng lặp
1. **Có plan trước khi market mở**
2. **Journal sau mỗi session** — nhận diện pattern cảm xúc
3. **Meditation 5 phút trước session**
4. **Quy tắc 24h** — sau lỗ lớn, đợi 24h trước khi trade lại`,
  },
  {
    slug: 'position-sizing-basics',
    title: 'Position Sizing: Cơ bản',
    category: 'Risk',
    difficulty: 'Beginner',
    readingTime: 7,
    excerpt: 'Tại sao position sizing quan trọng hơn entry hay exit.',
    content: `## Position Sizing: Cơ bản

**Position sizing** quyết định bạn bao nhiêu lot — quan trọng hơn điểm vào hay điểm ra.

### Công thức đơn giản
\`\`\`
Lot = (Account × Risk%) / (Entry - SL) × Pip Value
\`\`\`

### Nguyên tắc vàng
1. **Không bao giờ risk >2%** trên 1 lệnh
2. **Tổng risk tất cả lệnh <5%** account
3. **Giảm risk sau khi thua** — không tăng
4. **Tăng risk từ từ** sau khi thắng ổn định`,
  },
  {
    slug: 'support-resistance',
    title: 'Hỗ trợ & Kháng cự: Đọc Chart',
    category: 'Charts',
    difficulty: 'Beginner',
    readingTime: 6,
    excerpt: 'Cách xác định vùng hỗ trợ và kháng cự chính xác.',
    content: `## Hỗ trợ & Kháng cự

**Hỗ trợ** = mức giá người mua bước vào. **Kháng cự** = mức giá người bán bước vào.

### Cách xác định
1. **Swing high/low** — đỉnh/đáy rõ ràng
2. **Nhiều chạm** — vùng đã test nhiều lần
3. **Round numbers** — 1.1000, 1.2000 (S/R tâm lý)
4. **Volume cao** — vùng volume lớn = S/R mạnh

### Quy tắc trading
- Mua gần hỗ trợ, SL dưới hỗ trợ
- Bán gần kháng cự, SL trên kháng cự
- Đợi confirmation (pin bar, engulfing)
- S/R bị phá → trở thành đối lập`,
  },
  {
    slug: 'market-structure',
    title: 'Cấu trúc Thị trường',
    category: 'Structure',
    difficulty: 'Intermediate',
    readingTime: 8,
    excerpt: 'Higher highs, lower lows — ngôn ngữ của thị trường.',
    content: `## Cấu trúc Thị trường

Thị trường luôn ở 1 trong 3 trạng thái: **Uptrend**, **Downtrend**, hoặc **Range**.

### Uptrend: HH + HL
- Mua ở HL, target HH tiếp theo
- Trend kết thúc khi phá HL cuối

### Downtrend: LL + LH
- Bán ở LH, target LL tiếp theo
- Trend kết thúc khi phá LH cuối

### Range: Equal Highs + Equal Lows
- Mua ở support, bán ở resistance

### Multi-timeframe
- Trend trên H4 > H1 > M15
- **Luôn trade cùng hướng với TF lớn hơn**`,
  },
  {
    slug: 'trading-routine',
    title: 'Xây dựng Routine Trading',
    category: 'Discipline',
    difficulty: 'Beginner',
    readingTime: 5,
    excerpt: 'Routine là khác biệt lớn nhất giữa amateur và professional.',
    content: `## Xây dựng Routine Trading

**Routine** biến trading từ cảm xúc thành quy trình.

### Pre-market (15 phút)
1. Xem tin tức lịch kinh tế
2. Kiểm tra chart TF lớn (D1, H4)
3. Xác định trend + S/R chính
4. Viết trading plan hôm nay
5. Meditation 2 phút

### Trong session
1. Chỉ trade theo plan đã viết
2. Checklist trước mỗi lệnh
3. Không thay đổi SL/TP khi đã vào
4. Journal ngắn sau mỗi lệnh

### Post-market (10 phút)
1. Journal chi tiết session
2. Đánh giá cảm xúc (1-10)
3. Đếm % tuân thủ plan
4. Note điều cần cải thiện

### Weekly review
1. Tổng P&L, win rate, R-multiple
2. Pattern lỗi lặp lại
3. Điều chỉnh plan tuần sau`,
  },
  {
    slug: 'candlestick-patterns',
    title: '10 Nến Quan Trọng Nhất',
    category: 'Charts',
    difficulty: 'Intermediate',
    readingTime: 10,
    excerpt: 'Pin bar, engulfing, doji — khi nào đáng tin cậy?',
    content: `## 10 Nến Quan Trọng Nhất

### 1. Pin Bar (Hammer/Inverted Hammer)
- Bóng dài ≥ 2/3 nến, thân nhỏ
- Tại S/R = tín hiệu đảo chiều mạnh

### 2. Engulfing
- Nến sau bao trùm nến trước hoàn toàn
- Bullish engulfing tại support = mua
- Bearish engulfing tại resistance = bán

### 3. Doji
- Thân gần như không có
- Thị trường phân vân — đợi xác nhận

### 4. Morning/Evening Star
- 3 nến: nến lớn + nến nhỏ + nến lớn ngược
- Tín hiệu đảo chiều rất mạnh

### 5. Three White Soldiers / Three Black Crows
- 3 nến cùng hướng liên tiếp
- Xác nhận trend mới

### Lưu ý quan trọng
- **Pattern tại S/R mới đáng tin**
- **Volume xác nhận** tăng độ tin cậy
- **TF lớn hơn** đáng tin hơn TF nhỏ
- **Không trade chỉ dựa vào 1 nến**`,
  },
  {
    slug: 'risk-reward-ratio',
    title: 'Risk:Reward Ratio — Chìa khóa lợi nhuận',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 6,
    excerpt: 'Tại sao R:R quan trọng hơn win rate.',
    content: `## Risk:Reward Ratio

**R:R** = bao nhiêu bạn sẵn sàng thua / bao nhiêu bạn muốn thắng.

### Ví dụ
- Risk $100, Target $200 → R:R = 1:2
- Win rate chỉ cần 34% để hòa vốn!

### Bảng hòa vốn
| R:R | Win rate hòa vốn |
|-----|-----------------|
| 1:1 | 50%             |
| 1:2 | 34%             |
| 1:3 | 25%             |
| 1:5 | 17%             |

### Nguyên tắc
1. **Tối thiểu 1:2** cho mọi lệnh
2. **Chỉ vào khi R:R đạt** — không hy vọng
3. **R:R + win rate = edge thực sự**
4. **Không nới SL** — phá R:R ban đầu`,
  },
  {
    slug: 'cognitive-biases',
    title: '7 Thiên kiến Tư duy trong Trading',
    category: 'Psychology',
    difficulty: 'Intermediate',
    readingTime: 8,
    excerpt: 'Confirmation bias, recency bias... và cách tránh.',
    content: `## 7 Thiên kiến Tư duy trong Trading

### 1. Confirmation Bias
Chỉ tìm tín hiệu ủng hộ ý mình → bỏ qua tín hiệu ngược.
**Cách tránh:** Luôn viết ra 2 kịch bản (bull + bear).

### 2. Recency Bias
Quá chú trọng vào lệnh gần nhất → thay đổi plan vội.
**Cách tránh:** Đánh giá theo 50 lệnh gần nhất, không phải 1 lệnh.

### 3. Loss Aversion
Thua $100 đau hơn thắng $100 vui → nới SL, chốt lãi sớm.
**Cách tránh:** Tập trung vào R-multiple, không phải $.

### 4. Anchoring
Bám vào mức giá đầu tiên thấy → không điều chỉnh.
**Cách tránh:** Phân tích lại mỗi ngày từ đầu.

### 5. Overconfidence
Sau chuỗi thắng → tăng risk, bớt phân tích.
**Cách tránh:** Giữ risk cố định bất kể kết quả.

### 6. Gambler's Fallacy
"Đã thua 3 lần rồi, lần sau chắc thắng" → sai.
**Cách tránh:** Mỗi lệnh độc lập, xác suất không nhớ.

### 7. Hindsight Bias
"Biết rồi, đáng lẽ nên..." → ảo tưởng có thể dự đoán.
**Cách tránh:** Journal TRƯỚC khi vào lệnh, không giải thích sau.`,
  },
  {
    slug: 'trend-following',
    title: 'Trend Following: Đi theo xu hướng',
    category: 'Structure',
    difficulty: 'Intermediate',
    readingTime: 7,
    excerpt: '"Trend is your friend" — nhưng làm thế nào?',
    content: `## Trend Following

### Xác định trend
1. **MA 200** — giá trên MA200 = uptrend
2. **Cấu trúc HH/HL** — uptrend rõ ràng
3. **ADX > 25** — trend mạnh

### Entry trong trend
- **Pullback đến MA20/50** — mua ở vùng hỗ trợ động
- **Breakout** — vào khi phá đỉnh gần nhất
- **Flag/Pennant** — continuation pattern

### Stop Loss trong trend
- Dưới swing low gần nhất (uptrend)
- Trên swing high gần nhất (downtrend)
- Trail stop theo MA20

### Khi nào trend kết thúc?
- Phá cấu trúc (LL trong uptrend)
- MA20 cắt MA50
- ADX < 20

### Quy tắc vàng
- **Không bao giờ bán ngược trend**
- **Pullback = cơ hội**, không phải lý do thoát
- **Trend dài hơn bạn nghĩ**`,
  },
  {
    slug: 'trading-plan-template',
    title: 'Template Trading Plan',
    category: 'Discipline',
    difficulty: 'Beginner',
    readingTime: 4,
    excerpt: 'Mẫu trading plan bạn nên điền mỗi ngày trước khi trade.',
    content: `## Template Trading Plan

### 1. Market Overview
- Trend hiện tại (D1): ___________
- S/R chính hôm nay: ___________
- Tin tức quan trọng: ___________

### 2. Setup hôm nay
- Setup 1: Type___ Entry___ SL___ TP___ R:R___
- Setup 2: Type___ Entry___ SL___ TP___ R:R___

### 3. Risk Management
- Max risk/lệnh: ___%
- Max risk/ngày: ___%
- Max lệnh/ngày: ___

### 4. Rules hôm nay
- [ ] Chỉ trade setup đã liệt kê
- [ ] SL đặt TRƯỚC khi vào lệnh
- [ ] Không trade trong tin tức
- [ ] Journal sau mỗi lệnh

### 5. Mindset check
- Cảm xúc hiện tại (1-10): ___
- Tôi đã ngủ đủ? ___
- Tôi có đang revenge trade? ___`,
  },
]

export const CATEGORIES: ArticleCategory[] = ['Psychology', 'Risk', 'Charts', 'Structure', 'Discipline']

export const CATEGORY_LABELS: Record<ArticleCategory, string> = {
  Psychology: '🧠 Tâm lý',
  Risk: '🛡️ Risk',
  Charts: '📊 Charts',
  Structure: '🏗️ Cấu trúc',
  Discipline: '📏 Kỷ luật',
}

export const DIFFICULTY_COLORS: Record<string, string> = {
  Beginner: 'text-emerald-400 bg-emerald-400/10',
  Intermediate: 'text-amber-400 bg-amber-400/10',
  Advanced: 'text-red-400 bg-red-400/10',
}
