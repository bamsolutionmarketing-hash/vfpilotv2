// ── Trader Personality Test — 40 questions, 4 dimensions, 16 archetypes ────────

export interface Question {
  id: number
  text: string
  options: string[]
}

export interface PersonalityResult {
  archetype: string
  title: string
  emoji: string
  description: string
  strengths: string[]
  weaknesses: string[]
  tips: string[]
  famousTrader: string
  coachingEmphasis: string
  dims: DimScores
}

export type DimScores = {
  discipline: number
  intuition: number
  risk: number
  patience: number
}

export const QUESTIONS: Question[] = [
  // Discipline (Q1–Q10)
  { id: 1,  text: 'Khi thị trường biến động mạnh, bạn thường:', options: ['Bám sát kế hoạch đã đề ra', 'Điều chỉnh nhẹ rồi tiếp tục', 'Thay đổi chiến thuật theo thị trường', 'Theo cảm xúc lúc đó'] },
  { id: 2,  text: 'Bạn đặt SL/TP trước khi vào lệnh:', options: ['Luôn luôn luôn', 'Thường xuyên', 'Thỉnh thoảng', 'Hiếm khi'] },
  { id: 3,  text: 'Sau 3 lệnh thua liên tiếp, bạn:', options: ['Dừng hẳn, review lại', 'Giảm lot size xuống', 'Tìm lệnh ngược để gỡ', 'Tăng lot để gỡ nhanh'] },
  { id: 4,  text: 'Bạn có quy tắc risk management rõ ràng:', options: ['Có, viết ra và tuân thủ', 'Có trong đầu nhưng không viết', 'Nắm ý chính thôi', 'Không có quy tắc cụ thể'] },
  { id: 5,  text: 'Khi thấy cơ hội "sure thing", bạn:', options: ['Vẫn kiểm tra theo checklist', 'Tăng lot một chút', 'Vào ngay không nghĩ nhiều', 'All-in vì cơ hội hiếm'] },
  { id: 6,  text: 'Bạn ghi chép journal sau mỗi session:', options: ['Chi tiết, có phân tích', 'Ngắn gọn, ghi kết quả', 'Thỉnh thoảng nhớ thì ghi', 'Không bao giờ'] },
  { id: 7,  text: 'Số lệnh tối đa bạn trade trong 1 ngày:', options: ['Có giới hạn nghiêm ngặt', 'Khoảng 3–5 lệnh', 'Tùy tâm trạng', 'Không giới hạn'] },
  { id: 8,  text: 'Khi trade đang lãi, bạn:', options: ['Chốt đúng kế hoạch', 'Chốt sớm cho chắc', 'Chạy trail stop', 'Giữ hy vọng lãi thêm'] },
  { id: 9,  text: 'Bạn review trading plan bao lâu một lần:', options: ['Hàng ngày', 'Hàng tuần', 'Hàng tháng', 'Chỉ khi thua nhiều'] },
  { id: 10, text: 'Bạn tuân thủ "không trade trong tin tức lớn":', options: ['Tuyệt đối', 'Thường xuyên', 'Thỉnh thoảng quên', 'Tin tức = cơ hội'] },
  // Intuition (Q11–Q20)
  { id: 11, text: 'Bạn ra quyết định trade dựa trên:', options: ['Phân tích kỹ thuật chi tiết', 'Kết hợp chart + linh cảm', 'Cảm giác thị trường', 'Theo đám đông'] },
  { id: 12, text: 'Khi chart "nói" khác với phân tích, bạn:', options: ['Tin phân tích 100%', 'Cân nhắc cả hai', 'Tin linh cảm hơn', 'Bỏ qua cả hai'] },
  { id: 13, text: 'Bạn có thể "cảm nhận" đảo chiều trước khi xảy ra:', options: ['Không, chỉ tin data', 'Đôi khi có linh cảm', 'Thường xuyên', 'Luôn tin vào linh cảm'] },
  { id: 14, text: 'Khi thấy pattern không quen, bạn:', options: ['Bỏ qua, chỉ trade pattern quen', 'Quan sát thêm', 'Thử lệnh nhỏ', 'Vào luôn vì spidey sense'] },
  { id: 15, text: 'Bạn tin vào "gut feeling" trong trading:', options: ['Không bao giờ', 'Đôi khi tham khảo', 'Thường xuyên', 'Là yếu tố quyết định'] },
  { id: 16, text: 'Bạn nhận ra market sentiment thay đổi khi nào:', options: ['Khi data cho thấy', 'Trước data một chút', 'Sớm hơn hầu hết người', 'Tự nhiên biết được'] },
  { id: 17, text: 'Bạn trade tốt nhất trong trạng thái:', options: ['Tỉnh táo, phân tích', 'Thư giãn, flow', 'Cảm xúc mạnh', 'Không để ý'] },
  { id: 18, text: 'Khi market "im lặng", bạn:', options: ['Đợi tín hiệu rõ ràng', 'Cảm nhận sức ép tích tụ', 'Muốn vào lệnh cho có', 'Không quan tâm'] },
  { id: 19, text: 'Bạn có trải nghiệm "déjà vu" với chart:', options: ['Không', 'Đôi khi', 'Thường xuyên', 'Rất hay gặp'] },
  { id: 20, text: 'Bạn chọn thời điểm vào lệnh dựa trên:', options: ['Setup kỹ thuật rõ ràng', 'Chart + linh cảm kết hợp', 'Cảm giác thời điểm đúng', 'Ngẫu nhiên'] },
  // Risk Tolerance (Q21–Q30)
  { id: 21, text: 'Risk tối đa bạn chấp nhận trên 1 lệnh:', options: ['<1% account', '1–2% account', '3–5% account', '>5% account'] },
  { id: 22, text: 'Bạn sử dụng đòn bẩy (leverage) bao nhiêu:', options: ['1:1 – 1:10', '1:10 – 1:50', '1:50 – 1:100', '>1:100'] },
  { id: 23, text: 'Khi account giảm 20%, bạn:', options: ['Dừng hoàn toàn, review', 'Giảm risk đáng kể', 'Tăng risk để gỡ', 'Gửi thêm tiền'] },
  { id: 24, text: 'Bạn có bao nhiêu vị thế mở cùng lúc:', options: ['1–2', '3–5', '6–10', '>10'] },
  { id: 25, text: 'Bạn trade loại tài sản nào:', options: ['Chỉ 1–2 quen thuộc', '3–5 loại', 'Bất cứ gì biến động', 'Tất cả mọi thứ'] },
  { id: 26, text: 'Khi lệnh đang lỗ, bạn:', options: ['Cắt lỗ đúng SL', 'Mở vị thế ngược chiều', 'Nới SL ra', 'Xoá SL hy vọng quay lại'] },
  { id: 27, text: 'Bạn cảm thấy thế nào về drawdown:', options: ['Không chấp nhận >10%', 'Chấp nhận tới 20%', 'Chấp nhận tới 30%', 'Drawdown = cơ hội'] },
  { id: 28, text: 'Sau khi chốt lãi lớn, bạn:', options: ['Rút lợi nhuận', 'Tiếp tục trade bình thường', 'Tăng lot vì đang hot', 'All-in lần nữa'] },
  { id: 29, text: 'Bạn có quỹ dự phòng riêng cho trading:', options: ['Có, tách biệt hoàn toàn', 'Có nhưng hay xài lẫn', 'Không cần', 'Toàn bộ account là dự phòng'] },
  { id: 30, text: 'Mục tiêu lợi nhuận hàng tháng:', options: ['1–5% ổn định', '5–15%', '15–30%', '>30% hoặc không trade'] },
  // Patience (Q31–Q40)
  { id: 31, text: 'Bạn đợi setup hoàn hảo bao lâu:', options: ['Sẵn sàng đợi cả ngày', 'Vài giờ', 'Vài chục phút', 'Vào ngay khi có ý tưởng'] },
  { id: 32, text: 'Khi không có setup, bạn:', options: ['Đóng chart, làm việc khác', 'Quan sát nhưng không vào', 'Tìm setup trên TF nhỏ hơn', 'Vào lệnh cho đỡ buồn'] },
  { id: 33, text: 'Bạn giữ lệnh thắng bao lâu:', options: ['Đúng kế hoạch, có thể hàng ngày', 'Trail stop, để chạy', 'Chốt nhanh cho chắc', 'Chốt ngay khi thấy lãi'] },
  { id: 34, text: 'Bạn trade timeframe nào chính:', options: ['D1/W1', 'H4/H1', 'M15/M5', 'M1/Tick'] },
  { id: 35, text: 'Sau khi vào lệnh, bạn check chart:', options: ['Theo lịch trình định kỳ', 'Thỉnh thoảng', 'Thường xuyên', 'Liên tục không rời mắt'] },
  { id: 36, text: 'Bạn có thể không trade cả tuần:', options: ['Dễ dàng, nếu không có setup', 'Khó nhưng làm được', 'Rất khó', 'Không bao giờ, phải có lệnh'] },
  { id: 37, text: 'Khi market sideways, bạn:', options: ['Đợi patiently', 'Vẽ S/R chờ breakout', 'Scalping trong range', 'Bực mình, muốn action'] },
  { id: 38, text: 'Bạn chuẩn bị trước session bao lâu:', options: ['30+ phút review kỹ', '10–15 phút', 'Nhanh lướt qua', 'Không chuẩn bị'] },
  { id: 39, text: 'Bạn có "fear of missing out" khi:', options: ['Hiếm khi', 'Đôi khi thấy người khác lãi', 'Thường xuyên', 'Luôn luôn'] },
  { id: 40, text: 'Mục tiêu trading trong 1 năm:', options: ['Phát triển kỹ năng ổn định', 'Lợi nhuận ổn định', 'Nhân đôi account', 'Giàu nhanh'] },
]

// ── 16 Archetypes (D-I-R-P: low/high each) ────────────────────────────────────
type Dim = 'low' | 'high'
type Key = `${Dim}-${Dim}-${Dim}-${Dim}`

const ARCHETYPES: Record<Key, Omit<PersonalityResult, 'dims'>> = {
  'high-high-high-high': { archetype: 'the-sentinel', title: 'Người Gác Đêm', emoji: '🦉', description: 'Kỷ luật thép, linh cảm sắc bén, dám rủi ro có tính toán, kiên nhẫn vô tận. Bạn là trader hoàn hảo nhất — nhưng cẩn thận không quá cứng nhắc.', strengths: ['Kỷ luật tuyệt đối', 'Linh cảm chính xác', 'Quản lý rủi ro giỏi', 'Kiên nhẫn đỉnh cao'], weaknesses: ['Có thể bỏ lỡ cơ hội hiếm', 'Quá thận trọng đôi khi', 'Áp lực hoàn hảo', 'Khó thích ứng nhanh'], tips: ['Thỉnh thoảng cho phép calculated gamble', 'Review xem có quá bảo thủ không', 'Chia sẻ kinh nghiệm', 'Thử strategy mới với lot nhỏ'], famousTrader: 'Paul Tudor Jones', coachingEmphasis: 'Linh hoạt hóa — cho phép rủi ro có kiểm soát hơn' },
  'high-high-high-low': { archetype: 'the-hawk', title: 'Con Diều Hâu', emoji: '🦅', description: 'Kỷ luật + linh cảm + dám rủi ro nhưng thiếu kiên nhẫn. Bạn là sniper nhanh nhẹn — vào lệnh chính xác, ra nhanh.', strengths: ['Nhanh nhẹn quyết đoán', 'Linh cảm tốt', 'Dám rủi ro khi cần', 'Kỷ luật vào lệnh'], weaknesses: ['Thiếu kiên nhẫn', 'Vào quá sớm', 'Scalping quá nhiều', 'Burnout nhanh'], tips: ['Đợi confirmation thêm 1 nến', 'Giới hạn số lệnh/ngày', 'Kết hợp H1+ timeframe', 'Meditation trước session'], famousTrader: 'Linda Raschke', coachingEmphasis: 'Kiên nhẫn — đợi confirmation trước khi vào lệnh' },
  'high-high-low-high': { archetype: 'the-owl', title: 'Con Cú', emoji: '🦉', description: 'Kỷ luật, linh cảm, bảo thủ, kiên nhẫn. Bạn là vị sư thầy tĩnh lặng — chỉ ra tay khi chắc chắn 100%.', strengths: ['Kỷ luật thép', 'Linh cảm tinh tế', 'Bảo vệ vốn tốt', 'Kiên nhẫn vô hạn'], weaknesses: ['Quá bảo thủ', 'Bỏ lỡ nhiều cơ hội', 'Thiếu dám rủi ro', 'Chậm thích ứng'], tips: ['Tăng risk 0.5% trên setup tốt', 'Thử 1-2 lệnh aggressive/tháng', 'Mục tiêu lợi nhuận cao hơn', 'Review: đã bỏ lỡ bao nhiêu?'], famousTrader: 'Jesse Livermore', coachingEmphasis: 'Dám rủi ro hơn — tăng position size khi setup tốt' },
  'high-high-low-low': { archetype: 'the-fox', title: 'Con Cáo', emoji: '🦊', description: 'Kỷ luật + linh cảm nhưng bảo thủ và thiếu kiên nhẫn — trade nhanh, chắc, ít rủi ro. Scalper tinh ranh nhưng dễ stress.', strengths: ['Nhanh trí', 'Kỷ luật nhỏ gọn', 'Linh cảm nhạy', 'Bảo vệ vốn'], weaknesses: ['Scalping quá nhiều', 'Stress cao', 'Bỏ lỡ xu hướng lớn', 'Kiên nhẫn thấp'], tips: ['Dành 20% thời gian cho swing trade', 'Tập đợi setup H1+', 'Giảm số lệnh, tăng chất lượng', 'Nghỉ giữa session'], famousTrader: 'Ray Dalio', coachingEmphasis: 'Mở rộng timeframe — thử swing trade thay vì chỉ scalping' },
  'high-low-high-high': { archetype: 'the-knight', title: 'Hiệp Sĩ', emoji: '⚔️', description: 'Kỷ luật thép, phân tích thuần, dám rủi ro, kiên nhẫn. Bạn là chiến binh tuân thủ — đáng gờm nhưng thiếu linh hoạt.', strengths: ['Kỷ luật tuyệt đối', 'Quản lý rủi ro tốt', 'Kiên nhẫn đợi setup', 'Phân tích vững'], weaknesses: ['Thiếu linh cảm', 'Cứng nhắc với plan', 'Bỏ lỡ tín hiệu phi KT', 'Khó thay đổi strategy'], tips: ['Lắng nghe linh cảm 10% thời gian', 'Thử nới SL một chút khi có lý do', 'Đọc về market sentiment', 'Cho phép 1 intuition trade/tuần'], famousTrader: 'Ed Seykota', coachingEmphasis: 'Phát triển linh cảm — kết hợp phân tích với trực giác' },
  'high-low-high-low': { archetype: 'the-soldier', title: 'Chiến Binh', emoji: '🗡️', description: 'Kỷ luật, phân tích, dám rủi ro, thiếu kiên nhẫn. Day trader quyết đoán — hiệu quả nhưng dễ overtrade.', strengths: ['Kỷ luật vào lệnh', 'Dám rủi ro', 'Nhanh nhẹn', 'Phân tích rõ ràng'], weaknesses: ['Thiếu kiên nhẫn', 'Overtrade', 'Bỏ lỡ xu hướng dài', 'Không tin linh cảm'], tips: ['Giới hạn 5 lệnh/ngày', 'Thử giữ lệnh qua đêm 1 lần/tuần', 'Để ý sentiment', 'Tập đợi pullback'], famousTrader: 'Marty Schwartz', coachingEmphasis: 'Giới hạn số lệnh — chất lượng hơn số lượng' },
  'high-low-low-high': { archetype: 'the-monk', title: 'Thiền Sư', emoji: '🧘', description: 'Kỷ luật, bảo thủ, kiên nhẫn, phân tích thuần. Vị sư bình thản — bảo vệ vốn tốt nhưng phát triển chậm.', strengths: ['Kỷ luật tuyệt đối', 'Bảo vệ vốn giỏi', 'Kiên nhẫn vô tận', 'Tâm lý ổn định'], weaknesses: ['Quá bảo thủ', 'Lợi nhuận thấp', 'Bỏ lỡ cơ hội lớn', 'Chậm thích ứng'], tips: ['Tăng risk lên 1-2% trên setup tốt', 'Mục tiêu lợi nhuận thực tế hơn', 'Thử 1 strategy mới/quý', 'Review: có đang trading sợ hãi?'], famousTrader: 'Warren Buffett', coachingEmphasis: 'Tăng rủi ro có kiểm soát — chấp nhận drawdown nhỏ để tăng lợi nhuận' },
  'high-low-low-low': { archetype: 'the-clerk', title: 'Thư Ký', emoji: '📋', description: 'Kỷ luật, bảo thủ, thiếu kiên nhẫn, phân tích thuần. Trader an toàn nhưng hiệu suất thấp — cần bứt phá.', strengths: ['Kỷ luật ổn', 'Bảo vệ vốn', 'Phân tích bài bản', 'Có quy tắc rõ ràng'], weaknesses: ['Lợi nhuận thấp', 'Thiếu kiên nhẫn', 'Quá an toàn', 'Không dám rủi ro'], tips: ['Tăng risk 0.5% mỗi tháng', 'Tập đợi setup tốt hơn', 'Thử swing trade', 'Đặt target lợi nhuận cao hơn'], famousTrader: 'Benjamin Graham', coachingEmphasis: 'Bứt phá khỏi vùng an toàn — tăng risk dần trên setup tốt' },
  'low-high-high-high': { archetype: 'the-wolf', title: 'Sói Già', emoji: '🐺', description: 'Linh cảm sắc bén, dám rủi ro, kiên nhẫn — nhưng thiếu kỷ luật. Tài năng thiên bẩm nhưng tự hủy bằng cách không tuân thủ.', strengths: ['Linh cảm xuất sắc', 'Dám rủi ro', 'Kiên nhẫn đợi', 'Nhận diện cơ hội tốt'], weaknesses: ['Thiếu kỷ luật', 'Không tuân thủ SL', 'Dễ emotional trade', 'Kết quả không ổn định'], tips: ['VIẾT RA trading plan mỗi ngày', 'Cài SL tự động, KHÔNG xoá', 'Tìm accountability partner', 'Dùng checklist trước mỗi lệnh'], famousTrader: 'George Soros', coachingEmphasis: 'Kỷ luật hóa — biến linh cảm thành hệ thống có quy tắc' },
  'low-high-high-low': { archetype: 'the-tiger', title: 'Con Hổ', emoji: '🐅', description: 'Linh cảm + rủi ro + thiếu kiên nhẫn — không kỷ luật. Hunter bản năng — lợi nhuận lớn nhưng cũng thua lớn.', strengths: ['Linh cảm mạnh', 'Dám rủi ro lớn', 'Nhanh nhẹn', 'Bắt được xu hướng'], weaknesses: ['Không kỷ luật', 'Overtrade nghiêm trọng', 'Drawdown sâu', 'Không kiểm soát rủi ro'], tips: ['SL BẮT BUỘC, không ngoại lệ', 'Giới hạn 3 lệnh/ngày', 'Journal BẮT BUỘC', 'Nghỉ 24h sau 3 lỗ liên tiếp'], famousTrader: 'Jesse Livermore (sớm)', coachingEmphasis: 'Kiểm soát rủi ro — SL bắt buộc, giới hạn lệnh/ngày' },
  'low-high-low-high': { archetype: 'the-cat', title: 'Con Mèo', emoji: '🐱', description: 'Linh cảm tốt, bảo thủ, kiên nhẫn — nhưng thiếu kỷ luật. Sniper chờ đợi nhưng hay bẻ quy tắc lúc cuối.', strengths: ['Linh cảm tốt', 'Bảo vệ vốn', 'Kiên nhẫn đợi', 'Chọn lọc cơ hội'], weaknesses: ['Thiếu kỷ luật', 'Bẻ SL khi sợ', 'Chốt lãi quá sớm', 'Không nhất quán'], tips: ['Trail stop thay vì chốt thủ công', 'Để lệnh chạy đúng plan', 'KHÔNG nới SL', 'Review mỗi tuần: vi phạm mấy lần?'], famousTrader: 'Bruce Kovner', coachingEmphasis: 'Nhất quán — tuân thủ plan, không bẻ quy tắc' },
  'low-high-low-low': { archetype: 'the-rabbit', title: 'Con Thỏ', emoji: '🐇', description: 'Linh cảm, bảo thủ, thiếu kiên nhẫn, không kỷ luật. Nhảy vào rồi nhảy ra — cần cấu trúc nghiêm ngặt.', strengths: ['Linh cảm nhanh', 'Không rủi ro lớn', 'Nhanh phản ứng', 'Nhạy bén'], weaknesses: ['Không kỷ luật', 'Scalping vô tổ chức', 'Chốt quá sớm', 'Kết quả ngẫu nhiên'], tips: ['Chỉ trade 1 TF duy nhất', 'Đợi ít nhất 15 phút giữa các lệnh', 'Chỉ trade 2h/ngày', 'Cài alert thay vì ngồi canh'], famousTrader: 'Andrew Aziz', coachingEmphasis: 'Cấu trúc hóa — giới hạn timeframe, giờ trade, số lệnh' },
  'low-low-high-high': { archetype: 'the-bull', title: 'Con Bò', emoji: '🐂', description: 'Dám rủi ro, kiên nhẫn, nhưng không kỷ luật hay linh cảm. Power trader dựa vào sức chịu đựng — cần thêm kỹ năng.', strengths: ['Chịu rủi ro tốt', 'Kiên nhẫn', 'Không sợ drawdown', 'Trung thành với xu hướng'], weaknesses: ['Thiếu kỷ luật', 'Không linh cảm', 'Hold lỗ quá lâu', 'Không plan rõ ràng'], tips: ['VIẾT trading plan trước mỗi tuần', 'Cắt lỗ NGAY khi chạm SL', 'Học technical analysis cơ bản', 'Giảm risk xuống 1%/lệnh'], famousTrader: 'Michael Marcus', coachingEmphasis: 'Kỷ luật + kỹ năng — viết plan, cắt lỗ đúng SL' },
  'low-low-high-low': { archetype: 'the-boar', title: 'Lợn Rừng', emoji: '🐗', description: 'Dám rủi ro, thiếu kiên nhẫn, không kỷ luật, không linh cảm. Gambler thuần túy — cần thay đổi triệt để.', strengths: ['Dám rủi ro', 'Nhanh nhẹn', 'Không sợ thua', 'Năng lượng cao'], weaknesses: ['Gambling mentality', 'Không kỷ luật', 'Không linh cảm', 'Overtrade nghiêm trọng'], tips: ['NGƯNG TRADE 1 TUẦN — chỉ quan sát', 'Học risk management từ đầu', 'SL bắt buộc 100%', 'Demo account trước khi live lại'], famousTrader: 'Barbara Rockefeller (cảnh báo)', coachingEmphasis: 'Ngừng gambling — demo account, SL bắt buộc, nghỉ trade 1 tuần' },
  'low-low-low-high': { archetype: 'the-turtle', title: 'Con Rùa', emoji: '🐢', description: 'Kiên nhẫn, bảo thủ, nhưng thiếu kỷ luật và linh cảm. Chờ đợi tốt nhưng không biết khi nào ra tay — cần phương pháp.', strengths: ['Kiên nhẫn', 'Không rủi ro bừa', 'Bảo vệ vốn', 'Không FOMO'], weaknesses: ['Thiếu kỷ luật', 'Không linh cảm', 'Quá thụ động', 'Bỏ lỡ mọi cơ hội'], tips: ['Học 3 pattern cơ bản + chỉ trade chúng', 'Tạo checklist: vào khi đủ 3/5 điều kiện', 'Đặt reminder xem chart 2 lần/ngày', 'Bắt đầu với demo account'], famousTrader: 'Richard Dennis (Turtle Traders)', coachingEmphasis: 'Phương pháp hóa — học pattern, tạo checklist, trade theo quy tắc' },
  'low-low-low-low': { archetype: 'the-fish', title: 'Con Cá', emoji: '🐟', description: 'Thiếu mọi yếu tố — nhưng ĐÂY LÀ ĐIỂM XUẤT PHÁT. Ai cũng bắt đầu từ đây. Điều quan trọng là bạn đang làm test này!', strengths: ['Đang tự nhận thức', 'Muốn cải thiện', 'Mở lòng với học hỏi', 'Chưa có thói quen xấu'], weaknesses: ['Thiếu kỷ luật', 'Không linh cảm', 'Không quản lý rủi ro', 'Thiếu kiên nhẫn'], tips: ['Bắt đầu với 1 thói quen: VIẾT JOURNAL', 'Học 1 strategy → practice 100 lần', 'Demo account ít nhất 3 tháng', 'Đọc "Trading in the Zone"'], famousTrader: 'Mark Douglas (tác giả)', coachingEmphasis: 'Xây nền tảng — journal, 1 strategy, demo account 3 tháng' },
}

export function calculatePersonality(answers: number[]): PersonalityResult {
  const sum = (start: number, end: number) =>
    answers.slice(start, end).reduce((a, b) => a + b, 0)

  const dims: DimScores = {
    discipline: Math.round((sum(0, 10) / 30) * 10),
    intuition:  Math.round((sum(10, 20) / 30) * 10),
    risk:       Math.round((sum(20, 30) / 30) * 10),
    patience:   Math.round((sum(30, 40) / 30) * 10),
  }

  const d: Dim = dims.discipline >= 5 ? 'high' : 'low'
  const i: Dim = dims.intuition  >= 5 ? 'high' : 'low'
  const r: Dim = dims.risk       >= 5 ? 'high' : 'low'
  const p: Dim = dims.patience   >= 5 ? 'high' : 'low'

  const key: Key = `${d}-${i}-${r}-${p}`
  const arch = ARCHETYPES[key] ?? ARCHETYPES['low-low-low-low']!

  return { ...arch, dims }
}
