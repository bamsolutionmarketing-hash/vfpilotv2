// ── Learning Articles — 50 Microlearning Lessons ─────────────────────────────

export type ArticleCategory = 'Psychology' | 'Risk' | 'Charts' | 'Structure' | 'Discipline' | 'Journal' | 'Operations' | 'Systems'
export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced'

export interface Article {
  slug: string
  title: string
  nameVi: string
  category: ArticleCategory
  difficulty: DifficultyLevel
  readingTime: number
  excerpt: string
  content: string
  lessonNumber: number
}

export const ARTICLES: Article[] = [
  // === BEGINNER (Bài 1–18) ===
  {
    slug: 'trading-la-tro-choi-xac-suat',
    title: 'Bài 1. Trading là trò chơi xác suất',
    nameVi: 'Trading là trò chơi xác suất',
    category: 'Psychology',
    difficulty: 'Beginner',
    readingTime: 3,
    lessonNumber: 1,
    excerpt: 'Trading thực chất là trò chơi xác suất: bạn không cần đúng ở mọi lệnh.',
    content: `## Trading là trò chơi xác suất

Trader mới thường nghĩ trading là đoán đúng hướng giá. Đó là tư duy sai ngay từ đầu. Trading thực chất là trò chơi xác suất: bạn không cần đúng ở mọi lệnh, bạn chỉ cần có một quy trình mà sau nhiều lệnh, lợi thế dương xuất hiện. Khi hiểu điều này, bạn sẽ bớt ám ảnh với từng lệnh thắng thua riêng lẻ và tập trung hơn vào chất lượng hệ thống.

**Thực hành 1 phút:** Viết ra câu này: *"Một lệnh không nói lên năng lực của tôi."*`,
  },
  {
    slug: 'dung-danh-gia-ban-than-bang-mot-lenh',
    title: 'Bài 2. Đừng đánh giá bản thân bằng một lệnh',
    nameVi: 'Đừng đánh giá bản thân bằng một lệnh',
    category: 'Psychology',
    difficulty: 'Beginner',
    readingTime: 3,
    lessonNumber: 2,
    excerpt: 'Một lệnh thắng không chứng minh bạn giỏi. Một lệnh thua cũng không chứng minh bạn tệ.',
    content: `## Đừng đánh giá bản thân bằng một lệnh

Một lệnh thắng không chứng minh bạn giỏi. Một lệnh thua cũng không chứng minh bạn tệ. Sai lầm phổ biến của trader mới là gắn cảm xúc cá nhân vào kết quả ngắn hạn. Điều đó làm bạn kiêu ngạo sau vài lệnh lời và mất niềm tin sau vài lệnh lỗ. Cách tiếp cận đúng là đánh giá bản thân qua chuỗi thực thi: bạn có vào đúng plan không, có đúng điểm cắt lỗ không, có giữ đúng kỷ luật không.

**Thực hành 2 phút:** Sau lệnh gần nhất, chỉ chấm điểm "đúng quy trình" hoặc "sai quy trình".`,
  },
  {
    slug: 'fomo-la-chi-phi-vo-hinh',
    title: 'Bài 3. FOMO là chi phí vô hình lớn nhất',
    nameVi: 'FOMO là chi phí vô hình lớn nhất',
    category: 'Psychology',
    difficulty: 'Beginner',
    readingTime: 3,
    lessonNumber: 3,
    excerpt: 'FOMO không chỉ làm bạn vào lệnh muộn. Nó còn làm bạn mất cấu trúc tư duy.',
    content: `## FOMO là chi phí vô hình lớn nhất

FOMO không chỉ làm bạn vào lệnh muộn. Nó còn làm bạn mất cấu trúc tư duy. Khi thấy giá chạy mạnh, bạn sợ mất cơ hội nên vào theo cảm xúc. Vấn đề là lệnh đó thường có stop loss xấu, tỷ lệ risk/reward kém, và tâm lý bị đẩy lên rất cao. Trader có hệ thống luôn hiểu rằng thị trường sẽ còn cơ hội khác.

**Thực hành 1 phút:** Đặt rule: *"Bỏ lỡ setup vẫn tốt hơn vào sai setup."*`,
  },
  {
    slug: 'revenge-trade-khong-phai-ban-linh',
    title: 'Bài 4. Revenge trade không phải bản lĩnh',
    nameVi: 'Revenge trade không phải bản lĩnh',
    category: 'Psychology',
    difficulty: 'Beginner',
    readingTime: 4,
    lessonNumber: 4,
    excerpt: 'Sau một lệnh thua, nhiều trader muốn vào lệnh ngay để lấy lại tiền.',
    content: `## Revenge trade không phải bản lĩnh

Sau một lệnh thua, nhiều trader muốn vào lệnh ngay để lấy lại tiền. Đó không phải sự quyết đoán, mà là phản ứng cảm xúc. Revenge trade khiến bạn tăng khối lượng sai lúc, bỏ qua điều kiện vào lệnh, và hành động như đang chiến đấu với thị trường. Trong thực tế, bạn đang chiến đấu với chính cái tôi của mình.

**Thực hành 3 phút:** Tạo quy tắc: thua 2 lệnh liên tiếp thì nghỉ ít nhất 30 phút.`,
  },
  {
    slug: 'khong-lenh-nao-dang-de-all-in',
    title: 'Bài 5. Không có lệnh nào đáng để all-in',
    nameVi: 'Không có lệnh nào đáng để all-in',
    category: 'Risk',
    difficulty: 'Beginner',
    readingTime: 3,
    lessonNumber: 5,
    excerpt: 'Một lệnh đẹp không có nghĩa là lệnh chắc thắng.',
    content: `## Không có lệnh nào đáng để all-in

Một lệnh đẹp không có nghĩa là lệnh chắc thắng. Khi bạn dồn quá nhiều vốn vào một vị thế, bạn biến trading thành cờ bạc. Càng risk lớn, tâm lý càng méo. Bạn sẽ khó giữ kỷ luật, khó chấp nhận stop loss, và dễ can thiệp lệnh giữa chừng. Trader sống lâu là trader hiểu rằng bảo toàn năng lực chiến đấu quan trọng hơn lợi nhuận nhất thời.

**Thực hành 2 phút:** Viết mức rủi ro tối đa mỗi lệnh và cam kết không vượt quá.`,
  },
  {
    slug: 'stop-loss-la-cong-cu-bao-ve',
    title: 'Bài 6. Stop loss là công cụ bảo vệ, không phải sự xúc phạm',
    nameVi: 'Stop loss là công cụ bảo vệ',
    category: 'Risk',
    difficulty: 'Beginner',
    readingTime: 3,
    lessonNumber: 6,
    excerpt: 'Stop loss không sinh ra để làm bạn khó chịu. Nó sinh ra để giữ bạn còn vốn.',
    content: `## Stop loss là công cụ bảo vệ, không phải sự xúc phạm

Nhiều người ghét stop loss vì cảm thấy bị thị trường "đá ra" rồi giá quay đầu. Nhưng stop loss không sinh ra để làm bạn khó chịu. Nó sinh ra để giữ bạn còn vốn. Một trader không dùng stop loss đang tự đặt mình vào trạng thái chỉ cần một sai lầm là mất nhiều tháng hoặc nhiều năm để phục hồi.

**Thực hành 2 phút:** Với mỗi setup, hãy trả lời trước: *"Ý tưởng này sai ở đâu?"*`,
  },
  {
    slug: 'lo-la-mot-phan-cua-nghe',
    title: 'Bài 7. Lỗ là một phần của nghề',
    nameVi: 'Lỗ là một phần của nghề',
    category: 'Psychology',
    difficulty: 'Beginner',
    readingTime: 2,
    lessonNumber: 7,
    excerpt: 'Người mới coi lỗ là thất bại. Trader trưởng thành coi lỗ là chi phí hoạt động.',
    content: `## Lỗ là một phần của nghề

Người mới coi lỗ là thất bại. Trader trưởng thành coi lỗ là chi phí hoạt động. Tư duy này thay đổi toàn bộ cách bạn phản ứng với thị trường. Nếu đã xác định trước rủi ro và lệnh vẫn bị hit stop loss, đó không phải sai lầm đạo đức hay năng lực. Đó là kết quả nằm trong vùng chấp nhận được.

**Thực hành 1 phút:** Đổi câu "Tôi thua rồi" thành "Tôi vừa trả chi phí cho quá trình".`,
  },
  {
    slug: 'ky-luat-quan-trong-hon-hung-phan',
    title: 'Bài 8. Kỷ luật quan trọng hơn hưng phấn',
    nameVi: 'Kỷ luật quan trọng hơn hưng phấn',
    category: 'Discipline',
    difficulty: 'Beginner',
    readingTime: 3,
    lessonNumber: 8,
    excerpt: 'Động lực có thể giúp bạn học vài ngày. Kỷ luật mới giúp bạn tồn tại nhiều năm.',
    content: `## Kỷ luật quan trọng hơn hưng phấn

Động lực có thể giúp bạn học vài ngày. Kỷ luật mới giúp bạn tồn tại nhiều năm. Rất nhiều trader chỉ giao dịch tốt khi tâm trạng tốt. Điều đó không bền. Hệ thống chuyên nghiệp cần được thực thi cả khi bạn thấy hưng phấn, chán nản hay mệt mỏi.

**Thực hành 3 phút:** Tạo checklist 3 dòng: xu hướng, điểm vào, điểm vô hiệu hóa.`,
  },
  {
    slug: 'khong-giao-dich-khi-dau-oc-nhieu',
    title: 'Bài 9. Không giao dịch khi đầu óc nhiễu',
    nameVi: 'Không giao dịch khi đầu óc nhiễu',
    category: 'Psychology',
    difficulty: 'Beginner',
    readingTime: 2,
    lessonNumber: 9,
    excerpt: 'Thiếu ngủ, bực bội, áp lực tiền bạc — tất cả đều làm chất lượng quyết định giảm mạnh.',
    content: `## Không giao dịch khi đầu óc nhiễu

Thiếu ngủ, bực bội, tranh cãi cá nhân, áp lực tiền bạc — tất cả đều làm chất lượng quyết định giảm mạnh. Vấn đề là trader thường không nhận ra mình đang giao dịch để giải tỏa cảm xúc chứ không phải để kiếm tiền. Thị trường phạt rất nặng kiểu hành vi này.

**Thực hành 1 phút:** Tự chấm trạng thái hôm nay từ 1 đến 10. Dưới 6 điểm thì đứng ngoài.`,
  },
  {
    slug: 'dung-trade-de-chung-minh-minh-dung',
    title: 'Bài 10. Đừng trade để chứng minh mình đúng',
    nameVi: 'Đừng trade để chứng minh mình đúng',
    category: 'Psychology',
    difficulty: 'Beginner',
    readingTime: 3,
    lessonNumber: 10,
    excerpt: 'Cái tôi là một gánh nặng trong trading.',
    content: `## Đừng trade để chứng minh mình đúng

Cái tôi là một gánh nặng trong trading. Khi bạn muốn chứng minh mình đúng, bạn sẽ cố giữ lệnh lâu hơn mức cần thiết, dời stop loss, hoặc bỏ qua dữ kiện mới. Trong khi đó, trader thực chiến chỉ cần biết: ý tưởng này còn hợp lệ hay không? Thị trường không thưởng cho người đúng về mặt lý thuyết.

**Thực hành 2 phút:** Ghi nhớ câu này: *"Tôi không cần đúng, tôi cần nhất quán."*`,
  },
  {
    slug: 'it-lenh-tot-hon-nhieu-lenh',
    title: 'Bài 11. Ít lệnh tốt hơn nhiều lệnh',
    nameVi: 'Ít lệnh tốt hơn nhiều lệnh',
    category: 'Discipline',
    difficulty: 'Beginner',
    readingTime: 3,
    lessonNumber: 11,
    excerpt: 'Nhiều người ngộ nhận rằng muốn kiếm nhiều tiền thì phải giao dịch nhiều.',
    content: `## Ít lệnh tốt hơn nhiều lệnh

Nhiều người ngộ nhận rằng muốn kiếm nhiều tiền thì phải giao dịch nhiều. Thực tế, trade quá nhiều thường chỉ phản ánh sự mất kiểm soát. Mỗi lệnh đều tiêu tốn năng lượng nhận thức. Khi bạn vào quá dày, chất lượng phân tích giảm, tâm lý phân mảnh, và sai số tăng lên.

**Thực hành 2 phút:** Đặt giới hạn số lệnh tối đa trong ngày.`,
  },
  {
    slug: 'nhat-ky-giao-dich-la-tam-guong',
    title: 'Bài 12. Nhật ký giao dịch là tấm gương trung thực',
    nameVi: 'Nhật ký giao dịch là tấm gương trung thực',
    category: 'Discipline',
    difficulty: 'Beginner',
    readingTime: 5,
    lessonNumber: 12,
    excerpt: 'Không ai nhớ chính xác mình đã hành xử thế nào trong 20 lệnh gần nhất.',
    content: `## Nhật ký giao dịch là tấm gương trung thực

Không ai nhớ chính xác mình đã hành xử thế nào trong 20 lệnh gần nhất. Bộ não luôn có xu hướng tự bào chữa. Nhật ký giao dịch chặn điều đó lại. Khi bạn ghi lý do vào lệnh, điểm stop loss, điểm chốt lời, trạng thái tâm lý và kết quả, bạn sẽ thấy mô hình sai lầm lặp đi lặp lại.

**Thực hành 5 phút:** Ghi lại lệnh gần nhất theo 4 mục: lý do vào, risk, cảm xúc, kết quả.`,
  },
  {
    slug: 'moi-lenh-phai-co-ly-do-ro-rang',
    title: 'Bài 13. Mỗi lệnh phải có lý do rõ ràng',
    nameVi: 'Mỗi lệnh phải có lý do rõ ràng',
    category: 'Discipline',
    difficulty: 'Beginner',
    readingTime: 2,
    lessonNumber: 13,
    excerpt: 'Nếu bạn không thể nói rõ tại sao vào lệnh trong một câu ngắn, khả năng cao bạn đang vào theo cảm giác.',
    content: `## Mỗi lệnh phải có lý do rõ ràng

Nếu bạn không thể nói rõ tại sao vào lệnh trong một câu ngắn, khả năng cao bạn đang vào theo cảm giác. Trader mới thường bị hấp dẫn bởi chuyển động giá mạnh mà quên mất cấu trúc, bối cảnh và điểm vô hiệu hóa. Quy tắc vận hành hiệu quả là: lý do vào lệnh phải đủ đơn giản để nhìn lại vẫn hiểu chính mình đang làm gì.

**Thực hành 2 phút:** Viết lý do vào lệnh trong tối đa 15 từ.`,
  },
  {
    slug: 'cho-doi-cung-la-mot-vi-the',
    title: 'Bài 14. Chờ đợi cũng là một vị thế',
    nameVi: 'Chờ đợi cũng là một vị thế',
    category: 'Discipline',
    difficulty: 'Beginner',
    readingTime: 2,
    lessonNumber: 14,
    excerpt: 'Đứng ngoài đúng lúc chính là một quyết định có giá trị.',
    content: `## Chờ đợi cũng là một vị thế

Nhiều trader nghĩ đứng ngoài là "không làm gì". Sai. Đứng ngoài đúng lúc chính là một quyết định có giá trị. Bạn không cần phải tham gia thị trường mỗi ngày để chứng minh mình là trader. Đôi khi, lợi nhuận lớn nhất là tránh được một chuỗi lệnh chất lượng kém.

**Thực hành 1 phút:** Thêm vào checklist: *"Không có lợi thế rõ ràng = không có lệnh."*`,
  },
  {
    slug: 'dung-dung-tien-sinh-hoat-de-trade',
    title: 'Bài 15. Đừng dùng tiền sinh hoạt để trade',
    nameVi: 'Đừng dùng tiền sinh hoạt để trade',
    category: 'Risk',
    difficulty: 'Beginner',
    readingTime: 3,
    lessonNumber: 15,
    excerpt: 'Khi bạn dùng tiền thuê nhà, tiền nuôi gia đình để giao dịch, bạn đã thua về mặt tâm lý trước khi vào lệnh.',
    content: `## Đừng dùng tiền sinh hoạt để trade

Khi bạn dùng tiền thuê nhà, tiền nuôi gia đình hoặc quỹ khẩn cấp để giao dịch, bạn đã thua về mặt tâm lý trước khi vào lệnh. Bởi khi đó, mỗi biến động giá không còn là biến động thị trường mà trở thành áp lực sinh tồn. Trader trong trạng thái này thường cắt lệnh sớm, giữ lệnh lỗ quá lâu hoặc vào lệnh bốc đồng.

**Thực hành 3 phút:** Xác định rõ phần vốn có thể mất mà không ảnh hưởng đời sống.`,
  },
  {
    slug: 'ky-vong-phi-thuc-te-la-mam-cua-chay-tk',
    title: 'Bài 16. Kỳ vọng phi thực tế là mầm của cháy tài khoản',
    nameVi: 'Kỳ vọng phi thực tế là mầm của cháy tài khoản',
    category: 'Psychology',
    difficulty: 'Beginner',
    readingTime: 3,
    lessonNumber: 16,
    excerpt: 'Muốn nhân tài khoản quá nhanh là một trong những nguyên nhân phổ biến khiến trader vượt risk plan.',
    content: `## Kỳ vọng phi thực tế là mầm của cháy tài khoản

Muốn nhân tài khoản quá nhanh là một trong những nguyên nhân phổ biến khiến trader vượt risk plan. Khi kỳ vọng lợi nhuận không thực tế, bạn sẽ thấy 1–2% một tháng là "quá chậm" và bắt đầu tăng lot vô nguyên tắc. Vấn đề không nằm ở tốc độ tăng trưởng, mà ở việc bạn có đang xây một cỗ máy bền vững hay không.

**Thực hành 2 phút:** Viết mục tiêu theo quý thay vì theo ngày.`,
  },
  {
    slug: 'he-thong-don-gian-thuong-ben-hon',
    title: 'Bài 17. Hệ thống đơn giản thường bền hơn',
    nameVi: 'Hệ thống đơn giản thường bền hơn',
    category: 'Discipline',
    difficulty: 'Beginner',
    readingTime: 4,
    lessonNumber: 17,
    excerpt: 'Trader mới dễ bị hấp dẫn bởi chỉ báo phức tạp và chiến lược nhiều lớp.',
    content: `## Hệ thống đơn giản thường bền hơn

Trader mới dễ bị hấp dẫn bởi chỉ báo phức tạp và chiến lược nhiều lớp. Nhưng trong vận hành thực tế, hệ thống càng rối càng khó thực thi nhất quán. Mô hình tốt là mô hình bạn có thể giải thích đơn giản, lặp lại nhiều lần, và đánh giá được sau mỗi tuần.

**Thực hành 4 phút:** Loại bỏ một yếu tố không cần thiết khỏi setup hiện tại của bạn.`,
  },
  {
    slug: 'tu-duy-nghe-nghiep-bat-dau-tu-trung-thuc',
    title: 'Bài 18. Tư duy nghề nghiệp bắt đầu từ sự trung thực',
    nameVi: 'Tư duy nghề nghiệp bắt đầu từ sự trung thực',
    category: 'Discipline',
    difficulty: 'Beginner',
    readingTime: 3,
    lessonNumber: 18,
    excerpt: 'Bạn không thể tiến bộ nếu không trung thực với lỗi của mình.',
    content: `## Tư duy nghề nghiệp bắt đầu từ sự trung thực

Bạn không thể tiến bộ nếu không trung thực với lỗi của mình. Đổ cho broker, tin tức, thuật toán hay "cá mập" chỉ giúp bạn cảm thấy dễ chịu trong ngắn hạn. Nhưng nó giết chết năng lực cải thiện. Trader chuyên nghiệp luôn bắt đầu từ câu hỏi: *"Trong sai lầm này, phần trách nhiệm của tôi là gì?"*

**Thực hành 2 phút:** Sau mỗi lệnh lỗi, ghi: *"Tôi đã phá rule nào?"*`,
  },
  // === INTERMEDIATE (Bài 19–34) ===
  {
    slug: 'risk-per-trade-phai-co-dinh',
    title: 'Bài 19. Risk per trade phải cố định',
    nameVi: 'Risk per trade phải cố định',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 19,
    excerpt: 'Một hệ thống không thể được đánh giá đúng nếu mức rủi ro thay đổi theo cảm xúc.',
    content: `## Risk per trade phải cố định

Một hệ thống không thể được đánh giá đúng nếu mức rủi ro thay đổi theo cảm xúc. Hôm nay risk 0.5%, mai risk 3%, ngày kia risk 1.5% thì kết quả không còn phản ánh chất lượng setup nữa. Nó chỉ phản ánh sự hỗn loạn trong vận hành. Risk per trade cố định giúp dữ liệu sạch hơn, tâm lý ổn định hơn, và việc review có giá trị hơn.

**Thực hành 3 phút:** Chốt một mức rủi ro cố định cho toàn bộ tuần giao dịch.`,
  },
  {
    slug: 'risk-reward-quyet-dinh-chat-luong',
    title: 'Bài 20. Risk/Reward quyết định chất lượng cơ hội',
    nameVi: 'Risk/Reward quyết định chất lượng cơ hội',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 20,
    excerpt: 'Không phải lệnh nào đúng hướng cũng đáng vào.',
    content: `## Risk/Reward quyết định chất lượng cơ hội

Không phải lệnh nào đúng hướng cũng đáng vào. Nếu stop loss quá rộng mà mục tiêu lợi nhuận quá gần, bạn đang chấp nhận một deal kém. R:R không bảo đảm thắng, nhưng nó tạo nền cho lợi thế dài hạn. Một trader có win rate vừa phải vẫn có thể tăng trưởng nếu consistently chọn các cơ hội có payoff hợp lý.

**Thực hành 2 phút:** Trước khi vào lệnh, ghi rõ R:R dự kiến. Dưới ngưỡng tối thiểu thì bỏ.`,
  },
  {
    slug: 'drawdown-khong-giet-ban-trong-mot-ngay',
    title: 'Bài 21. Drawdown không giết bạn trong một ngày',
    nameVi: 'Drawdown không giết bạn trong một ngày',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 21,
    excerpt: 'Đa số tài khoản không cháy vì một lệnh, mà vì một chuỗi hành động sai nối tiếp nhau.',
    content: `## Drawdown không giết bạn trong một ngày

Đa số tài khoản không cháy vì một lệnh, mà vì một chuỗi hành động sai nối tiếp nhau. Đó là lý do trader cần nhìn drawdown như một tín hiệu cảnh báo vận hành. Khi tài khoản giảm đến một ngưỡng nhất định, việc quan trọng nhất không phải gỡ lại, mà là bảo vệ năng lực ra quyết định. Drawdown sâu làm tâm lý méo rất nhanh.

**Thực hành 3 phút:** Đặt ngưỡng dừng giao dịch khi tài khoản giảm đến mức không còn khách quan.`,
  },
  {
    slug: 'stop-loss-phai-nam-o-noi-y-tuong-sai',
    title: 'Bài 22. Stop loss phải nằm ở nơi ý tưởng sai',
    nameVi: 'Stop loss phải nằm ở nơi ý tưởng sai',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 4,
    lessonNumber: 22,
    excerpt: 'Stop loss đúng phải được đặt ở nơi mà nếu giá chạm tới, ý tưởng giao dịch không còn hiệu lực.',
    content: `## Stop loss phải nằm ở nơi ý tưởng sai

Nhiều người đặt stop loss theo số pip cố định hoặc theo cảm giác "đừng quá xa". Cách làm này thiếu logic. Stop loss đúng phải được đặt ở nơi mà nếu giá chạm tới, ý tưởng giao dịch không còn hiệu lực. Khi stop loss có ý nghĩa chiến lược, bạn sẽ bớt dời stop vô tội vạ.

**Thực hành 4 phút:** Với setup gần đây, trả lời lại: giá chạm đâu thì ý tưởng này sai?`,
  },
  {
    slug: 'dung-tang-lot-chi-vi-vua-thang',
    title: 'Bài 23. Đừng tăng lot chỉ vì vừa thắng',
    nameVi: 'Đừng tăng lot chỉ vì vừa thắng',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 23,
    excerpt: 'Sau chuỗi lệnh lời, trader thường thấy mình "đọc market rất tốt" và tăng khối lượng.',
    content: `## Đừng tăng lot chỉ vì vừa thắng

Sau một chuỗi lệnh lời, trader thường thấy mình "đọc market rất tốt" và tăng khối lượng. Đây là bẫy tâm lý tinh vi vì nó được ngụy trang dưới dạng tự tin. Tự tin không xấu, nhưng tăng risk khi không có thay đổi trong dữ liệu hệ thống là quyết định cảm xúc. Quy mô lệnh phải đi theo plan, không đi theo cảm giác.

**Thực hành 2 phút:** Không thay đổi lot size trong tuần, trừ khi có quy tắc định trước.`,
  },
  {
    slug: 'bao-toan-von-la-kpi-so-mot',
    title: 'Bài 24. Bảo toàn vốn là KPI số một',
    nameVi: 'Bảo toàn vốn là KPI số một',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 24,
    excerpt: 'Nhiều trader chỉ tập trung vào lợi nhuận, nhưng lợi nhuận là kết quả cuối.',
    content: `## Bảo toàn vốn là KPI số một

Nhiều trader chỉ tập trung vào lợi nhuận, nhưng lợi nhuận là kết quả cuối. KPI đầu tiên phải là mức bảo toàn vốn. Vì nếu còn vốn và còn tâm lý ổn định, bạn còn cơ hội tận dụng edge. Ngược lại, khi vốn suy giảm mạnh, cả hệ thống nhận thức lẫn hành vi đều bị méo. Trong vận hành chuyên nghiệp, survival luôn đi trước growth.

**Thực hành 1 phút:** Ghi KPI tuần này: *"Bảo toàn vốn trước, tăng trưởng sau."*`,
  },
  {
    slug: 'trend-giam-ma-sat-quyet-dinh',
    title: 'Bài 25. Trend giúp giảm ma sát quyết định',
    nameVi: 'Trend giúp giảm ma sát quyết định',
    category: 'Structure',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 25,
    excerpt: 'Giao dịch thuận xu hướng không bảo đảm thắng, nhưng thường giúp bạn giao dịch trong môi trường ít ma sát hơn.',
    content: `## Trend giúp giảm ma sát quyết định

Giao dịch thuận xu hướng không bảo đảm thắng, nhưng thường giúp bạn giao dịch trong môi trường ít ma sát hơn. Khi bạn trade ngược hướng chính, bạn cần timing tốt hơn, stop loss thường khó tối ưu hơn, và tâm lý dễ bị lung lay hơn. Người mới nên ưu tiên các cơ hội rõ ràng trong cùng hướng di chuyển chính.

**Thực hành 3 phút:** Trước mỗi lệnh, xác nhận xu hướng khung lớn hơn.`,
  },
  {
    slug: 'range-la-vung-de-mat-tien',
    title: 'Bài 26. Range là vùng dễ mất tiền nhất',
    nameVi: 'Range là vùng dễ mất tiền nhất',
    category: 'Structure',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 26,
    excerpt: 'Trong thị trường sideway, giá thường quét cả hai đầu trước khi chọn hướng.',
    content: `## Range là vùng dễ mất tiền nhất

Trong thị trường sideway, giá thường quét cả hai đầu trước khi chọn hướng. Điều này làm trader thiếu kinh nghiệm liên tục bị dính stop loss. Range không xấu; chỉ là nó đòi hỏi chiến lược khác. Sai lầm nằm ở chỗ bạn cứ dùng tư duy breakout trong môi trường không có xu hướng rõ.

**Thực hành 3 phút:** Đánh dấu đỉnh và đáy của range hiện tại trước khi nghĩ đến điểm vào.`,
  },
  {
    slug: 'breakout-can-boi-canh',
    title: 'Bài 27. Breakout cần bối cảnh, không chỉ cần nến mạnh',
    nameVi: 'Breakout cần bối cảnh',
    category: 'Charts',
    difficulty: 'Intermediate',
    readingTime: 4,
    lessonNumber: 27,
    excerpt: 'Một cây nến phá vùng không đủ để kết luận breakout thật.',
    content: `## Breakout cần bối cảnh, không chỉ cần nến mạnh

Một cây nến phá vùng không đủ để kết luận breakout thật. Bạn cần xem bối cảnh: vùng đó đã bị test nhiều lần chưa, thanh khoản nằm ở đâu, khối lượng có đi kèm không, và phá xong có giữ được trên vùng hay không. Trader yếu thường thấy nến mạnh là vào ngay.

**Thực hành 4 phút:** Với breakout setup, thêm điều kiện "giữ vùng sau phá" vào checklist.`,
  },
  {
    slug: 'support-resistance-la-vung',
    title: 'Bài 28. Support/Resistance là vùng, không phải một đường',
    nameVi: 'S/R là vùng, không phải một đường',
    category: 'Charts',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 28,
    excerpt: 'Một lỗi rất phổ biến là vẽ hỗ trợ kháng cự như thể giá phải phản ứng chính xác từng pip.',
    content: `## Support/Resistance là vùng, không phải một đường

Một lỗi rất phổ biến là vẽ hỗ trợ kháng cự như thể giá phải phản ứng chính xác từng pip. Thị trường không vận hành cứng như vậy. Thực tế, đây thường là các vùng phản ứng có độ dày nhất định. Khi hiểu là vùng thay vì đường, bạn sẽ đỡ bị ám ảnh bởi vài cú chọc xuyên nhẹ.

**Thực hành 2 phút:** Chuyển các đường cứng trên chart thành zone có biên độ rõ ràng.`,
  },
  {
    slug: 'liquidity-la-noi-gia-huong-toi',
    title: 'Bài 29. Liquidity là nơi giá thường hướng tới',
    nameVi: 'Liquidity là nơi giá thường hướng tới',
    category: 'Structure',
    difficulty: 'Intermediate',
    readingTime: 5,
    lessonNumber: 29,
    excerpt: 'Giá không di chuyển ngẫu nhiên hoàn toàn. Nó thường bị hút về những khu vực có thanh khoản dày.',
    content: `## Liquidity là nơi giá thường hướng tới

Giá không di chuyển ngẫu nhiên hoàn toàn. Nó thường bị hút về những khu vực có thanh khoản dày, nơi nhiều stop loss hoặc lệnh chờ đang nằm. Không cần biến khái niệm này thành thần bí. Chỉ cần hiểu đơn giản: nơi đám đông đặt stop quá rõ ràng thường trở thành vùng thị trường chú ý.

**Thực hành 5 phút:** Tìm trên chart vùng nào có khả năng chứa stop loss của số đông.`,
  },
  {
    slug: 'timeframe-cao-cho-boi-canh',
    title: 'Bài 30. Timeframe cao cho bối cảnh, timeframe thấp cho thực thi',
    nameVi: 'TF cao cho bối cảnh, TF thấp cho thực thi',
    category: 'Structure',
    difficulty: 'Intermediate',
    readingTime: 4,
    lessonNumber: 30,
    excerpt: 'Rất nhiều trader mới chỉ nhìn một khung thời gian rồi ra quyết định.',
    content: `## Timeframe cao cho bối cảnh, timeframe thấp cho thực thi

Rất nhiều trader mới chỉ nhìn một khung thời gian rồi ra quyết định. Cách đó khiến bạn thiếu bối cảnh hoặc vào lệnh quá trễ. Quy trình gọn và hiệu quả là: dùng khung lớn để hiểu thị trường đang ở đâu, rồi dùng khung nhỏ để tối ưu điểm vào và quản trị rủi ro.

**Thực hành 4 phút:** Chọn cặp khung cố định, ví dụ H4 cho bối cảnh và M15 cho vào lệnh.`,
  },
  {
    slug: 'tin-tuc-khong-phai-luc-nao-cung-la-co-hoi',
    title: 'Bài 31. Tin tức không phải lúc nào cũng là cơ hội',
    nameVi: 'Tin tức không phải lúc nào cũng là cơ hội',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 31,
    excerpt: 'Nhiều trader thích biến động mạnh lúc tin ra vì thấy "có sóng".',
    content: `## Tin tức không phải lúc nào cũng là cơ hội

Nhiều trader thích biến động mạnh lúc tin ra vì thấy "có sóng". Nhưng biến động cao không đồng nghĩa với lợi thế cao. Spread giãn, slippage tăng, giá quét hai đầu rất nhanh khiến hệ thống khó vận hành chuẩn. Trừ khi bạn có chiến lược chuyên biệt cho news, còn không, hãy xem nó là vùng rủi ro cao.

**Thực hành 2 phút:** Đánh dấu giờ tin lớn và quyết định מראש: đứng ngoài hay có rule riêng.`,
  },
  {
    slug: 'entry-tot-phai-di-kem-invalidation',
    title: 'Bài 32. Entry tốt phải đi kèm invalidation rõ',
    nameVi: 'Entry tốt phải đi kèm invalidation rõ',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 32,
    excerpt: 'Điểm vào lệnh đẹp chỉ là một nửa câu chuyện. Nửa còn lại là invalidation.',
    content: `## Entry tốt phải đi kèm invalidation rõ

Điểm vào lệnh đẹp chỉ là một nửa câu chuyện. Nửa còn lại là invalidation — điều kiện khiến bạn xác nhận ý tưởng đã sai. Một trader thường vào được lệnh khá ổn nhưng lại thoát rất cảm tính vì không biết mình sai từ lúc nào. Khi entry và invalidation được thiết kế cùng nhau, hành vi sẽ chắc chắn và ít dao động hơn.

**Thực hành 3 phút:** Với mỗi lệnh, viết thành cặp: "Tôi vào vì… / Tôi sai khi…"`,
  },
  {
    slug: 'journal-tot-ghi-ca-cam-xuc-va-du-lieu',
    title: 'Bài 33. Journal tốt phải ghi cả cảm xúc lẫn dữ liệu',
    nameVi: 'Journal tốt phải ghi cả cảm xúc lẫn dữ liệu',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 5,
    lessonNumber: 33,
    excerpt: 'Một journal chỉ ghi điểm vào và điểm ra là chưa đủ.',
    content: `## Journal tốt phải ghi cả cảm xúc lẫn dữ liệu

Một journal chỉ ghi điểm vào và điểm ra là chưa đủ. Nếu muốn nâng cấp hiệu suất, bạn phải ghi cả trạng thái tâm lý tại thời điểm giao dịch. Có những setup vẫn đúng kỹ thuật nhưng bạn thực thi sai vì đang nóng vội, đang sợ, hoặc đang quá kỳ vọng.

**Thực hành 5 phút:** Thêm cột "trạng thái cảm xúc trước lệnh" vào journal.`,
  },
  {
    slug: 'review-tuan-quan-trong-hon-review-lenh',
    title: 'Bài 34. Review tuần quan trọng hơn review từng lệnh',
    nameVi: 'Review tuần quan trọng hơn review từng lệnh',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 5,
    lessonNumber: 34,
    excerpt: 'Review từng lệnh giúp thấy chi tiết. Nhưng review tuần mới giúp bạn thấy mô hình hành vi.',
    content: `## Review tuần quan trọng hơn review từng lệnh

Review từng lệnh giúp thấy chi tiết. Nhưng review tuần mới giúp bạn thấy mô hình hành vi. Một tuần giao dịch có thể cho bạn câu trả lời rõ hơn: bạn thường mất tiền vào thời điểm nào, sau cảm xúc nào, ở loại setup nào, hay trong khung giờ nào. Người tiến bộ thật sự không chỉ học từ lệnh riêng lẻ.

**Thực hành 5 phút:** Cuối tuần, trả lời 3 câu: lệnh tốt nhất vì sao tốt, lệnh tệ nhất vì sao tệ, lỗi nào lặp lại nhiều nhất?`,
  },
  // === ADVANCED (Bài 35–50) ===
  {
    slug: 'trader-gioi-quan-tri-quy-trinh',
    title: 'Bài 35. Trader giỏi là người quản trị quy trình',
    nameVi: 'Trader giỏi là người quản trị quy trình',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 4,
    lessonNumber: 35,
    excerpt: 'Ở cấp độ cao hơn, trading không còn là chuyện tìm "kèo ngon".',
    content: `## Trader giỏi là người quản trị quy trình

Ở cấp độ cao hơn, trading không còn là chuyện tìm "kèo ngon". Nó là bài toán quản trị hệ thống ra quyết định. Bạn cần biết khi nào hệ thống có edge, khi nào nên giảm tần suất, khi nào nên đứng ngoài, và khi nào dữ liệu cho thấy cần tinh chỉnh. Góc nhìn này biến bạn từ người phản ứng thành người vận hành một business nhỏ.

**Thực hành 4 phút:** Viết mô tả hệ thống của bạn trong một đoạn ngắn như mô tả quy trình vận hành.`,
  },
  {
    slug: 'checklist-hang-rao-chong-tu-pha',
    title: 'Bài 36. Checklist là hàng rào chống tự phá',
    nameVi: 'Checklist là hàng rào chống tự phá',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 36,
    excerpt: 'Trader nâng cấp không phải bằng cách nghĩ nhanh hơn, mà bằng cách giảm lỗi có thể tránh.',
    content: `## Checklist là hàng rào chống tự phá

Trader nâng cấp không phải bằng cách nghĩ nhanh hơn, mà bằng cách giảm lỗi có thể tránh. Checklist làm được việc đó. Nó ép bạn đi qua một chuỗi điều kiện tối thiểu trước khi đặt lệnh. Trong môi trường áp lực cao, checklist không làm bạn chậm đi; nó làm bạn bớt sai vì chủ quan.

**Thực hành 3 phút:** Hoàn thiện checklist 5 mục và đặt trước màn hình giao dịch.`,
  },
  {
    slug: 'backtest-khong-dung-de-tu-tran-an',
    title: 'Bài 37. Backtest không dùng để tự trấn an',
    nameVi: 'Backtest không dùng để tự trấn an',
    category: 'Charts',
    difficulty: 'Advanced',
    readingTime: 5,
    lessonNumber: 37,
    excerpt: 'Nhiều trader backtest chỉ để tìm bằng chứng rằng chiến lược của mình "ổn".',
    content: `## Backtest không dùng để tự trấn an

Nhiều trader backtest chỉ để tìm bằng chứng rằng chiến lược của mình "ổn". Đó là sai định hướng. Backtest đúng phải được dùng để kiểm định giả thuyết: trong điều kiện nào setup có edge, drawdown trung bình là bao nhiêu, chuỗi thua tối đa từng xuất hiện thế nào.

**Thực hành 5 phút:** Chọn 1 setup và test tối thiểu 20 mẫu theo mẫu dữ liệu cố định.`,
  },
  {
    slug: 'sample-size-nho-tao-ao-giac',
    title: 'Bài 38. Sample size nhỏ tạo ra ảo giác lớn',
    nameVi: 'Sample size nhỏ tạo ra ảo giác lớn',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 38,
    excerpt: 'Thắng 5 lệnh liên tiếp không chứng minh hệ thống tốt.',
    content: `## Sample size nhỏ tạo ra ảo giác lớn

Thắng 5 lệnh liên tiếp không chứng minh hệ thống tốt. Thua 5 lệnh liên tiếp cũng chưa đủ chứng minh hệ thống hỏng. Ở cấp độ advanced, bạn phải tôn trọng sample size. Dữ liệu càng ít, kết luận càng dễ sai. Trader nghiệp dư ra quyết định từ cảm giác gần đây. Trader có hệ thống ra quyết định từ dữ liệu đủ lớn.

**Thực hành 2 phút:** Không thay đổi hệ thống trước khi có đủ số mẫu bạn đã cam kết từ đầu.`,
  },
  {
    slug: 'toi-uu-qua-muc-se-giet-he-thong',
    title: 'Bài 39. Tối ưu quá mức sẽ giết hệ thống',
    nameVi: 'Tối ưu quá mức sẽ giết hệ thống',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 4,
    lessonNumber: 39,
    excerpt: 'Khi bạn chỉnh rule liên tục để khớp hoàn hảo với dữ liệu quá khứ, bạn đang tối ưu hóa cho lịch sử chứ không phải cho tương lai.',
    content: `## Tối ưu quá mức sẽ giết hệ thống

Khi bạn chỉnh rule liên tục để khớp hoàn hảo với dữ liệu quá khứ, bạn đang tối ưu hóa cho lịch sử chứ không phải cho tương lai. Hệ thống bị overfit thường trông rất đẹp trong backtest nhưng yếu khi vào điều kiện thật. Mục tiêu không phải tạo chiến lược "không có lệnh thua".

**Thực hành 4 phút:** Khi chỉnh rule, ghi rõ lý do định lượng thay vì sửa theo cảm giác.`,
  },
  {
    slug: 'edge-phai-mo-ta-ro-rang',
    title: 'Bài 40. Edge phải được mô tả rõ ràng',
    nameVi: 'Edge phải được mô tả rõ ràng',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 5,
    lessonNumber: 40,
    excerpt: 'Rất nhiều trader nói mình có "lợi thế" nhưng không định nghĩa nổi lợi thế đó là gì.',
    content: `## Edge phải được mô tả rõ ràng

Rất nhiều trader nói mình có "lợi thế" nhưng không định nghĩa nổi lợi thế đó là gì. Edge phải được mô tả cụ thể: market condition nào, trigger nào, invalidation nào, tỷ lệ risk/reward ra sao, và các thống kê cơ bản là gì. Nếu edge không mô tả được, nó rất khó lặp lại.

**Thực hành 5 phút:** Viết định nghĩa edge của bạn trong 5 dòng, không dùng từ mơ hồ.`,
  },
  {
    slug: 'routine-giam-bien-dong-tam-ly',
    title: 'Bài 41. Routine giúp giảm biến động tâm lý',
    nameVi: 'Routine giúp giảm biến động tâm lý',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 4,
    lessonNumber: 41,
    excerpt: 'Ở cấp advanced, hiệu suất không đến từ cảm hứng mà từ nhịp vận hành ổn định.',
    content: `## Routine giúp giảm biến động tâm lý

Ở cấp advanced, hiệu suất không đến từ cảm hứng mà từ nhịp vận hành ổn định. Một routine tốt trước phiên giúp bạn đưa não về trạng thái chuyên nghiệp: xem lịch tin, xác định vùng giá quan trọng, chọn kịch bản chính, xác nhận mức rủi ro. Sau phiên, routine review giúp đóng vòng học tập.

**Thực hành 4 phút:** Thiết kế routine trước phiên gồm đúng 4 bước, không dài dòng.`,
  },
  {
    slug: 'khong-phai-ngay-nao-cung-dang-de-kiem-tien',
    title: 'Bài 42. Không phải ngày nào cũng đáng để kiếm tiền',
    nameVi: 'Không phải ngày nào cũng đáng để kiếm tiền',
    category: 'Psychology',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 42,
    excerpt: 'Trader cao cấp hiểu rằng thị trường có ngày cho lợi thế, có ngày không.',
    content: `## Không phải ngày nào cũng đáng để kiếm tiền

Trader cao cấp hiểu rằng thị trường có ngày cho lợi thế, có ngày không. Ép bản thân phải kiếm tiền mỗi ngày là một KPI tồi. Nó khiến bạn giao dịch cả trong ngày kém thanh khoản, ngày cấu trúc mơ hồ, hoặc ngày đầu óc không ổn. Tư duy chuẩn là: chỉ lấy tiền khi thị trường trả đúng cách.

**Thực hành 2 phút:** Trước phiên, cho phép bản thân kết thúc ngày với 0 lệnh mà vẫn xem đó là một ngày làm việc đúng.`,
  },
  {
    slug: 'performance-review-do-ca-hanh-vi',
    title: 'Bài 43. Performance review phải đo cả hành vi',
    nameVi: 'Performance review phải đo cả hành vi',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 5,
    lessonNumber: 43,
    excerpt: 'Nếu bạn chỉ nhìn PnL, bạn sẽ dễ hiểu sai hiệu suất.',
    content: `## Performance review phải đo cả hành vi

Nếu bạn chỉ nhìn PnL, bạn sẽ dễ hiểu sai hiệu suất. Có tuần lời nhưng hành vi rất xấu. Có tuần lỗ nhưng quy trình lại tốt. Ở cấp chuyên nghiệp, performance review phải có hai lớp: kết quả tài chính và chất lượng thực thi. Bằng không, bạn sẽ vô tình củng cố những hành vi xấu chỉ vì chúng tình cờ mang lại lợi nhuận ngắn hạn.

**Thực hành 5 phút:** Trong báo cáo tuần, tách hai phần riêng: "Kết quả" và "Chất lượng thực thi".`,
  },
  {
    slug: 'su-nhat-quan-quan-trong-hon-su-xuat-than',
    title: 'Bài 44. Sự nhất quán quan trọng hơn sự xuất thần',
    nameVi: 'Sự nhất quán quan trọng hơn sự xuất thần',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 2,
    lessonNumber: 44,
    excerpt: 'Nhiều người bị cuốn vào ý tưởng phải có những pha giao dịch thật đỉnh.',
    content: `## Sự nhất quán quan trọng hơn sự xuất thần

Nhiều người bị cuốn vào ý tưởng phải có những pha giao dịch thật đỉnh. Nhưng kinh doanh trading không được xây bằng vài khoảnh khắc xuất thần. Nó được xây bằng khả năng lặp lại hành vi đúng trong thời gian dài. Một người liên tục kiếm mức lợi nhuận vừa phải nhưng ổn định thường mạnh hơn người lúc rất giỏi, lúc mất kiểm soát.

**Thực hành 1 phút:** Đổi mục tiêu từ "bắt đỉnh đáy" sang "thực thi giống nhau mỗi tuần".`,
  },
  {
    slug: 'khi-he-thong-chua-ro-dung-day-nguoi-khac',
    title: 'Bài 45. Khi hệ thống chưa rõ, đừng dạy người khác',
    nameVi: 'Khi hệ thống chưa rõ, đừng dạy người khác',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 4,
    lessonNumber: 45,
    excerpt: 'Nhiều trader muốn xây thương hiệu, làm cộng đồng, làm IB hoặc chia sẻ tín hiệu quá sớm.',
    content: `## Khi hệ thống chưa rõ, đừng dạy người khác

Nhiều trader muốn xây thương hiệu, làm cộng đồng, làm IB hoặc chia sẻ tín hiệu quá sớm. Điều đó tạo ra hai rủi ro: thứ nhất là bạn tự gây áp lực hình ảnh lên chính mình; thứ hai là bạn truyền đi một thứ chưa đủ chín. Nền móng của mọi hoạt động mở rộng là hệ thống cá nhân phải đủ rõ, đủ đo được, và đủ kỷ luật trong thời gian thực.

**Thực hành 3 phút:** Tự hỏi: hệ thống của tôi đã đủ rõ để người khác audit chưa?`,
  },
  {
    slug: 'ib-ben-vung-dua-tren-gia-tri',
    title: 'Bài 46. IB bền vững phải dựa trên giá trị, không chỉ chuyển đổi',
    nameVi: 'IB bền vững dựa trên giá trị',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 4,
    lessonNumber: 46,
    excerpt: 'Cái giữ người dùng ở lại không phải lời hứa lớn, mà là trải nghiệm rõ ràng.',
    content: `## IB bền vững phải dựa trên giá trị, không chỉ chuyển đổi

Nếu bạn đi hướng IB hoặc xây hệ sinh thái, tư duy ngắn hạn kiểu "kéo khách càng nhanh càng tốt" sẽ không bền. Cái giữ người dùng ở lại không phải lời hứa lớn, mà là trải nghiệm rõ ràng: hướng dẫn đúng, kỳ vọng đúng, hỗ trợ đúng, và không đẩy khách vào hành vi quá rủi ro.

**Thực hành 4 phút:** Viết một câu định vị IB của bạn theo hướng hỗ trợ và minh bạch, không hứa hẹn lợi nhuận.`,
  },
  {
    slug: 'xay-cong-dong-can-rule-ro-rang',
    title: 'Bài 47. Xây cộng đồng trader cần rule vận hành rõ',
    nameVi: 'Xây cộng đồng cần rule vận hành rõ',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 5,
    lessonNumber: 47,
    excerpt: 'Một nhóm trader thiếu nguyên tắc rất dễ biến thành nơi lan truyền cảm xúc, khoe lệnh và đẩy FOMO.',
    content: `## Xây cộng đồng trader cần rule vận hành rõ

Một nhóm trader thiếu nguyên tắc rất dễ biến thành nơi lan truyền cảm xúc, khoe lệnh và đẩy FOMO. Muốn xây cộng đồng có giá trị, bạn phải định nghĩa rõ mục đích: học tập, review, hỗ trợ hệ thống hay chuyển đổi khách hàng. Sau đó là rule về nội dung, trách nhiệm, mức độ xác thực.

**Thực hành 5 phút:** Soạn 5 nguyên tắc vận hành nếu bạn mở một nhóm trader riêng.`,
  },
  {
    slug: 'he-thong-phu-hop-voi-ca-tinh',
    title: 'Bài 48. Hệ thống tốt phải phù hợp với cá tính người vận hành',
    nameVi: 'Hệ thống phù hợp với cá tính',
    category: 'Psychology',
    difficulty: 'Advanced',
    readingTime: 4,
    lessonNumber: 48,
    excerpt: 'Không phải chiến lược nào hiệu quả với người khác cũng hiệu quả với bạn.',
    content: `## Hệ thống tốt phải phù hợp với cá tính người vận hành

Không phải chiến lược nào hiệu quả với người khác cũng hiệu quả với bạn. Có người phù hợp scalping, có người hợp swing. Có người chịu được nhịp nhanh, có người cần thời gian suy nghĩ dài hơn. Hệ thống hiệu quả nhất không chỉ là hệ thống có edge, mà còn là hệ thống bạn có thể thực thi lâu dài.

**Thực hành 4 phút:** Đánh giá lại xem hệ thống hiện tại có đang đi ngược khí chất tự nhiên của bạn không.`,
  },
  {
    slug: 'trader-lau-dai-nghi-nhu-doanh-nghiep',
    title: 'Bài 49. Trader lâu dài phải nghĩ như một doanh nghiệp',
    nameVi: 'Trader lâu dài nghĩ như doanh nghiệp',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 5,
    lessonNumber: 49,
    excerpt: 'Bạn không còn nhìn trading như vài lệnh lên xuống. Bạn nhìn nó như một business unit.',
    content: `## Trader lâu dài phải nghĩ như một doanh nghiệp

Khi bước sang cấp độ trưởng thành, bạn không còn nhìn trading như vài lệnh lên xuống. Bạn nhìn nó như một business unit: có vốn, có risk budget, có quy trình, có review, có KPI, có giai đoạn mở rộng và giai đoạn phòng thủ. Tư duy này giúp bạn bớt cảm tính và ra quyết định bằng cấu trúc.

**Thực hành 5 phút:** Tạo một bảng đơn giản gồm 4 mục: vốn, risk, KPI, quy trình review.`,
  },
  {
    slug: 'muc-tieu-cuoi-cung-la-tu-chu',
    title: 'Bài 50. Mục tiêu cuối cùng là tự chủ, không phải hưng phấn',
    nameVi: 'Mục tiêu là tự chủ, không phải hưng phấn',
    category: 'Psychology',
    difficulty: 'Advanced',
    readingTime: 4,
    lessonNumber: 50,
    excerpt: 'Trader trưởng thành không còn bị ám ảnh bởi cảm giác hồi hộp của thị trường.',
    content: `## Mục tiêu cuối cùng là tự chủ, không phải hưng phấn

Trader trưởng thành không còn bị ám ảnh bởi cảm giác hồi hộp của thị trường. Đích đến thật sự là năng lực tự chủ: tự chủ vốn, tự chủ cảm xúc, tự chủ quy trình, và tự chủ quyết định. Khi đạt đến mức đó, trading không còn là chuỗi phấn khích ngắn hạn mà trở thành một năng lực tạo giá trị dài hạn. Đây mới là nền để mở sang mentoring, IB, team trading hoặc hệ sinh thái riêng.

**Thực hành 3 phút:** Viết một định nghĩa cá nhân: *"Trading thành công với tôi là…"*`,
  },
  // === INTERMEDIATE (Bài 51–75) ===
  {
    slug: 'doc-chart-la-doc-cau-chuyen',
    title: 'Bài 51. Đọc chart là đọc câu chuyện, không phải đoán hình',
    nameVi: 'Đọc chart là đọc câu chuyện, không phải đoán hình',
    category: 'Charts',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 51,
    excerpt: 'Nhiều trader nhìn chart như nhìn một bức tranh rồi cố gán tên mô hình.',
    content: `## Đọc chart là đọc câu chuyện, không phải đoán hình

Nhiều trader nhìn chart như nhìn một bức tranh rồi cố gán tên mô hình. Cách tiếp cận đó dễ dẫn đến giao dịch cảm tính. Đọc chart đúng là đọc bối cảnh: giá đang đi từ đâu, phản ứng tại vùng nào, lực mua bán thay đổi ra sao, cấu trúc hiện tại có còn hợp lệ không. Khi xem chart như một câu chuyện đang diễn ra, bạn sẽ ít bị dính vào những tín hiệu rời rạc.

**Thực hành 3 phút:** Mở chart và mô tả bằng 3 câu: giá đang ở đâu, đang phản ứng với gì, phe nào đang có ưu thế.`,
  },
  {
    slug: 'moi-khung-thoi-gian-co-mot-nhiem-vu',
    title: 'Bài 52. Mỗi khung thời gian có một nhiệm vụ',
    nameVi: 'Mỗi khung thời gian có một nhiệm vụ',
    category: 'Structure',
    difficulty: 'Intermediate',
    readingTime: 4,
    lessonNumber: 52,
    excerpt: 'Sai lầm phổ biến là nhìn quá nhiều khung thời gian nhưng không biết dùng để làm gì.',
    content: `## Mỗi khung thời gian có một nhiệm vụ

Sai lầm phổ biến là nhìn quá nhiều khung thời gian nhưng không biết dùng để làm gì. Hệ thống tốt phải phân vai rõ: khung lớn để xác định bối cảnh, khung trung để chọn setup, khung nhỏ để thực thi. Khi các khung không được phân vai, bạn sẽ bị nhiễu thông tin và luôn có lý do để nghi ngờ chính mình. Tính nhất quán trong phân tích bắt đầu từ việc chuẩn hóa vai trò của từng timeframe.

**Thực hành 4 phút:** Chốt bộ khung cố định của bạn, ví dụ H4 = bối cảnh, H1 = setup, M15 = entry.`,
  },
  {
    slug: 'mot-cay-nen-manh-khong-tu-dong-tao-loi-the',
    title: 'Bài 53. Một cây nến mạnh không tự động tạo lợi thế',
    nameVi: 'Một cây nến mạnh không tự động tạo lợi thế',
    category: 'Charts',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 53,
    excerpt: 'Nến lớn thường tạo cảm giác rất thuyết phục, đặc biệt với trader mới.',
    content: `## Một cây nến mạnh không tự động tạo lợi thế

Nến lớn thường tạo cảm giác rất thuyết phục, đặc biệt với trader mới. Nhưng chuyển động mạnh chưa chắc bền vững. Điều quan trọng là nến đó xuất hiện ở đâu, sau một chuỗi hành vi nào, và có được thị trường tiếp tục xác nhận hay không. Nếu bạn vào lệnh chỉ vì thấy "nến đẹp", bạn đang giao dịch theo ấn tượng. Hệ thống chuyên nghiệp yêu cầu bối cảnh đi trước tín hiệu.

**Thực hành 3 phút:** Với bất kỳ nến mạnh nào, hãy hỏi: nó xuất hiện tại vùng nào và phá được điều gì quan trọng?`,
  },
  {
    slug: 'xu-huong-manh-thuong-khong-cho-diem-vao-hoan-hao',
    title: 'Bài 54. Xu hướng mạnh thường không cho điểm vào hoàn hảo',
    nameVi: 'Xu hướng mạnh thường không cho điểm vào hoàn hảo',
    category: 'Structure',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 54,
    excerpt: 'Trader thiếu kinh nghiệm hay chờ một điểm vào thật đẹp, thật thấp, thật "an toàn".',
    content: `## Xu hướng mạnh thường không cho điểm vào hoàn hảo

Trader thiếu kinh nghiệm hay chờ một điểm vào thật đẹp, thật thấp, thật "an toàn". Kết quả là họ đứng ngoài các xu hướng tốt và chỉ tham gia khi thị trường đã hết xung lực. Trong thực tế, thị trường mạnh thường không cho entry hoàn hảo. Điều bạn cần không phải là điểm đẹp nhất, mà là điểm đủ hợp lệ theo plan, với rủi ro chấp nhận được và logic thị trường rõ ràng.

**Thực hành 2 phút:** Bỏ tư duy "phải bắt đáy"; thay bằng câu hỏi "điểm này có còn hợp lệ theo hệ thống không?"`,
  },
  {
    slug: 'sideway-khong-xau-chi-khac-logic',
    title: 'Bài 55. Sideway không xấu, chỉ khác logic',
    nameVi: 'Sideway không xấu, chỉ khác logic',
    category: 'Structure',
    difficulty: 'Intermediate',
    readingTime: 4,
    lessonNumber: 55,
    excerpt: 'Nhiều trader ghét thị trường đi ngang vì liên tục bị quét stop loss.',
    content: `## Sideway không xấu, chỉ khác logic

Nhiều trader ghét thị trường đi ngang vì liên tục bị quét stop loss. Vấn đề không nằm ở market, mà nằm ở cách bạn áp dụng sai chiến lược. Sideway đòi hỏi tư duy khác với xu hướng: biên trên, biên dưới, vùng nhiễu ở giữa, khả năng false break cao. Nếu vẫn dùng mindset breakout trong môi trường sideway, bạn sẽ bị bào mòn tài khoản một cách đều đặn.

**Thực hành 4 phút:** Xác định rõ trên chart: đâu là biên trên, biên dưới và đâu là vùng giữa nên tránh.`,
  },
  {
    slug: 'bos-va-choch-chi-co-y-nghia-khi-gan-voi-boi-canh',
    title: 'Bài 56. BOS và CHoCH chỉ có ý nghĩa khi gắn với bối cảnh',
    nameVi: 'BOS và CHoCH chỉ có ý nghĩa khi gắn với bối cảnh',
    category: 'Structure',
    difficulty: 'Intermediate',
    readingTime: 5,
    lessonNumber: 56,
    excerpt: 'Nhiều trader học cấu trúc thị trường rồi bắt đầu tìm BOS hay CHoCH ở khắp nơi.',
    content: `## BOS và CHoCH chỉ có ý nghĩa khi gắn với bối cảnh

Nhiều trader học cấu trúc thị trường rồi bắt đầu tìm BOS hay CHoCH ở khắp nơi. Cách đó dễ biến cấu trúc thành trò chơi gắn nhãn. Một điểm phá cấu trúc chỉ có giá trị khi nó xảy ra tại vùng quan trọng, sau một chuỗi hành vi hợp lý, và dẫn đến thay đổi thực sự về quyền kiểm soát. Không phải cú phá nào cũng đáng giao dịch; điều đáng giao dịch là cú phá làm thay đổi logic thị trường.

**Thực hành 5 phút:** Chọn một BOS gần đây và tự hỏi: nó có làm thay đổi bối cảnh hay chỉ là nhiễu ngắn hạn?`,
  },
  {
    slug: 'entry-tot-la-entry-de-quan-tri',
    title: 'Bài 57. Entry tốt là entry dễ quản trị',
    nameVi: 'Entry tốt là entry dễ quản trị',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 57,
    excerpt: 'Rất nhiều trader tập trung quá mức vào chuyện "vào sao cho đẹp".',
    content: `## Entry tốt là entry dễ quản trị

Rất nhiều trader tập trung quá mức vào chuyện "vào sao cho đẹp", nhưng lại quên mất rằng entry tốt phải giúp quản trị lệnh dễ hơn. Một điểm vào tốt phải cho bạn biết stop loss đặt ở đâu, khi nào cần giảm rủi ro, và trong trường hợp nào nên thoát sớm. Nếu vào lệnh xong mà bạn cảm thấy mơ hồ, khả năng cao điểm vào đó chưa đủ chất lượng.

**Thực hành 3 phút:** Trước khi bấm lệnh, trả lời đủ 3 câu: SL ở đâu, TP ở đâu, sai thì thoát lúc nào?`,
  },
  {
    slug: 'stop-loss-qua-ngan-khong-phai-luc-nao-cung-tot-uu',
    title: 'Bài 58. Stop loss quá ngắn không phải lúc nào cũng tối ưu',
    nameVi: 'Stop loss quá ngắn không phải lúc nào cũng tối ưu',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 4,
    lessonNumber: 58,
    excerpt: 'Trader mới thường thích stop loss rất ngắn vì thấy tỷ lệ lời/lỗ đẹp hơn.',
    content: `## Stop loss quá ngắn không phải lúc nào cũng tối ưu

Trader mới thường thích stop loss rất ngắn vì thấy tỷ lệ lời/lỗ đẹp hơn. Nhưng nếu stop loss đặt ở nơi thị trường dễ chạm tới do nhiễu tự nhiên, bạn đang tự bóp méo hệ thống. Stop loss cần đủ chặt để giữ risk tốt, nhưng cũng phải đủ rộng để ý tưởng có không gian phát triển. Tối ưu không nằm ở việc càng ngắn càng tốt; tối ưu nằm ở việc phù hợp với cấu trúc.

**Thực hành 4 phút:** Kiểm tra 5 lệnh gần nhất xem stop loss bị hit vì ý tưởng sai hay vì đặt quá sát.`,
  },
  {
    slug: 'chot-loi-cung-can-co-quy-tac',
    title: 'Bài 59. Chốt lời cũng cần có quy tắc',
    nameVi: 'Chốt lời cũng cần có quy tắc',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 59,
    excerpt: 'Không ít trader có điểm vào khá ổn nhưng kết quả vẫn kém vì chốt lời cảm tính.',
    content: `## Chốt lời cũng cần có quy tắc

Không ít trader có điểm vào khá ổn nhưng kết quả vẫn kém vì chốt lời cảm tính. Lúc thấy lệnh lời thì sợ mất, lúc thấy lệnh chạy mạnh lại tham. Nếu không có quy tắc chốt lời, bạn rất khó tạo dữ liệu ổn định để đánh giá hệ thống. Take profit phải được thiết kế như một phần của quy trình, không phải là phản ứng ngẫu hứng khi nhìn PnL nhấp nháy.

**Thực hành 3 phút:** Chọn một nguyên tắc chốt lời rõ ràng: theo vùng giá, theo R-multiple, hoặc theo cấu trúc.`,
  },
  {
    slug: 'mot-setup-tot-phai-lap-lai-duoc',
    title: 'Bài 60. Một setup tốt phải lặp lại được',
    nameVi: 'Một setup tốt phải lặp lại được',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 5,
    lessonNumber: 60,
    excerpt: 'Nếu một cơ hội chỉ nhìn thấy khi bạn "có cảm giác đúng", đó chưa phải setup bền vững.',
    content: `## Một setup tốt phải lặp lại được

Nếu một cơ hội chỉ nhìn thấy khi bạn "có cảm giác đúng", đó chưa phải setup bền vững. Setup tốt phải đủ rõ để bạn nhận ra nhiều lần, đủ đơn giản để người khác có thể audit, và đủ logic để bạn review lại sau này. Tính lặp lại là nền tảng của lợi thế. Không lặp lại được thì không backtest được; không backtest được thì không scale được.

**Thực hành 5 phút:** Viết setup hiện tại của bạn thành một quy trình 5 bước, tránh dùng từ mơ hồ như "cảm giác đẹp".`,
  },
  {
    slug: 'journal-khong-chi-de-ghi-lenh-thua',
    title: 'Bài 61. Journal không chỉ để ghi lệnh thua',
    nameVi: 'Journal không chỉ để ghi lệnh thua',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 4,
    lessonNumber: 61,
    excerpt: 'Nhiều trader chỉ mở journal khi mọi thứ tệ đi.',
    content: `## Journal không chỉ để ghi lệnh thua

Nhiều trader chỉ mở journal khi mọi thứ tệ đi. Đó là cách dùng không hiệu quả. Journal phải ghi cả lệnh tốt lẫn lệnh xấu, vì mục tiêu không chỉ là tránh lỗi mà còn là nhân bản hành vi đúng. Một lệnh lời do may mắn không đáng lặp lại. Một lệnh lời do thực thi chuẩn mới là thứ cần giữ. Nhật ký tốt giúp bạn tách may mắn khỏi năng lực.

**Thực hành 4 phút:** Ghi lại một lệnh lời gần nhất và trả lời: đó là do hệ thống hay do ngẫu nhiên?`,
  },
  {
    slug: 'review-tot-bat-dau-tu-cau-hoi-dung',
    title: 'Bài 62. Review tốt bắt đầu từ câu hỏi đúng',
    nameVi: 'Review tốt bắt đầu từ câu hỏi đúng',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 62,
    excerpt: 'Review không phải nhìn lại để trách bản thân. Review là để tìm ra mô hình hành vi.',
    content: `## Review tốt bắt đầu từ câu hỏi đúng

Review không phải nhìn lại để trách bản thân. Review là để tìm ra mô hình hành vi. Nếu bạn chỉ hỏi "tại sao tôi thua?", bạn sẽ dễ phòng thủ. Câu hỏi đúng là: tôi đã tuân thủ plan chưa, market condition đó có phù hợp với setup không, và có lỗi nào lặp lại nhiều lần không? Câu hỏi đúng tạo ra cải tiến thật; câu hỏi sai chỉ tạo thêm cảm xúc.

**Thực hành 3 phút:** Trong buổi review tới, thay câu "sao tôi tệ thế" bằng "lỗi nào xuất hiện nhiều nhất?"`,
  },
  {
    slug: 'giao-dich-tot-can-trang-thai-tam-ly-phu-hop',
    title: 'Bài 63. Giao dịch tốt cần trạng thái tâm lý phù hợp',
    nameVi: 'Giao dịch tốt cần trạng thái tâm lý phù hợp',
    category: 'Psychology',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 63,
    excerpt: 'Cùng một setup, nhưng kết quả thực thi của bạn sẽ khác nếu bạn đang bình tĩnh hay đang hấp tấp.',
    content: `## Giao dịch tốt cần trạng thái tâm lý phù hợp

Cùng một setup, nhưng kết quả thực thi của bạn sẽ khác nếu bạn đang bình tĩnh hay đang hấp tấp. Đây là lý do nhiều trader "biết đúng mà vẫn làm sai". Kiến thức kỹ thuật không tự chuyển thành hành vi nếu tâm lý không ổn định. Do đó, chất lượng giao dịch phải được xem như tích số của hai yếu tố: hệ thống x trạng thái.

**Thực hành 2 phút:** Trước mỗi phiên, tự hỏi: hôm nay tôi đủ bình tĩnh để làm đúng chưa?`,
  },
  {
    slug: 'khong-phai-lenh-nao-dung-ky-thuat-cung-dang-vao',
    title: 'Bài 64. Không phải lệnh nào đúng kỹ thuật cũng đáng vào',
    nameVi: 'Không phải lệnh nào đúng kỹ thuật cũng đáng vào',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 4,
    lessonNumber: 64,
    excerpt: 'Có những setup thỏa điều kiện kỹ thuật nhưng vẫn không đáng giao dịch vì bối cảnh quá xấu.',
    content: `## Không phải lệnh nào đúng kỹ thuật cũng đáng vào

Có những setup thỏa điều kiện kỹ thuật nhưng vẫn không đáng giao dịch vì bối cảnh quá xấu: tin lớn sắp ra, thanh khoản mỏng, thời điểm giao phiên, hoặc bạn vừa trải qua chuỗi cảm xúc mạnh. Trader trưởng thành hiểu rằng "đúng rule" chưa chắc là "đúng lúc". Chất lượng quyết định nằm ở khả năng gộp kỹ thuật với bối cảnh vận hành.

**Thực hành 4 phút:** Thêm vào checklist mục "bối cảnh phiên có phù hợp không?"`,
  },
  {
    slug: 'rui-ro-trong-ngay-phai-co-gioi-han-tran',
    title: 'Bài 65. Rủi ro trong ngày phải có giới hạn trần',
    nameVi: 'Rủi ro trong ngày phải có giới hạn trần',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 65,
    excerpt: 'Một ngày giao dịch xấu có thể phá thành quả của nhiều ngày tốt nếu bạn không có giới hạn risk per day.',
    content: `## Rủi ro trong ngày phải có giới hạn trần

Một ngày giao dịch xấu có thể phá thành quả của nhiều ngày tốt nếu bạn không có giới hạn risk per day. Đây là một hàng rào vận hành rất quan trọng. Giới hạn này giúp bạn ngắt mạch thua trước khi cảm xúc chiếm quyền điều khiển. Nó không làm bạn mất cơ hội; nó giữ bạn còn năng lực để quay lại ngày mai.

**Thực hành 2 phút:** Chốt mức lỗ tối đa trong ngày và viết nó ngay đầu trang journal.`,
  },
  {
    slug: 'session-quyet-dinh-nhip-dieu-thi-truong',
    title: 'Bài 66. Session quyết định nhịp điệu thị trường',
    nameVi: 'Session quyết định nhịp điệu thị trường',
    category: 'Structure',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 66,
    excerpt: 'Không phải giờ nào thị trường cũng vận động như nhau.',
    content: `## Session quyết định nhịp điệu thị trường

Không phải giờ nào thị trường cũng vận động như nhau. Có phiên thiên về tích lũy, có phiên biến động mạnh, có thời điểm spread giãn và xác suất kém. Trader giỏi không chỉ biết mình trade cái gì; họ còn biết trade khi nào. Thời gian là một thành phần của lợi thế. Giao dịch sai thời điểm dễ khiến một setup tốt trở thành lệnh trung bình.

**Thực hành 3 phút:** Ghi lại khung giờ bạn thường vào lệnh và xem đâu là khung giờ hiệu quả nhất.`,
  },
  {
    slug: 'khong-can-bat-moi-chuyen-dong',
    title: 'Bài 67. Không cần bắt mọi chuyển động',
    nameVi: 'Không cần bắt mọi chuyển động',
    category: 'Psychology',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 67,
    excerpt: 'Một trong những bước trưởng thành lớn nhất là chấp nhận bạn không cần có mặt ở mọi cú chạy của thị trường.',
    content: `## Không cần bắt mọi chuyển động

Một trong những bước trưởng thành lớn nhất là chấp nhận bạn không cần có mặt ở mọi cú chạy của thị trường. Nỗ lực bắt tất cả khiến bạn liên tục phân tâm, nhảy hệ thống và giảm chất lượng. Edge thực sự không nằm ở việc thấy mọi thứ; nó nằm ở việc chỉ lấy những gì phù hợp với cấu trúc của mình.

**Thực hành 1 phút:** Nhắc lại trước phiên: *"Tôi không cần tất cả, tôi chỉ cần phần thuộc hệ thống của mình."*`,
  },
  {
    slug: 'setup-manh-thuong-di-kem-su-ro-rang',
    title: 'Bài 68. Setup mạnh thường đi kèm sự rõ ràng',
    nameVi: 'Setup mạnh thường đi kèm sự rõ ràng',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 68,
    excerpt: 'Khi một cơ hội thực sự tốt xuất hiện, bạn thường không cần quá nhiều lý do để thuyết phục bản thân.',
    content: `## Setup mạnh thường đi kèm sự rõ ràng

Khi một cơ hội thực sự tốt xuất hiện, bạn thường không cần quá nhiều lý do để thuyết phục bản thân. Bối cảnh rõ, vùng giá rõ, invalidation rõ, risk rõ. Ngược lại, khi bạn phải cố giải thích quá nhiều, rất có thể đó là một lệnh trung bình. Sự rõ ràng là một chỉ báo chất lượng quan trọng mà trader nên tôn trọng.

**Thực hành 2 phút:** Nếu cần quá nhiều lý do để vào, tạm dừng và xem lại.`,
  },
  {
    slug: 'ghi-nhan-loi-giup-tang-toc-tien-bo',
    title: 'Bài 69. Ghi nhãn lỗi giúp tăng tốc tiến bộ',
    nameVi: 'Ghi nhãn lỗi giúp tăng tốc tiến bộ',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 5,
    lessonNumber: 69,
    excerpt: 'Review kiểu chung chung như "hôm nay trade không tốt" gần như vô dụng.',
    content: `## Ghi nhãn lỗi giúp tăng tốc tiến bộ

Review kiểu chung chung như "hôm nay trade không tốt" gần như vô dụng. Muốn cải thiện, bạn phải gắn nhãn cụ thể cho lỗi: FOMO, vào sớm, dời SL, quá lot, bỏ qua bối cảnh, giao dịch vì cảm xúc. Khi lỗi được gắn nhãn rõ, bạn mới nhìn ra đâu là điểm nghẽn lớn nhất trong hệ thống hành vi của mình.

**Thực hành 5 phút:** Tạo danh sách 5 loại lỗi cá nhân thường gặp và dùng đúng nhãn đó trong journal.`,
  },
  {
    slug: 'hieu-suat-den-tu-viec-bo-bot',
    title: 'Bài 70. Hiệu suất đến từ việc bỏ bớt',
    nameVi: 'Hiệu suất đến từ việc bỏ bớt',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 4,
    lessonNumber: 70,
    excerpt: 'Trader mới nghĩ muốn tốt hơn thì phải thêm chỉ báo, thêm xác nhận, thêm kiến thức.',
    content: `## Hiệu suất đến từ việc bỏ bớt

Trader mới nghĩ muốn tốt hơn thì phải thêm chỉ báo, thêm xác nhận, thêm kiến thức. Thực tế, nhiều khi bước nâng cấp quan trọng nhất là bỏ bớt những thứ không tạo giá trị. Hệ thống càng gọn, bạn càng dễ thực thi, dễ review và dễ scale. Tối ưu không phải là nhiều hơn; tối ưu là tinh hơn.

**Thực hành 4 phút:** Loại bỏ một yếu tố bạn đang dùng nhưng không thể chứng minh nó giúp kết quả tốt hơn.`,
  },
  {
    slug: 'khong-de-pnl-dieu-khien-hanh-vi',
    title: 'Bài 71. Không để PnL điều khiển hành vi',
    nameVi: 'Không để PnL điều khiển hành vi',
    category: 'Psychology',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 71,
    excerpt: 'Nhìn số tiền nhảy liên tục dễ khiến bạn phá cấu trúc quyết định.',
    content: `## Không để PnL điều khiển hành vi

Nhìn số tiền nhảy liên tục dễ khiến bạn phá cấu trúc quyết định. Khi lệnh đang lời, bạn sợ mất và đóng sớm. Khi lệnh đang lỗ, bạn hy vọng và nới stop. Cách xử lý chuyên nghiệp là quản trị theo cấu trúc và rule, không theo cảm giác gắn với con số tiền. PnL là kết quả phụ; hành vi mới là biến kiểm soát chính.

**Thực hành 2 phút:** Khi lệnh mở, ưu tiên nhìn chart và rule thay vì nhìn số tiền lời/lỗ.`,
  },
  {
    slug: 'mot-lenh-dep-nhung-trai-he-thong-van-la-lenh-xau',
    title: 'Bài 72. Một lệnh đẹp nhưng trái hệ thống vẫn là lệnh xấu',
    nameVi: 'Một lệnh đẹp nhưng trái hệ thống vẫn là lệnh xấu',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 72,
    excerpt: 'Đôi khi bạn thấy một cơ hội có vẻ rất hấp dẫn nhưng nó không nằm trong playbook của bạn.',
    content: `## Một lệnh đẹp nhưng trái hệ thống vẫn là lệnh xấu

Đôi khi bạn thấy một cơ hội có vẻ rất hấp dẫn nhưng nó không nằm trong playbook của bạn. Nếu vẫn vào và thắng, cảm giác sẽ rất dễ gây nghiện. Vấn đề là bạn vừa thưởng cho hành vi lệch hệ thống. Trong dài hạn, điều này làm quy trình bị loãng và dữ liệu bị bẩn. Hệ thống mạnh được xây bằng sự trung thành với phạm vi của nó.

**Thực hành 3 phút:** Đánh dấu riêng các lệnh ngoài plan, kể cả khi chúng có lời.`,
  },
  {
    slug: 'trang-thai-tot-khong-bao-dam-lenh-thang-nhung-giup-hanh-vi-dung',
    title: 'Bài 73. Trạng thái tốt không bảo đảm lệnh thắng, nhưng giúp hành vi đúng',
    nameVi: 'Trạng thái tốt không bảo đảm lệnh thắng, nhưng giúp hành vi đúng',
    category: 'Psychology',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 73,
    excerpt: 'Một trader có thể làm mọi thứ đúng mà vẫn thua lệnh. Điều đó bình thường.',
    content: `## Trạng thái tốt không bảo đảm lệnh thắng, nhưng giúp hành vi đúng

Một trader có thể làm mọi thứ đúng mà vẫn thua lệnh. Điều đó bình thường. Giá trị của trạng thái tốt không nằm ở chỗ nó biến mọi lệnh thành lệnh thắng, mà ở chỗ nó giúp bạn chấp nhận kết quả một cách đúng đắn và tiếp tục vận hành sạch. Trading bền vững là bài toán hành vi nhất quán, không phải bài toán cảm xúc phải luôn tích cực.

**Thực hành 2 phút:** Đánh giá sau lệnh: tôi có tự hào về cách mình thực thi không, bất kể kết quả?`,
  },
  {
    slug: 'hoc-cham-nhung-chac-tot-hon-doi-chien-luoc-lien-tuc',
    title: 'Bài 74. Học chậm nhưng chắc tốt hơn đổi chiến lược liên tục',
    nameVi: 'Học chậm nhưng chắc tốt hơn đổi chiến lược liên tục',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 74,
    excerpt: 'Rất nhiều trader mắc kẹt không phải vì thiếu kiến thức, mà vì thay đổi quá sớm.',
    content: `## Học chậm nhưng chắc tốt hơn đổi chiến lược liên tục

Rất nhiều trader mắc kẹt không phải vì thiếu kiến thức, mà vì thay đổi quá sớm. Cứ mỗi tuần lại đổi phương pháp, thêm một mô hình, thử một guru mới. Kết quả là không có dữ liệu đủ sâu về bất kỳ thứ gì. Tiến bộ thật sự đến từ việc chọn một hệ thống hợp lý, bám đủ lâu, review đủ sâu, rồi mới tinh chỉnh.

**Thực hành 3 phút:** Cam kết một khoảng thời gian tối thiểu để chỉ vận hành một playbook duy nhất.`,
  },
  {
    slug: 'trader-trung-cap-phai-bat-dau-nghi-nhu-nha-van-hanh',
    title: 'Bài 75. Trader trung cấp phải bắt đầu nghĩ như nhà vận hành',
    nameVi: 'Trader trung cấp phải bắt đầu nghĩ như nhà vận hành',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 5,
    lessonNumber: 75,
    excerpt: 'Khi vượt qua giai đoạn mới bắt đầu, bạn cần rời khỏi tư duy "xem hôm nay market cho gì".',
    content: `## Trader trung cấp phải bắt đầu nghĩ như nhà vận hành

Khi vượt qua giai đoạn mới bắt đầu, bạn cần rời khỏi tư duy "xem hôm nay market cho gì" và chuyển sang tư duy "hôm nay tôi vận hành hệ thống thế nào". Đây là khác biệt lớn giữa người giao dịch theo cảm xúc và người đang xây một nghề. Tư duy vận hành giúp bạn nhìn rõ quy trình, lỗi, KPI, và khả năng nhân bản hiệu suất.

**Thực hành 5 phút:** Viết ra 4 hạng mục của hệ thống hiện tại: setup, risk, routine, review.`,
  },
  // === ADVANCED (Bài 76–100) ===
  {
    slug: 'he-thong-phai-duoc-viet-ra-khong-chi-ton-tai-trong-dau',
    title: 'Bài 76. Hệ thống phải được viết ra, không chỉ tồn tại trong đầu',
    nameVi: 'Hệ thống phải được viết ra, không chỉ tồn tại trong đầu',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 5,
    lessonNumber: 76,
    excerpt: 'Nếu hệ thống của bạn chỉ nằm trong trí nhớ, nó sẽ thay đổi theo tâm trạng.',
    content: `## Hệ thống phải được viết ra, không chỉ tồn tại trong đầu

Nếu hệ thống của bạn chỉ nằm trong trí nhớ, nó sẽ thay đổi theo tâm trạng. Đây là một rủi ro quản trị rất lớn. Viết hệ thống ra giúp rule ổn định, giúp review có cơ sở, và giúp bạn nhận ra mình đang sáng tạo hay đang phá cấu trúc. Một hệ thống không viết ra rất khó backtest, khó audit, và gần như không thể đào tạo lại cho người khác.

**Thực hành 5 phút:** Soạn bản mô tả tối thiểu gồm 5 mục: điều kiện vào, điều kiện bỏ qua, SL, TP, risk.`,
  },
  {
    slug: 'backtest-phai-do-duoc-thu-ban-dinh-toi-uu',
    title: 'Bài 77. Backtest phải đo được thứ bạn định tối ưu',
    nameVi: 'Backtest phải đo được thứ bạn định tối ưu',
    category: 'Charts',
    difficulty: 'Advanced',
    readingTime: 4,
    lessonNumber: 77,
    excerpt: 'Backtest không phải để "xem thử có vẻ ổn không".',
    content: `## Backtest phải đo được thứ bạn định tối ưu

Backtest không phải để "xem thử có vẻ ổn không". Nó phải trả lời câu hỏi cụ thể: setup này hoạt động tốt nhất trong điều kiện nào, drawdown lớn nhất ra sao, tỷ lệ thắng thực tế là bao nhiêu, kỳ vọng lợi nhuận có dương không. Nếu không xác định trước biến số cần đo, bạn sẽ bị lạc trong dữ liệu và chỉ thấy thứ mình muốn thấy.

**Thực hành 4 phút:** Trước khi backtest, viết rõ 3 chỉ số bạn bắt buộc phải lấy được từ bộ dữ liệu.`,
  },
  {
    slug: 'forward-test-la-cau-noi-giua-ly-thuyet-va-thuc-chien',
    title: 'Bài 78. Forward test là cầu nối giữa lý thuyết và thực chiến',
    nameVi: 'Forward test là cầu nối giữa lý thuyết và thực chiến',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 5,
    lessonNumber: 78,
    excerpt: 'Một hệ thống có thể đẹp trên dữ liệu cũ nhưng vẫn yếu khi đưa vào thị trường thật.',
    content: `## Forward test là cầu nối giữa lý thuyết và thực chiến

Một hệ thống có thể đẹp trên dữ liệu cũ nhưng vẫn yếu khi đưa vào thị trường thật. Lý do là tâm lý, trượt giá, tốc độ quyết định và điều kiện biến động thực tế luôn khác. Do đó, sau backtest, bạn cần forward test trên tài khoản nhỏ hoặc môi trường mô phỏng nghiêm túc. Đây là bước lọc cuối cùng trước khi scale vốn.

**Thực hành 5 phút:** Chọn một setup đã backtest và chạy forward test theo đúng rule trong một giai đoạn cố định.`,
  },
  {
    slug: 'du-lieu-ban-tao-ra-ket-luan-ban',
    title: 'Bài 79. Dữ liệu bẩn tạo ra kết luận bẩn',
    nameVi: 'Dữ liệu bẩn tạo ra kết luận bẩn',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 79,
    excerpt: 'Nếu journal thiếu nhất quán, backtest ghi không đủ điều kiện, hoặc bạn thay rule giữa chừng rồi vẫn gộp chung dữ liệu, mọi kết luận về hiệu suất đều thiếu tin cậy.',
    content: `## Dữ liệu bẩn tạo ra kết luận bẩn

Nếu journal thiếu nhất quán, backtest ghi không đủ điều kiện, hoặc bạn thay rule giữa chừng rồi vẫn gộp chung dữ liệu, mọi kết luận về hiệu suất đều thiếu tin cậy. Ở cấp độ advanced, chất lượng dữ liệu quan trọng không kém chất lượng setup. Vì chiến lược tốt mà đo sai vẫn dẫn đến quyết định sai.

**Thực hành 3 phút:** Kiểm tra lại mẫu journal của bạn xem có mục nào đang ghi không nhất quán.`,
  },
  {
    slug: 'tang-von-phai-theo-quy-trinh-khong-theo-cam-xuc',
    title: 'Bài 80. Tăng vốn phải theo quy trình, không theo cảm xúc',
    nameVi: 'Tăng vốn phải theo quy trình, không theo cảm xúc',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 4,
    lessonNumber: 80,
    excerpt: 'Một sai lầm phổ biến ở trader đang lên là vừa có chuỗi lời thì tăng vốn mạnh.',
    content: `## Tăng vốn phải theo quy trình, không theo cảm xúc

Một sai lầm phổ biến ở trader đang lên là vừa có chuỗi lời thì tăng vốn mạnh. Điều này tạo áp lực tâm lý mới mà hệ thống chưa chắc chịu được. Tăng quy mô phải có tiêu chuẩn rõ: số lượng lệnh đủ lớn, drawdown nằm trong kiểm soát, hiệu suất ổn định qua nhiều chu kỳ. Scale vốn là một quyết định vận hành, không phải phần thưởng cảm xúc.

**Thực hành 4 phút:** Viết điều kiện cụ thể để được tăng vốn, ví dụ sau X lệnh hoặc Y tuần ổn định.`,
  },
  {
    slug: 'playbook-manh-hon-kien-thuc-roi-rac',
    title: 'Bài 81. Playbook mạnh hơn kiến thức rời rạc',
    nameVi: 'Playbook mạnh hơn kiến thức rời rạc',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 5,
    lessonNumber: 81,
    excerpt: 'Kiến thức trading rất nhiều, nhưng chỉ kiến thức được đóng gói thành playbook mới tạo ra hiệu suất lặp lại.',
    content: `## Playbook mạnh hơn kiến thức rời rạc

Kiến thức trading rất nhiều, nhưng chỉ kiến thức được đóng gói thành playbook mới tạo ra hiệu suất lặp lại. Playbook là bộ quy tắc dùng được trong thực chiến: market condition nào, setup nào, rule nào, lỗi nào cần tránh. Khi có playbook, bạn không còn học lan man; bạn chỉ học những gì giúp playbook mạnh hơn.

**Thực hành 5 phút:** Tạo một thư mục hoặc trang riêng cho "playbook cốt lõi" của bạn và gom mọi rule vào đó.`,
  },
  {
    slug: 'he-thong-phai-co-dieu-kien-khong-giao-dich',
    title: 'Bài 82. Hệ thống phải có điều kiện không giao dịch',
    nameVi: 'Hệ thống phải có điều kiện không giao dịch',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 82,
    excerpt: 'Nhiều trader viết rất kỹ điều kiện vào lệnh nhưng gần như không định nghĩa điều kiện đứng ngoài.',
    content: `## Hệ thống phải có điều kiện không giao dịch

Nhiều trader viết rất kỹ điều kiện vào lệnh nhưng gần như không định nghĩa điều kiện đứng ngoài. Đây là lỗ hổng lớn. Một hệ thống hoàn chỉnh phải nói rõ khi nào không nên giao dịch: tin lớn, thanh khoản thấp, cấu trúc mơ hồ, tâm lý không ổn, hoặc vượt giới hạn lỗ ngày. Chính các điều kiện "không trade" mới giữ hệ thống sạch.

**Thực hành 3 phút:** Bổ sung vào playbook mục riêng: 5 tình huống tuyệt đối không giao dịch.`,
  },
  {
    slug: 'cai-tien-he-thong-can-nhip-review-co-dinh',
    title: 'Bài 83. Cải tiến hệ thống cần nhịp review cố định',
    nameVi: 'Cải tiến hệ thống cần nhịp review cố định',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 4,
    lessonNumber: 83,
    excerpt: 'Nếu mỗi khi thua vài lệnh bạn lại sửa hệ thống, bạn đang tối ưu bằng cảm xúc.',
    content: `## Cải tiến hệ thống cần nhịp review cố định

Nếu mỗi khi thua vài lệnh bạn lại sửa hệ thống, bạn đang tối ưu bằng cảm xúc. Ngược lại, nếu quá cứng nhắc và không bao giờ cải tiến, hệ thống cũng dễ tụt hiệu quả. Cách làm bài bản là review theo chu kỳ cố định: ví dụ mỗi tháng hoặc sau một số lượng mẫu đủ lớn. Điều này tạo cân bằng giữa ổn định và tiến hóa.

**Thực hành 4 phút:** Đặt lịch review hệ thống cố định thay vì sửa bất chợt giữa tuần.`,
  },
  {
    slug: 'kpi-trader-khong-chi-la-loi-nhuan',
    title: 'Bài 84. KPI trader không chỉ là lợi nhuận',
    nameVi: 'KPI trader không chỉ là lợi nhuận',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 5,
    lessonNumber: 84,
    excerpt: 'Ở cấp chuyên nghiệp, KPI phải đa chiều: tỷ lệ tuân thủ rule, số lệnh ngoài kế hoạch, drawdown tối đa, mức risk trung bình, chất lượng journal.',
    content: `## KPI trader không chỉ là lợi nhuận

Ở cấp chuyên nghiệp, KPI phải đa chiều: tỷ lệ tuân thủ rule, số lệnh ngoài kế hoạch, drawdown tối đa, mức risk trung bình, chất lượng journal, và tất nhiên là lợi nhuận. Khi chỉ nhìn PnL, bạn rất dễ tưởng mình tốt lên trong khi hành vi đang xấu đi. KPI đúng giúp quản trị đúng.

**Thực hành 5 phút:** Tạo dashboard tuần với ít nhất 4 KPI ngoài lợi nhuận.`,
  },
  {
    slug: 'trader-muon-di-xa-phai-xay-nang-luc-tu-kiem-soat',
    title: 'Bài 85. Trader muốn đi xa phải xây năng lực tự kiểm soát',
    nameVi: 'Trader muốn đi xa phải xây năng lực tự kiểm soát',
    category: 'Psychology',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 85,
    excerpt: 'Công cụ, kiến thức, phương pháp đều quan trọng. Nhưng thứ giúp bạn giữ được tất cả là năng lực tự kiểm soát.',
    content: `## Trader muốn đi xa phải xây năng lực tự kiểm soát

Công cụ, kiến thức, phương pháp đều quan trọng. Nhưng thứ giúp bạn giữ được tất cả là năng lực tự kiểm soát. Đây là tài sản nền tảng: biết dừng khi cần, biết giảm risk khi dữ liệu xấu, biết không phản ứng quá mức sau chuỗi thắng thua. Không có tự kiểm soát, mọi hệ thống tốt đều có ngày bị chính chủ nhân của nó phá hỏng.

**Thực hành 2 phút:** Viết ra một hành vi bạn cần kìm lại nhất trong trading hiện tại.`,
  },
  {
    slug: 'thuong-hieu-trader-khong-nen-xay-tren-ket-qua-ngan-han',
    title: 'Bài 86. Thương hiệu trader không nên xây trên kết quả ngắn hạn',
    nameVi: 'Thương hiệu trader không nên xây trên kết quả ngắn hạn',
    category: 'Psychology',
    difficulty: 'Advanced',
    readingTime: 4,
    lessonNumber: 86,
    excerpt: 'Nếu bạn muốn phát triển hình ảnh cá nhân trong lĩnh vực trading, đừng xây thương hiệu bằng vài màn khoe lệnh hoặc PnL ngắn hạn.',
    content: `## Thương hiệu trader không nên xây trên kết quả ngắn hạn

Nếu bạn muốn phát triển hình ảnh cá nhân trong lĩnh vực trading, đừng xây thương hiệu bằng vài màn khoe lệnh hoặc PnL ngắn hạn. Kiểu định vị đó dễ thu hút chú ý nhưng yếu về nền móng. Thương hiệu bền phải dựa trên nguyên tắc: rõ ràng, minh bạch, có triết lý, có giá trị giáo dục, và nhất quán qua thời gian. Cách làm cũ nhưng đúng vẫn luôn bền hơn đường tắt.

**Thực hành 4 phút:** Viết 3 giá trị cốt lõi bạn muốn người khác nhớ về mình ngoài chuyện lợi nhuận.`,
  },
  {
    slug: 'noi-dung-trader-co-gia-tri-phai-xuat-phat-tu-trai-nghiem-that',
    title: 'Bài 87. Nội dung trader có giá trị phải xuất phát từ trải nghiệm thật',
    nameVi: 'Nội dung trader có giá trị phải xuất phát từ trải nghiệm thật',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 5,
    lessonNumber: 87,
    excerpt: 'Rất nhiều người chia sẻ kiến thức trading nhưng nội dung rỗng vì không gắn với trải nghiệm vận hành.',
    content: `## Nội dung trader có giá trị phải xuất phát từ trải nghiệm thật

Rất nhiều người chia sẻ kiến thức trading nhưng nội dung rỗng vì không gắn với trải nghiệm vận hành. Nếu bạn muốn xây nội dung tốt, hãy nói từ bài học thật: lỗi đã gặp, điều chỉnh đã làm, framework đang dùng, giới hạn mình đang tôn trọng. Người xem có thể phân biệt khá nhanh giữa nội dung sống từ thực chiến và nội dung chỉ lắp ghép lý thuyết.

**Thực hành 5 phút:** Viết một note ngắn về một lỗi trading bạn từng trả giá và bài học rút ra.`,
  },
  {
    slug: 'ib-ben-vung-phai-quan-tri-ky-vong-khach-hang',
    title: 'Bài 88. IB bền vững phải quản trị kỳ vọng khách hàng',
    nameVi: 'IB bền vững phải quản trị kỳ vọng khách hàng',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 4,
    lessonNumber: 88,
    excerpt: 'Một sai lầm nghiêm trọng trong mô hình IB là thu hút khách hàng bằng kỳ vọng sai: lợi nhuận nhanh, ít rủi ro, dễ kiếm tiền.',
    content: `## IB bền vững phải quản trị kỳ vọng khách hàng

Một sai lầm nghiêm trọng trong mô hình IB là thu hút khách hàng bằng kỳ vọng sai: lợi nhuận nhanh, ít rủi ro, dễ kiếm tiền. Mô hình đó có thể tăng chuyển đổi ngắn hạn nhưng gây hỏng tệp khách hàng về dài hạn. IB bài bản phải làm rõ rủi ro, giải thích đúng sản phẩm, và đặt nền trên việc hỗ trợ khách hàng vận hành tốt hơn, không phải bị kích thích giao dịch quá mức.

**Thực hành 4 phút:** Soát lại thông điệp bạn dùng và loại bỏ mọi câu mang hàm ý "dễ thắng" hoặc "gần như chắc ăn".`,
  },
  {
    slug: 'he-sinh-thai-trader-can-luong-gia-tri-ro',
    title: 'Bài 89. Hệ sinh thái trader cần luồng giá trị rõ',
    nameVi: 'Hệ sinh thái trader cần luồng giá trị rõ',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 5,
    lessonNumber: 89,
    excerpt: 'Nếu bạn mở rộng sang cộng đồng, đào tạo, IB, tín hiệu, hoặc mentoring, bạn cần vẽ rõ hành trình giá trị.',
    content: `## Hệ sinh thái trader cần luồng giá trị rõ

Nếu bạn mở rộng sang cộng đồng, đào tạo, IB, tín hiệu, hoặc mentoring, bạn cần vẽ rõ hành trình giá trị. Người mới vào sẽ nhận gì, học gì, được lọc như thế nào, lên tầng nào tiếp theo, và tiêu chuẩn để ở lại là gì. Không có luồng giá trị rõ, hệ sinh thái sẽ rối, khó quản trị và dễ mất chất lượng.

**Thực hành 5 phút:** Vẽ sơ đồ đơn giản từ người mới → học → thực hành → giữ chân → nâng cấp dịch vụ.`,
  },
  {
    slug: 'team-trading-can-rule-manh-hon-cam-hung-ca-nhan',
    title: 'Bài 90. Team trading cần rule mạnh hơn cảm hứng cá nhân',
    nameVi: 'Team trading cần rule mạnh hơn cảm hứng cá nhân',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 4,
    lessonNumber: 90,
    excerpt: 'Khi giao dịch một mình, bạn có thể xoay quanh cá tính của bản thân.',
    content: `## Team trading cần rule mạnh hơn cảm hứng cá nhân

Khi giao dịch một mình, bạn có thể xoay quanh cá tính của bản thân. Nhưng khi bắt đầu làm việc cùng team, mọi thứ phải dựa trên rule, vai trò và cấu trúc báo cáo. Team trading hoặc team nội dung/IB muốn hiệu quả phải có trách nhiệm rõ ràng: ai phân tích, ai tổng hợp, ai duyệt, ai chăm khách, ai theo KPI. Tính tổ chức là điều không thể bỏ qua.

**Thực hành 4 phút:** Nếu bạn đang làm nhóm, hãy ghi rõ 3 vai trò cốt lõi và trách nhiệm tương ứng.`,
  },
  {
    slug: 'khong-phai-trader-gioi-nao-cung-nen-day',
    title: 'Bài 91. Không phải trader giỏi nào cũng nên dạy',
    nameVi: 'Không phải trader giỏi nào cũng nên dạy',
    category: 'Psychology',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 91,
    excerpt: 'Khả năng giao dịch và khả năng truyền đạt là hai năng lực khác nhau.',
    content: `## Không phải trader giỏi nào cũng nên dạy

Khả năng giao dịch và khả năng truyền đạt là hai năng lực khác nhau. Có người làm rất tốt nhưng không biết hệ thống hóa kiến thức. Nếu muốn đào tạo người khác, bạn cần thêm năng lực sư phạm: chia nhỏ kiến thức, nói rõ logic, kiểm soát kỳ vọng, và hướng dẫn thực hành từng bước. Đây là bài toán nghề nghiệp, không chỉ là bài toán chuyên môn.

**Thực hành 3 phút:** Chọn một khái niệm bạn dùng hằng ngày và thử giải thích lại như đang nói với người mới hoàn toàn.`,
  },
  {
    slug: 'xay-khoa-hoc-trader-phai-di-tu-van-de-that',
    title: 'Bài 92. Xây khóa học trader phải đi từ vấn đề thật',
    nameVi: 'Xây khóa học trader phải đi từ vấn đề thật',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 5,
    lessonNumber: 92,
    excerpt: 'Khóa học tốt không bắt đầu từ việc "tôi biết nhiều gì", mà từ việc "người học đang kẹt ở đâu".',
    content: `## Xây khóa học trader phải đi từ vấn đề thật

Khóa học tốt không bắt đầu từ việc "tôi biết nhiều gì", mà từ việc "người học đang kẹt ở đâu". Nếu học viên đang yếu về tâm lý, mà bạn dồn quá nhiều vào mô hình phức tạp, họ sẽ không vận hành được. Tư duy thiết kế chương trình cần đi từ nút thắt thực tế: tâm lý, risk, chart, cấu trúc, kỷ luật, journal, backtest, hệ thống.

**Thực hành 5 phút:** Liệt kê 5 vấn đề lớn nhất của tệp trader bạn muốn phục vụ.`,
  },
  {
    slug: 'quy-trinh-cham-soc-khach-hang-trong-ib-quan-trong-hon-noi-dung-quang-ba',
    title: 'Bài 93. Quy trình chăm sóc khách hàng trong IB quan trọng hơn nội dung quảng bá',
    nameVi: 'Quy trình chăm sóc khách hàng trong IB quan trọng hơn nội dung quảng bá',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 4,
    lessonNumber: 93,
    excerpt: 'Nhiều người tập trung quá mạnh vào kéo lead nhưng bỏ quên giai đoạn sau đó.',
    content: `## Quy trình chăm sóc khách hàng trong IB quan trọng hơn nội dung quảng bá

Nhiều người tập trung quá mạnh vào kéo lead nhưng bỏ quên giai đoạn sau đó. Trong thực tế, retention mới là nền lợi nhuận bền. Khách hàng ở lại khi họ hiểu sản phẩm, được hỗ trợ đúng lúc, được định hướng đúng rủi ro, và cảm thấy hệ thống của bạn có trách nhiệm. Vận hành truyền thống, chặt chẽ và có hậu kiểm vẫn luôn hiệu quả.

**Thực hành 4 phút:** Viết quy trình 3 bước sau khi khách hàng đăng ký: chào đón, hướng dẫn, theo dõi.`,
  },
  {
    slug: 'du-lieu-khach-hang-cung-can-duoc-journal',
    title: 'Bài 94. Dữ liệu khách hàng cũng cần được journal',
    nameVi: 'Dữ liệu khách hàng cũng cần được journal',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 5,
    lessonNumber: 94,
    excerpt: 'Trader journal lệnh, còn người làm IB hoặc hệ sinh thái cũng cần journal khách hàng.',
    content: `## Dữ liệu khách hàng cũng cần được journal

Trader journal lệnh, còn người làm IB hoặc hệ sinh thái cũng cần journal khách hàng. Bạn cần biết khách đến từ đâu, vào vì lý do gì, rời đi vì lý do gì, nội dung nào giữ chân tốt, hỗ trợ nào tạo giá trị. Không có dữ liệu, vận hành chỉ dựa trên cảm giác. Cảm giác đôi khi đúng, nhưng không đủ để scale.

**Thực hành 5 phút:** Tạo bảng đơn giản theo dõi nguồn lead, nhu cầu, trạng thái và mức độ tương tác.`,
  },
  {
    slug: 'mo-rong-dich-vu-qua-som-de-lam-he-thong-yeu-di',
    title: 'Bài 95. Mở rộng dịch vụ quá sớm dễ làm hệ thống yếu đi',
    nameVi: 'Mở rộng dịch vụ quá sớm dễ làm hệ thống yếu đi',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 95,
    excerpt: 'Nhiều trader hoặc đội ngũ IB sau khi có chút đà tăng trưởng liền mở thêm quá nhiều sản phẩm.',
    content: `## Mở rộng dịch vụ quá sớm dễ làm hệ thống yếu đi

Nhiều trader hoặc đội ngũ IB sau khi có chút đà tăng trưởng liền mở thêm quá nhiều sản phẩm: tín hiệu, khóa học, mentoring, cộng đồng VIP, copy trade, nội dung trả phí. Mở rộng không sai, nhưng nếu nền vận hành còn mỏng, chất lượng sẽ tụt và niềm tin thị trường sẽ hao mòn. Mở rộng đúng phải dựa trên năng lực lõi đã ổn định.

**Thực hành 3 phút:** Kiểm tra xem hiện tại đâu là dịch vụ lõi tạo giá trị rõ nhất, và dừng phân tán khỏi nó quá sớm.`,
  },
  {
    slug: 'he-thong-manh-phai-chiu-duoc-giai-doan-kho',
    title: 'Bài 96. Hệ thống mạnh phải chịu được giai đoạn khó',
    nameVi: 'Hệ thống mạnh phải chịu được giai đoạn khó',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 4,
    lessonNumber: 96,
    excerpt: 'Ai cũng trông chuyên nghiệp khi thị trường thuận và kết quả đẹp.',
    content: `## Hệ thống mạnh phải chịu được giai đoạn khó

Ai cũng trông chuyên nghiệp khi thị trường thuận và kết quả đẹp. Năng lực thật chỉ lộ ra khi gặp drawdown, khách hàng giảm tương tác, hoặc team vận hành có lỗi. Hệ thống tốt không phải hệ thống không gặp vấn đề; nó là hệ thống có cơ chế xử lý vấn đề mà không sụp. Đây là tư duy rất cũ nhưng rất đúng: xây cho lúc khó, không chỉ cho lúc thuận.

**Thực hành 4 phút:** Viết một "kịch bản xấu" và cách bạn sẽ ứng phó theo quy trình, không theo cảm xúc.`,
  },
  {
    slug: 'tu-duy-dai-han-giup-ban-bot-quyet-dinh-do',
    title: 'Bài 97. Tư duy dài hạn giúp bạn bớt quyết định dở',
    nameVi: 'Tư duy dài hạn giúp bạn bớt quyết định dở',
    category: 'Psychology',
    difficulty: 'Advanced',
    readingTime: 2,
    lessonNumber: 97,
    excerpt: 'Khi nhìn quá ngắn, mọi thứ đều thành áp lực: một ngày lỗ, một tuần chậm, một chiến dịch chưa ra doanh số.',
    content: `## Tư duy dài hạn giúp bạn bớt quyết định dở

Khi nhìn quá ngắn, mọi thứ đều thành áp lực: một ngày lỗ, một tuần chậm, một chiến dịch chưa ra doanh số. Khi nhìn theo quý hoặc theo năm, bạn dễ chấp nhận hơn những dao động cần thiết của một hệ thống đang trưởng thành. Tư duy dài hạn không làm bạn chậm lại; nó giúp bạn ra quyết định bớt thiển cận.

**Thực hành 2 phút:** Viết mục tiêu 12 tháng thay vì chỉ nhìn mục tiêu tuần này.`,
  },
  {
    slug: 'khong-co-he-sinh-thai-manh-neu-nguoi-dung-dau-thieu-ky-luat',
    title: 'Bài 98. Không có hệ sinh thái mạnh nếu người đứng đầu thiếu kỷ luật',
    nameVi: 'Không có hệ sinh thái mạnh nếu người đứng đầu thiếu kỷ luật',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 98,
    excerpt: 'Cuối cùng, mọi hệ thống đều phản ánh người vận hành nó.',
    content: `## Không có hệ sinh thái mạnh nếu người đứng đầu thiếu kỷ luật

Cuối cùng, mọi hệ thống đều phản ánh người vận hành nó. Nếu người đứng đầu thiếu kỷ luật, thay đổi cảm hứng liên tục, nói một đằng làm một nẻo, thì sớm muộn team, cộng đồng hay khách hàng cũng cảm nhận được. Kỷ luật cá nhân là trần năng lực của tổ chức. Muốn xây lớn, trước hết phải giữ chuẩn ở quy mô nhỏ.

**Thực hành 3 phút:** Chọn một thói quen vận hành bạn cần làm đều hằng ngày và theo dõi nó liên tục 14 ngày.`,
  },
  {
    slug: 'trader-truong-thanh-biet-minh-dang-xay-gi',
    title: 'Bài 99. Trader trưởng thành biết mình đang xây gì',
    nameVi: 'Trader trưởng thành biết mình đang xây gì',
    category: 'Psychology',
    difficulty: 'Advanced',
    readingTime: 5,
    lessonNumber: 99,
    excerpt: 'Ở giai đoạn đầu, bạn chỉ muốn thắng. Ở giai đoạn sau, bạn cần trả lời một câu hỏi quan trọng hơn: tôi đang xây điều gì?',
    content: `## Trader trưởng thành biết mình đang xây gì

Ở giai đoạn đầu, bạn chỉ muốn thắng. Ở giai đoạn sau, bạn cần trả lời một câu hỏi quan trọng hơn: tôi đang xây điều gì? Một nghề giao dịch cá nhân? Một thương hiệu giáo dục? Một mô hình IB? Một team phân tích? Khi đích đến rõ, hệ thống, nội dung, quy trình và quyết định mở rộng mới đồng bộ. Không rõ đích đến thì rất dễ tiêu tốn nguồn lực vào việc không phục vụ chiến lược.

**Thực hành 5 phút:** Viết một câu mô tả mô hình bạn muốn xây trong 2 năm tới.`,
  },
  {
    slug: 'dinh-cao-cua-trading-la-su-nhat-quan-co-cau-truc',
    title: 'Bài 100. Đỉnh cao của trading là sự nhất quán có cấu trúc',
    nameVi: 'Đỉnh cao của trading là sự nhất quán có cấu trúc',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 100,
    excerpt: 'Kết quả lớn trong trading hiếm khi đến từ một bí kíp thần kỳ.',
    content: `## Đỉnh cao của trading là sự nhất quán có cấu trúc

Kết quả lớn trong trading hiếm khi đến từ một bí kíp thần kỳ. Nó đến từ việc lặp lại những điều đúng trong thời gian đủ dài: risk đúng, review đúng, dừng đúng lúc, tăng quy mô đúng nhịp, và luôn giữ hệ thống sạch. Đây là con đường ít hào nhoáng nhưng bền. Người đi xa thường là người giữ được kỷ luật với những điều căn bản.

**Thực hành 3 phút:** Tự hoàn thành câu này: *"Điều tôi cần cải thiện nhất để trở nên nhất quán hơn là…"*`,
  },
  // === INTERMEDIATE (Bài 101–125) - Phục hồi sau drawdown ===
  {
    slug: 'drawdown-khong-phai-tin-hieu-de-tang-toc',
    title: 'Bài 101. Drawdown không phải tín hiệu để tăng tốc',
    nameVi: 'Drawdown không phải tín hiệu để tăng tốc',
    category: 'Psychology',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 101,
    excerpt: 'Khi tài khoản giảm, bản năng phổ biến là muốn trade nhiều hơn để bù lại. Đó là phản xạ sai.',
    content: `## Drawdown không phải tín hiệu để tăng tốc

Khi tài khoản giảm, bản năng phổ biến là muốn trade nhiều hơn để bù lại. Đó là phản xạ sai. Drawdown không yêu cầu bạn tăng tốc; nó yêu cầu bạn giảm sai số. Giai đoạn này, ưu tiên số một là giữ đầu óc tỉnh táo và ngăn hệ thống bị phá thêm. Trader trưởng thành hiểu rằng phục hồi không bắt đầu bằng lệnh thắng, mà bắt đầu bằng việc chặn chuỗi quyết định tệ.

**Thực hành 2 phút:** Khi drawdown xuất hiện, giảm tần suất trước khi nghĩ đến lợi nhuận.`,
  },
  {
    slug: 'viec-dau-tien-sau-chuoi-thua-la-dung',
    title: 'Bài 102. Việc đầu tiên sau chuỗi thua là dừng',
    nameVi: 'Việc đầu tiên sau chuỗi thua là dừng',
    category: 'Psychology',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 102,
    excerpt: 'Sau 3–5 lệnh thua liên tục, bạn không cần một setup mới. Bạn cần khoảng dừng.',
    content: `## Việc đầu tiên sau chuỗi thua là dừng

Sau 3–5 lệnh thua liên tục, bạn không cần một setup mới. Bạn cần khoảng dừng. Dừng không phải vì yếu, mà vì cần tách mình ra khỏi trạng thái phản ứng. Nếu tiếp tục vào lệnh trong lúc đầu óc đang nóng, bạn đang giao dịch để giải tỏa cảm xúc chứ không phải để kiếm tiền. Tạm ngắt chu kỳ là hành động quản trị rất chuyên nghiệp.

**Thực hành 3 phút:** Viết sẵn quy tắc "thua X lệnh liên tiếp = dừng Y thời gian".`,
  },
  {
    slug: 'dung-chua-drawdown-bang-long-tu-ai',
    title: 'Bài 103. Đừng chữa drawdown bằng lòng tự ái',
    nameVi: 'Đừng chữa drawdown bằng lòng tự ái',
    category: 'Psychology',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 103,
    excerpt: 'Nhiều trader không chịu được cảm giác "mình đang thua", nên cố gắng chứng minh bản thân bằng một cú trade lớn.',
    content: `## Đừng chữa drawdown bằng lòng tự ái

Nhiều trader không chịu được cảm giác "mình đang thua", nên cố gắng chứng minh bản thân bằng một cú trade lớn. Kết quả thường là thua sâu hơn. Drawdown làm tổn thương cái tôi trước khi làm tổn thương tài khoản. Nếu không tách được hai thứ này, bạn sẽ biến giai đoạn phục hồi thành giai đoạn phá vốn. Cần nói thẳng: thị trường không quan tâm danh dự của bạn.

**Thực hành 2 phút:** Thay câu "tôi phải gỡ lại" bằng "tôi phải ổn định lại".`,
  },
  {
    slug: 'khong-phai-moi-chuoi-thua-deu-do-he-thong-hong',
    title: 'Bài 104. Không phải mọi chuỗi thua đều do hệ thống hỏng',
    nameVi: 'Không phải mọi chuỗi thua đều do hệ thống hỏng',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 5,
    lessonNumber: 104,
    excerpt: 'Một chuỗi thua có thể đến từ ba nguyên nhân: market condition không phù hợp, bạn thực thi sai, hoặc hệ thống thật sự suy yếu.',
    content: `## Không phải mọi chuỗi thua đều do hệ thống hỏng

Một chuỗi thua có thể đến từ ba nguyên nhân: market condition không phù hợp, bạn thực thi sai, hoặc hệ thống thật sự suy yếu. Nếu chưa phân biệt được ba nhóm này, bạn rất dễ sửa sai chỗ. Sai lầm điển hình là thua vài lệnh rồi kết luận chiến lược vô dụng. Phân tích nguyên nhân quan trọng hơn phản ứng nhanh.

**Thực hành 5 phút:** Xem lại 5 lệnh gần nhất và chia lỗi thành: thị trường, thực thi, hoặc hệ thống.`,
  },
  {
    slug: 'phuc-hoi-bat-dau-tu-thu-nho-quy-mo',
    title: 'Bài 105. Phục hồi bắt đầu từ thu nhỏ quy mô',
    nameVi: 'Phục hồi bắt đầu từ thu nhỏ quy mô',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 105,
    excerpt: 'Muốn quay lại trạng thái ổn định, bạn không nên giữ nguyên rủi ro như lúc bình thường.',
    content: `## Phục hồi bắt đầu từ thu nhỏ quy mô

Muốn quay lại trạng thái ổn định, bạn không nên giữ nguyên rủi ro như lúc bình thường. Thu nhỏ risk giúp giảm áp lực và cho phép bạn tập trung vào chất lượng hành vi. Đây là bước chuyển rất thực dụng: không cố chứng minh, không cố tăng tốc, chỉ ưu tiên làm sạch quy trình. Giảm risk không làm bạn chậm lại; nó làm bạn bớt tự phá.

**Thực hành 2 phút:** Giảm risk mỗi lệnh xuống một nửa trong giai đoạn phục hồi.`,
  },
  {
    slug: 'khi-khong-tin-vao-chinh-minh-hay-quay-ve-dieu-co-ban',
    title: 'Bài 106. Khi không tin vào chính mình, hãy quay về điều cơ bản',
    nameVi: 'Khi không tin vào chính mình, hãy quay về điều cơ bản',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 4,
    lessonNumber: 106,
    excerpt: 'Sau drawdown, trader thường mất cảm giác về market và bắt đầu nghi ngờ mọi thứ.',
    content: `## Khi không tin vào chính mình, hãy quay về điều cơ bản

Sau drawdown, trader thường mất cảm giác về market và bắt đầu nghi ngờ mọi thứ. Lúc này, thêm chiến lược mới là quyết định sai. Bạn nên quay về nền tảng cũ: cấu trúc, risk, setup chủ lực, checklist. Trong giai đoạn bất ổn, cái cũ và rõ ràng luôn hiệu quả hơn cái mới và kích thích.

**Thực hành 4 phút:** Chỉ giao dịch đúng một setup mạnh nhất của bạn trong tuần phục hồi.`,
  },
  {
    slug: 'lenh-dau-tien-sau-chuoi-thua-khong-can-phai-thang',
    title: 'Bài 107. Lệnh đầu tiên sau chuỗi thua không cần phải thắng',
    nameVi: 'Lệnh đầu tiên sau chuỗi thua không cần phải thắng',
    category: 'Psychology',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 107,
    excerpt: 'Sau một chuỗi thua, họ đặt quá nhiều ý nghĩa vào lệnh kế tiếp. Điều đó làm áp lực tăng vọt.',
    content: `## Lệnh đầu tiên sau chuỗi thua không cần phải thắng

Sau một chuỗi thua, họ đặt quá nhiều ý nghĩa vào lệnh kế tiếp. Điều đó làm áp lực tăng vọt. Mục tiêu đúng không phải là thắng ngay, mà là thực thi đúng. Nếu lệnh đầu tiên sau nghỉ vẫn lỗ nhưng được làm đúng quy trình, đó vẫn là một bước tiến. Bạn đang hồi phục năng lực, không phải săn cảm giác.

**Thực hành 2 phút:** Đánh giá lệnh quay lại bằng chất lượng thực thi, không phải bằng kết quả tiền.`,
  },
  {
    slug: 'chuoi-thang-sau-drawdown-cung-rat-nguy-hiem',
    title: 'Bài 108. Chuỗi thắng sau drawdown cũng rất nguy hiểm',
    nameVi: 'Chuỗi thắng sau drawdown cũng rất nguy hiểm',
    category: 'Psychology',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 108,
    excerpt: 'Vài lệnh thắng sau giai đoạn xấu có thể khiến trader mất kiểm soát nhanh.',
    content: `## Chuỗi thắng sau drawdown cũng rất nguy hiểm

Nghe có vẻ ngược đời, nhưng vài lệnh thắng sau giai đoạn xấu có thể khiến trader mất kiểm soát nhanh. Họ tưởng mình "đã trở lại", rồi tăng lot quá sớm. Phục hồi thật sự không được đo bằng vài lệnh thắng, mà bằng sự ổn định trong nhiều vòng lặp. Đừng lấy cảm giác nhẹ nhõm làm bằng chứng rằng hệ thống đã ổn.

**Thực hành 3 phút:** Sau chuỗi thắng đầu tiên, giữ nguyên risk thêm một thời gian thay vì tăng ngay.`,
  },
  {
    slug: 'giai-doan-xau-la-luc-phai-do-hanh-vi-ky-nhat',
    title: 'Bài 109. Giai đoạn xấu là lúc phải đo hành vi kỹ nhất',
    nameVi: 'Giai đoạn xấu là lúc phải đo hành vi kỹ nhất',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 5,
    lessonNumber: 109,
    excerpt: 'Khi tài khoản tăng, nhiều lỗi bị che khuất bởi kết quả. Khi drawdown xuất hiện, hành vi thật lộ rõ.',
    content: `## Giai đoạn xấu là lúc phải đo hành vi kỹ nhất

Khi tài khoản tăng, nhiều lỗi bị che khuất bởi kết quả. Khi drawdown xuất hiện, hành vi thật lộ rõ. Đây là thời điểm phù hợp nhất để soi kỹ journal, lỗi cảm xúc, tần suất vào lệnh, thời điểm phá rule và cách bạn phản ứng sau mỗi sai lầm. Nói cách khác, giai đoạn xấu là lúc dữ liệu có giá trị nhất.

**Thực hành 5 phút:** Highlight toàn bộ lệnh ngoài kế hoạch trong 2 tuần gần nhất.`,
  },
  {
    slug: 'dung-tu-co-lap-khi-dang-lech-he-thong',
    title: 'Bài 110. Đừng tự cô lập khi đang lệch hệ thống',
    nameVi: 'Đừng tự cô lập khi đang lệch hệ thống',
    category: 'Psychology',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 110,
    excerpt: 'Nhiều trader khi giao dịch tệ lại thu mình hoàn toàn và tránh mọi hình thức review.',
    content: `## Đừng tự cô lập khi đang lệch hệ thống

Nhiều trader khi giao dịch tệ lại thu mình hoàn toàn và tránh mọi hình thức review. Điều này dễ làm sai lầm kéo dài hơn. Nếu bạn có mentor, team, hoặc một người đủ khách quan, hãy dùng họ như một lớp kiểm định. Góc nhìn bên ngoài thường giúp chỉ ra những lệch chuẩn mà bản thân bạn đang không thấy.

**Thực hành 3 phút:** Chọn một người tin cậy và gửi cho họ 3 lệnh gần nhất để audit.`,
  },
  {
    slug: 'phuc-hoi-can-tieu-chuan-ro-rang',
    title: 'Bài 111. Phục hồi cần tiêu chuẩn rõ ràng',
    nameVi: 'Phục hồi cần tiêu chuẩn rõ ràng',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 4,
    lessonNumber: 111,
    excerpt: 'Bạn không thể nói "khi nào ổn tôi sẽ tăng lại". Câu đó quá mơ hồ.',
    content: `## Phục hồi cần tiêu chuẩn rõ ràng

Bạn không thể nói "khi nào ổn tôi sẽ tăng lại". Câu đó quá mơ hồ. Giai đoạn phục hồi cần tiêu chuẩn định lượng: bao nhiêu lệnh đúng quy trình liên tiếp, bao nhiêu ngày không phá rule, mức drawdown hồi lại bao nhiêu, hay bao nhiêu tuần giữ được journal sạch. Cái gì không đo được thì rất khó quản trị.

**Thực hành 4 phút:** Viết 3 điều kiện cụ thể để kết thúc chế độ phục hồi.`,
  },
  {
    slug: 'khong-phai-nghi-dai-la-giai-phap-tot-nhat',
    title: 'Bài 112. Không phải nghỉ dài là giải pháp tốt nhất',
    nameVi: 'Không phải nghỉ dài là giải pháp tốt nhất',
    category: 'Psychology',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 112,
    excerpt: 'Nghỉ có giá trị, nhưng nghỉ quá lâu đôi khi làm bạn mất nhịp và quay lại với nhiều lo lắng hơn.',
    content: `## Không phải nghỉ dài là giải pháp tốt nhất

Nghỉ có giá trị, nhưng nghỉ quá lâu đôi khi làm bạn mất nhịp và quay lại với nhiều lo lắng hơn. Quan trọng không phải nghỉ bao lâu, mà nghỉ để làm gì. Nghỉ để làm sạch đầu óc, xem lại dữ liệu và tái cấu trúc quy trình thì tốt. Nghỉ chỉ để tránh cảm giác khó chịu thì chưa giải quyết gốc vấn đề.

**Thực hành 2 phút:** Trong thời gian nghỉ, bắt buộc hoàn thành một buổi review thay vì chỉ "không trade".`,
  },
  {
    slug: 'mat-niem-tin-vao-he-thong-thuong-bat-dau-tu-du-lieu-thieu-ro',
    title: 'Bài 113. Mất niềm tin vào hệ thống thường bắt đầu từ dữ liệu thiếu rõ',
    nameVi: 'Mất niềm tin vào hệ thống thường bắt đầu từ dữ liệu thiếu rõ',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 4,
    lessonNumber: 113,
    excerpt: 'Nếu bạn không biết chiến lược này từng có chuỗi thua tối đa là bao nhiêu, drawdown hiện tại sẽ luôn cảm giác như tận thế.',
    content: `## Mất niềm tin vào hệ thống thường bắt đầu từ dữ liệu thiếu rõ

Nếu bạn không biết chiến lược này từng có chuỗi thua tối đa là bao nhiêu, drawdown hiện tại sẽ luôn cảm giác như tận thế. Trader có dữ liệu đủ sâu sẽ bình tĩnh hơn vì họ biết điều gì nằm trong vùng bình thường. Thiếu dữ liệu làm cảm xúc phóng đại rủi ro. Đó là lý do backtest và journal không phải việc phụ.

**Thực hành 4 phút:** Xác định chuỗi thua lớn nhất mà hệ thống từng có trong dữ liệu của bạn.`,
  },
  {
    slug: 'mot-tuan-giao-dich-xau-khong-noi-len-su-nghiep',
    title: 'Bài 114. Một tuần giao dịch xấu không nói lên sự nghiệp',
    nameVi: 'Một tuần giao dịch xấu không nói lên sự nghiệp',
    category: 'Psychology',
    difficulty: 'Intermediate',
    readingTime: 1,
    lessonNumber: 114,
    excerpt: 'Trader hay phóng to kết quả ngắn hạn thành kết luận lớn.',
    content: `## Một tuần giao dịch xấu không nói lên sự nghiệp

Trader hay phóng to kết quả ngắn hạn thành kết luận lớn. Một tuần âm không có nghĩa là bạn thất bại. Một tháng chậm cũng không đồng nghĩa hệ thống chết. Tư duy dài hạn giúp bạn không đưa ra quyết định quá mức vì biến động ngắn hạn. Không có sự nghiệp nào được đo đúng bằng vài ngày xấu.

**Thực hành 1 phút:** Khi stress, tự nhắc: "Tôi đang nhìn một đoạn ngắn, không phải cả con đường."`,
  },
  {
    slug: 'ky-luat-sau-thua-con-quan-trong-hon-ky-luat-luc-binh-thuong',
    title: 'Bài 115. Kỷ luật sau thua còn quan trọng hơn kỷ luật lúc bình thường',
    nameVi: 'Kỷ luật sau thua còn quan trọng hơn kỷ luật lúc bình thường',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 115,
    excerpt: 'Làm đúng khi mọi thứ thuận lợi không khó. Giá trị thật nằm ở việc bạn có giữ cấu trúc khi bị áp lực hay không.',
    content: `## Kỷ luật sau thua còn quan trọng hơn kỷ luật lúc bình thường

Làm đúng khi mọi thứ thuận lợi không khó. Giá trị thật nằm ở việc bạn có giữ cấu trúc khi bị áp lực hay không. Giai đoạn sau thua là nơi phân biệt trader có nghề với trader theo cảm xúc. Không phải ai cũng tránh được drawdown, nhưng người đi xa là người không để drawdown biến thành sự sụp đổ hành vi.

**Thực hành 3 phút:** Sau mỗi lệnh lỗ, bắt buộc nghỉ 5 phút trước khi được phép phân tích lệnh mới.`,
  },
  {
    slug: 'he-thong-phuc-hoi-phai-don-gian-hoa-quyet-dinh',
    title: 'Bài 116. Hệ thống phục hồi phải đơn giản hóa quyết định',
    nameVi: 'Hệ thống phục hồi phải đơn giản hóa quyết định',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 4,
    lessonNumber: 116,
    excerpt: 'Khi tâm lý chưa vững, bạn không nên dùng hệ thống quá nhiều biến số.',
    content: `## Hệ thống phục hồi phải đơn giản hóa quyết định

Khi tâm lý chưa vững, bạn không nên dùng hệ thống quá nhiều biến số. Càng nhiều lựa chọn, đầu óc càng mệt và càng dễ ra quyết định lệch chuẩn. Trong pha phục hồi, đơn giản hóa là chiến lược thông minh: ít cặp, ít setup, ít khung giờ, ít biến số. Mục tiêu là khôi phục độ chính xác vận hành.

**Thực hành 4 phút:** Cắt bớt một nửa danh sách theo dõi trong tuần tới.`,
  },
  {
    slug: 'cam-giac-so-bam-lenh-cung-la-du-lieu',
    title: 'Bài 117. Cảm giác "sợ bấm lệnh" cũng là dữ liệu',
    nameVi: 'Cảm giác "sợ bấm lệnh" cũng là dữ liệu',
    category: 'Psychology',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 117,
    excerpt: 'Sau chuỗi thua, có trader overtrade, nhưng cũng có trader tê liệt và không dám vào lệnh dù setup đúng.',
    content: `## Cảm giác "sợ bấm lệnh" cũng là dữ liệu

Sau chuỗi thua, có trader overtrade, nhưng cũng có trader tê liệt và không dám vào lệnh dù setup đúng. Đây không phải yếu đuối; đây là phản ứng sau tổn thương tâm lý. Điều cần làm là không ép mình phải dũng cảm, mà từng bước khôi phục niềm tin bằng risk nhỏ, setup rõ và quy trình ngắn gọn.

**Thực hành 2 phút:** Nếu sợ vào lệnh, giảm quy mô thay vì né hoàn toàn một setup đúng plan.`,
  },
  {
    slug: 'khong-sua-qua-nhieu-thu-cung-luc',
    title: 'Bài 118. Không sửa quá nhiều thứ cùng lúc',
    nameVi: 'Không sửa quá nhiều thứ cùng lúc',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 4,
    lessonNumber: 118,
    excerpt: 'Sau drawdown, trader hay muốn thay đổi mọi thứ: setup, timeframe, risk, giờ trade, cặp tiền, cách chốt lời.',
    content: `## Không sửa quá nhiều thứ cùng lúc

Sau drawdown, trader hay muốn thay đổi mọi thứ: setup, timeframe, risk, giờ trade, cặp tiền, cách chốt lời. Đó là phản ứng dễ hiểu nhưng cực kỳ nguy hiểm, vì bạn sẽ không biết yếu tố nào thật sự tạo khác biệt. Cải tiến đúng phải theo từng lớp, từng biến số, từng giai đoạn. Trật tự tạo ra sự rõ ràng.

**Thực hành 4 phút:** Trong một chu kỳ review, chỉ chỉnh tối đa một biến số chính.`,
  },
  {
    slug: 'hoi-phuc-von-khac-voi-hoi-phuc-tam-ly',
    title: 'Bài 119. Hồi phục vốn khác với hồi phục tâm lý',
    nameVi: 'Hồi phục vốn khác với hồi phục tâm lý',
    category: 'Psychology',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 119,
    excerpt: 'Có lúc tài khoản đã hồi một phần, nhưng đầu óc vẫn còn căng, dễ sợ hãi hoặc tự ái.',
    content: `## Hồi phục vốn khác với hồi phục tâm lý

Có lúc tài khoản đã hồi một phần, nhưng đầu óc vẫn còn căng, dễ sợ hãi hoặc tự ái. Ngược lại, có lúc bạn đã bình tĩnh trở lại dù vốn chưa về như cũ. Đừng nhầm hai tiến trình này là một. Muốn trở lại hoàn chỉnh, cả tài khoản và hệ thần kinh vận hành đều phải về trạng thái ổn định.

**Thực hành 3 phút:** Chấm riêng hai điểm: tình trạng vốn và tình trạng tâm lý, đừng gộp chung.`,
  },
  {
    slug: 'lenh-tot-trong-giai-doan-xau-la-tai-san-lon',
    title: 'Bài 120. Lệnh tốt trong giai đoạn xấu là tài sản lớn',
    nameVi: 'Lệnh tốt trong giai đoạn xấu là tài sản lớn',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 120,
    excerpt: 'Khi đang drawdown, một lệnh đúng quy trình có giá trị rất cao, dù nó chỉ lời nhỏ.',
    content: `## Lệnh tốt trong giai đoạn xấu là tài sản lớn

Khi đang drawdown, một lệnh đúng quy trình có giá trị rất cao, dù nó chỉ lời nhỏ. Nó nhắc bạn rằng mình vẫn còn nền tảng, vẫn còn năng lực thực thi. Giai đoạn khó không đòi hỏi những pha xuất sắc. Nó đòi hỏi những điểm sáng nhỏ nhưng sạch. Từ đó, niềm tin được xây lại đúng cách.

**Thực hành 2 phút:** Chọn một lệnh gần đây làm "lệnh mẫu" và ghi rõ vì sao nó sạch.`,
  },
  {
    slug: 'khong-dung-ky-vong-cao-de-chua-tam-ly-thap',
    title: 'Bài 121. Không dùng kỳ vọng cao để chữa tâm lý thấp',
    nameVi: 'Không dùng kỳ vọng cao để chữa tâm lý thấp',
    category: 'Psychology',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 121,
    excerpt: 'Khi tinh thần xuống, nhiều trader lại đặt mục tiêu lợi nhuận cao để tự kích mình.',
    content: `## Không dùng kỳ vọng cao để chữa tâm lý thấp

Khi tinh thần xuống, nhiều trader lại đặt mục tiêu lợi nhuận cao để tự kích mình. Đây là sai lầm quản trị. Kỳ vọng cao trong lúc nền tâm lý yếu chỉ làm áp lực nặng thêm. Cần hạ mục tiêu, siết quy trình và quay về tư duy thủ công, chậm nhưng chắc. Trong vận hành thực tế, lúc yếu phải chơi bài phòng thủ.

**Thực hành 2 phút:** Đổi mục tiêu tuần từ "kiếm tiền" sang "không phá rule".`,
  },
  {
    slug: 'he-thong-truong-thanh-luon-co-che-do-phong-thu',
    title: 'Bài 122. Hệ thống trưởng thành luôn có chế độ phòng thủ',
    nameVi: 'Hệ thống trưởng thành luôn có chế độ phòng thủ',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 5,
    lessonNumber: 122,
    excerpt: 'Một setup tốt thôi chưa đủ. Hệ thống mạnh phải biết khi nào chuyển sang trạng thái phòng thủ.',
    content: `## Hệ thống trưởng thành luôn có chế độ phòng thủ

Một setup tốt thôi chưa đủ. Hệ thống mạnh phải biết khi nào chuyển sang trạng thái phòng thủ: giảm risk, giảm tần suất, giảm số cặp, giảm độ phức tạp. Đây không phải bi quan. Đây là quản trị chu kỳ. Tư duy có chế độ vận hành khác nhau giúp trader sống bền hơn rất nhiều.

**Thực hành 5 phút:** Thiết kế hai mode rõ ràng: bình thường và phòng thủ.`,
  },
  {
    slug: 'review-chuoi-thua-phai-di-tu-du-lieu-den-cam-xuc',
    title: 'Bài 123. Review chuỗi thua phải đi từ dữ liệu đến cảm xúc',
    nameVi: 'Review chuỗi thua phải đi từ dữ liệu đến cảm xúc',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 4,
    lessonNumber: 123,
    excerpt: 'Nhiều người review ngược: bắt đầu bằng việc tự trách, rồi mới nhìn chart.',
    content: `## Review chuỗi thua phải đi từ dữ liệu đến cảm xúc

Nhiều người review ngược: bắt đầu bằng việc tự trách, rồi mới nhìn chart. Cách đó dễ méo kết luận. Hãy đi từ dữ liệu: setup nào, market nào, lỗi nào, khung giờ nào, risk bao nhiêu. Sau đó mới đánh giá cảm xúc. Trật tự phân tích quyết định chất lượng bài học rút ra.

**Thực hành 4 phút:** Khi review, luôn bắt đầu từ số liệu và ảnh chụp chart trước khi viết cảm xúc.`,
  },
  {
    slug: 'co-nhung-drawdown-la-hoc-phi-cho-qua-trinh-truong-thanh',
    title: 'Bài 124. Có những drawdown là học phí cho quá trình trưởng thành',
    nameVi: 'Có những drawdown là học phí cho quá trình trưởng thành',
    category: 'Psychology',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 124,
    excerpt: 'Không phải mọi drawdown đều "xấu". Có những giai đoạn giảm vốn giúp bạn hiểu rõ mình chưa thật sự có hệ thống.',
    content: `## Có những drawdown là học phí cho quá trình trưởng thành

Không phải mọi drawdown đều "xấu". Có những giai đoạn giảm vốn giúp bạn hiểu rõ mình chưa thật sự có hệ thống, hoặc đang sống bằng vài thói quen nguy hiểm. Nếu biết xử lý đúng, drawdown sẽ trở thành giai đoạn tái cấu trúc rất giá trị. Nhưng chỉ có giá trị khi bạn chịu nhìn thẳng.

**Thực hành 2 phút:** Viết một câu trả lời: drawdown gần nhất đang dạy bạn điều gì?`,
  },
  {
    slug: 'muc-tieu-cua-phuc-hoi-la-tro-lai-dung-khong-tro-lai-nhanh',
    title: 'Bài 125. Mục tiêu của phục hồi là trở lại đúng, không trở lại nhanh',
    nameVi: 'Mục tiêu của phục hồi là trở lại đúng, không trở lại nhanh',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 1,
    lessonNumber: 125,
    excerpt: 'Trader nóng vội muốn hồi phục thật nhanh. Trader chuyên nghiệp muốn trở lại thật đúng.',
    content: `## Mục tiêu của phục hồi là trở lại đúng, không trở lại nhanh

Trader nóng vội muốn hồi phục thật nhanh. Trader chuyên nghiệp muốn trở lại thật đúng. Hai cách nghĩ này dẫn đến hai kết quả hoàn toàn khác nhau. Nếu quay lại quá nhanh, bạn dễ lặp lại vòng cũ. Nếu quay lại đúng, tốc độ có thể chậm hơn nhưng nền vận hành khỏe hơn. Cái bền luôn thắng cái vội.

**Thực hành 1 phút:** Tự nhắc: "Tôi không cần quay lại nhanh, tôi cần quay lại chuẩn."`,
  },
  // === ADVANCED (Bài 126–150) - Cơ chế chống tái phát và vận hành dài hạn ===
  {
    slug: 'he-thong-tot-phai-du-doan-truoc-luc-minh-se-yeu',
    title: 'Bài 126. Hệ thống tốt phải dự đoán trước lúc mình sẽ yếu',
    nameVi: 'Hệ thống tốt phải dự đoán trước lúc mình sẽ yếu',
    category: 'Psychology',
    difficulty: 'Advanced',
    readingTime: 5,
    lessonNumber: 126,
    excerpt: 'Đa số trader chỉ phản ứng khi đã mất kiểm soát. Hệ thống nâng cao phải làm ngược lại.',
    content: `## Hệ thống tốt phải dự đoán trước lúc mình sẽ yếu

Đa số trader chỉ phản ứng khi đã mất kiểm soát. Hệ thống nâng cao phải làm ngược lại: nhận diện trước các hoàn cảnh dễ làm bạn lệch chuẩn như thiếu ngủ, chuỗi thắng dài, chuỗi thua sâu, stress tài chính, hoặc phiên tin lớn. Dự đoán trước điểm yếu cá nhân là một phần của quản trị rủi ro hành vi.

**Thực hành 5 phút:** Liệt kê 5 hoàn cảnh khiến bạn dễ phá rule nhất.`,
  },
  {
    slug: 'circuit-breaker-la-cong-cu-cua-trader-truong-thanh',
    title: 'Bài 127. Circuit breaker là công cụ của trader trưởng thành',
    nameVi: 'Circuit breaker là công cụ của trader trưởng thành',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 4,
    lessonNumber: 127,
    excerpt: 'Trong doanh nghiệp, có cơ chế dừng khi rủi ro vượt ngưỡng. Trading cũng vậy.',
    content: `## Circuit breaker là công cụ của trader trưởng thành

Trong doanh nghiệp, có cơ chế dừng khi rủi ro vượt ngưỡng. Trading cũng vậy. Circuit breaker có thể là mức lỗ ngày, chuỗi lệnh sai quy trình, hoặc trạng thái tâm lý thấp. Khi được thiết kế tốt, nó bảo vệ bạn khỏi chính mình. Đây là cấu phần vận hành bắt buộc nếu muốn đi đường dài.

**Thực hành 4 phút:** Viết ra 3 điều kiện kích hoạt circuit breaker cá nhân.`,
  },
  {
    slug: 'he-thong-khong-chi-co-entry-ma-con-co-co-che-tu-ve',
    title: 'Bài 128. Hệ thống không chỉ có entry, mà còn có cơ chế tự vệ',
    nameVi: 'Hệ thống không chỉ có entry, mà còn có cơ chế tự vệ',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 128,
    excerpt: 'Nhiều trader dành 80% thời gian để tìm điểm vào và gần như không đầu tư gì cho cơ chế phòng hộ hành vi.',
    content: `## Hệ thống không chỉ có entry, mà còn có cơ chế tự vệ

Nhiều trader dành 80% thời gian để tìm điểm vào và gần như không đầu tư gì cho cơ chế phòng hộ hành vi. Đây là thiếu sót lớn. Một hệ thống hoàn chỉnh phải nói rõ: khi nào dừng, khi nào giảm risk, khi nào chỉ xem market mà không trade, khi nào cần audit lại toàn bộ dữ liệu. Tự vệ là một phần của edge.

**Thực hành 3 phút:** Mở playbook và thêm riêng mục "phản ứng khi hệ thống lệch".`,
  },
  {
    slug: 'tinh-ben-cua-trader-duoc-do-sau-cu-soc',
    title: 'Bài 129. Tính bền của trader được đo sau cú sốc',
    nameVi: 'Tính bền của trader được đo sau cú sốc',
    category: 'Psychology',
    difficulty: 'Advanced',
    readingTime: 2,
    lessonNumber: 129,
    excerpt: 'Ai cũng có thể trông rất tốt trong giai đoạn thuận lợi. Nhưng năng lực thực sự chỉ lộ ra sau một cú sốc.',
    content: `## Tính bền của trader được đo sau cú sốc

Ai cũng có thể trông rất tốt trong giai đoạn thuận lợi. Nhưng năng lực thực sự chỉ lộ ra sau một cú sốc: drawdown lớn, lỗi vận hành, thị trường khó đọc, hoặc áp lực ngoài đời. Người bền là người sau cú sốc vẫn giữ được cấu trúc. Đó là tiêu chuẩn cao hơn nhiều so với vài tháng kết quả đẹp.

**Thực hành 2 phút:** Nhìn lại cú sốc gần nhất và đánh giá: bạn mất tiền, hay mất luôn hệ thống?`,
  },
  {
    slug: 'khong-co-cai-tien-thuc-neu-khong-co-post-mortem',
    title: 'Bài 130. Không có cải tiến thực nếu không có post-mortem',
    nameVi: 'Không có cải tiến thực nếu không có post-mortem',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 5,
    lessonNumber: 130,
    excerpt: 'Sau mỗi giai đoạn xấu, cần một buổi "mổ xẻ" đúng nghĩa.',
    content: `## Không có cải tiến thực nếu không có post-mortem

Sau mỗi giai đoạn xấu, cần một buổi "mổ xẻ" đúng nghĩa. Không phải than thở, mà là post-mortem: điều gì xảy ra, nguyên nhân gốc là gì, tín hiệu cảnh báo đã xuất hiện ở đâu, vì sao không chặn lại kịp. Tư duy này vay mượn từ quản trị vận hành, nhưng cực kỳ hiệu quả cho trader đang muốn nâng cấp sang cấp chuyên nghiệp.

**Thực hành 5 phút:** Viết post-mortem ngắn cho chuỗi thua gần nhất theo 4 mục: sự kiện, nguyên nhân, cảnh báo, hành động sửa.`,
  },
  {
    slug: 'tai-khoan-phuc-hoi-nhung-he-thong-chua-chac-da-khoe',
    title: 'Bài 131. Tài khoản phục hồi nhưng hệ thống chưa chắc đã khỏe',
    nameVi: 'Tài khoản phục hồi nhưng hệ thống chưa chắc đã khỏe',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 131,
    excerpt: 'Có khi bạn hồi được vốn nhờ một vài lệnh thuận lợi, nhưng nền vận hành vẫn chưa ổn.',
    content: `## Tài khoản phục hồi nhưng hệ thống chưa chắc đã khỏe

Có khi bạn hồi được vốn nhờ một vài lệnh thuận lợi, nhưng nền vận hành vẫn chưa ổn. Đây là bẫy lớn. Trader dễ tưởng mình đã "ổn định lại", rồi tăng quy mô hoặc nới kỷ luật. Hồi vốn không đồng nghĩa hồi quy trình. Cần tách hai tầng đánh giá đó ra nếu không muốn tái phát nhanh.

**Thực hành 3 phút:** Tự hỏi: nếu bỏ kết quả tiền đi, quy trình tuần này có thật sự tốt không?`,
  },
  {
    slug: 'moi-he-thong-deu-can-bao-cao-suc-khoe',
    title: 'Bài 132. Mọi hệ thống đều cần báo cáo sức khỏe',
    nameVi: 'Mọi hệ thống đều cần báo cáo sức khỏe',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 5,
    lessonNumber: 132,
    excerpt: 'Doanh nghiệp có dashboard vận hành. Trader cũng nên có.',
    content: `## Mọi hệ thống đều cần báo cáo sức khỏe

Doanh nghiệp có dashboard vận hành. Trader cũng nên có. Một dashboard sức khỏe hệ thống giúp bạn nhìn nhanh: tỷ lệ tuân thủ, số lệnh ngoài plan, risk trung bình, drawdown hiện tại, số ngày sạch, số lỗi lặp lại. Khi thông tin tập trung, bạn ít phải ra quyết định trong mù mờ. Quản trị tốt bắt đầu bằng việc nhìn rõ.

**Thực hành 5 phút:** Tạo một bảng theo dõi tuần với ít nhất 5 chỉ số sức khỏe hệ thống.`,
  },
  {
    slug: 'rui-ro-lon-nhat-khong-phai-market-ma-la-hanh-vi-khong-duoc-giam-sat',
    title: 'Bài 133. Rủi ro lớn nhất không phải market, mà là hành vi không được giám sát',
    nameVi: 'Rủi ro lớn nhất không phải market, mà là hành vi không được giám sát',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 4,
    lessonNumber: 133,
    excerpt: 'Thị trường luôn có rủi ro. Nhưng thứ phá tài khoản nhanh nhất thường là hành vi sai không bị phát hiện sớm.',
    content: `## Rủi ro lớn nhất không phải market, mà là hành vi không được giám sát

Thị trường luôn có rủi ro. Nhưng thứ phá tài khoản nhanh nhất thường là hành vi sai không bị phát hiện sớm. Ví dụ: tăng lot ngầm, vào thêm lệnh ngoài plan, nới SL từng chút, giảm kỷ luật review. Vì những lỗi này không nổ lớn ngay, trader dễ bỏ qua. Cần có cơ chế giám sát hành vi, không chỉ giám sát PnL.

**Thực hành 4 phút:** Chọn một lỗi "âm thầm" của bạn và đặt cách phát hiện nó sớm hơn.`,
  },
  {
    slug: 'giai-doan-truong-thanh-bat-dau-khi-ban-khong-con-can-cam-giac-manh',
    title: 'Bài 134. Giai đoạn trưởng thành bắt đầu khi bạn không còn cần cảm giác mạnh',
    nameVi: 'Giai đoạn trưởng thành bắt đầu khi bạn không còn cần cảm giác mạnh',
    category: 'Psychology',
    difficulty: 'Advanced',
    readingTime: 2,
    lessonNumber: 134,
    excerpt: 'Nếu trading còn là nơi bạn tìm adrenaline, rất khó để xây hệ thống bền.',
    content: `## Giai đoạn trưởng thành bắt đầu khi bạn không còn cần cảm giác mạnh

Nếu trading còn là nơi bạn tìm adrenaline, rất khó để xây hệ thống bền. Ở cấp cao, bạn bắt đầu thích sự yên tĩnh: setup rõ, risk rõ, quy trình rõ, kết quả đều. Điều này nghe kém hấp dẫn, nhưng lại là dấu hiệu tốt. Hưng phấn giảm dần, tính chuyên nghiệp tăng dần. Đó là bước chuyển của một nghề thực thụ.

**Thực hành 2 phút:** Tự kiểm tra: bạn đang tìm lợi nhuận, hay đang tìm cảm giác?`,
  },
  {
    slug: 'don-bay-nghe-nghiep-den-tu-quy-trinh-khong-tu-vai-cu-but-toc',
    title: 'Bài 135. Đòn bẩy nghề nghiệp đến từ quy trình, không từ vài cú bứt tốc',
    nameVi: 'Đòn bẩy nghề nghiệp đến từ quy trình, không từ vài cú bứt tốc',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 135,
    excerpt: 'Người mới hay bị cuốn vào ý tưởng "một pha ăn lớn sẽ đổi đời".',
    content: `## Đòn bẩy nghề nghiệp đến từ quy trình, không từ vài cú bứt tốc

Người mới hay bị cuốn vào ý tưởng "một pha ăn lớn sẽ đổi đời". Nhưng đòn bẩy dài hạn của trader đến từ quy trình có thể lặp lại, có thể audit và có thể mở rộng. Quy trình mới là tài sản. Vài cú bứt tốc chỉ là biến động kết quả. Nếu muốn bước sang cấp độ business hoặc đào tạo, bạn càng cần tư duy này.

**Thực hành 3 phút:** Viết ra một điều trong quy trình của bạn có thể nhân bản cho 100 lệnh tiếp theo.`,
  },
  {
    slug: 'trader-cap-cao-phai-biet-khi-nao-khong-mo-rong',
    title: 'Bài 136. Trader cấp cao phải biết khi nào không mở rộng',
    nameVi: 'Trader cấp cao phải biết khi nào không mở rộng',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 4,
    lessonNumber: 136,
    excerpt: 'Không phải giai đoạn nào cũng مناسب để tăng vốn, mở đội nhóm, làm nội dung, hoặc triển khai IB.',
    content: `## Trader cấp cao phải biết khi nào không mở rộng

Không phải giai đoạn nào cũng phù hợp để tăng vốn, mở đội nhóm, làm nội dung, hoặc triển khai IB. Mở rộng đúng thời điểm mới là đòn bẩy; mở rộng sai thời điểm là phân tán. Nếu nền trading cá nhân chưa sạch, mọi lớp mở rộng bên trên đều dễ bị méo. Năng lực từ chối mở rộng là dấu hiệu của tư duy chiến lược trưởng thành.

**Thực hành 4 phút:** Kiểm tra xem hiện tại bạn nên củng cố lõi hay mở thêm nhánh.`,
  },
  {
    slug: 'he-thong-nen-duoc-xay-de-ton-tai-qua-nhieu-trang-thai-thi-truong',
    title: 'Bài 137. Hệ thống nên được xây để tồn tại qua nhiều trạng thái thị trường',
    nameVi: 'Hệ thống nên được xây để tồn tại qua nhiều trạng thái thị trường',
    category: 'Structure',
    difficulty: 'Advanced',
    readingTime: 5,
    lessonNumber: 137,
    excerpt: 'Một chiến lược chỉ sống tốt trong một loại điều kiện thị trường có thể vẫn hữu ích, nhưng bạn phải biết rất rõ biên hoạt động của nó.',
    content: `## Hệ thống nên được xây để tồn tại qua nhiều trạng thái thị trường

Một chiến lược chỉ sống tốt trong một loại điều kiện thị trường có thể vẫn hữu ích, nhưng bạn phải biết rất rõ biên hoạt động của nó. Trader advanced không ảo tưởng rằng hệ thống của mình hợp với mọi giai đoạn. Họ định nghĩa phạm vi rõ ràng: khi nào vào sân, khi nào đứng ngoài. Chính sự khiêm tốn này giúp hệ thống bền hơn.

**Thực hành 5 phút:** Ghi rõ market condition tốt nhất và tệ nhất cho setup chủ lực của bạn.`,
  },
  {
    slug: 'tu-duy-portfolio-nen-xuat-hien-truoc-khi-ban-that-lon',
    title: 'Bài 138. Tư duy portfolio nên xuất hiện trước khi bạn thật lớn',
    nameVi: 'Tư duy portfolio nên xuất hiện trước khi bạn thật lớn',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 4,
    lessonNumber: 138,
    excerpt: 'Ngay cả khi bạn chưa giao dịch nhiều tài sản, tư duy portfolio vẫn có ích.',
    content: `## Tư duy portfolio nên xuất hiện trước khi bạn thật lớn

Ngay cả khi bạn chưa giao dịch nhiều tài sản, tư duy portfolio vẫn có ích: phân bổ rủi ro, tránh tương quan quá cao, không dồn mọi kỳ vọng vào một ý tưởng duy nhất. Cách nghĩ này làm bạn bớt cực đoan và điều tiết vốn tốt hơn. Ở tầng cao hơn, trader không chỉ nghĩ từng lệnh; họ nghĩ toàn bộ danh mục rủi ro.

**Thực hành 4 phút:** Xem lại các lệnh đang mở hoặc định mở có đang cùng một hướng rủi ro hay không.`,
  },
  {
    slug: 'muon-day-nguoi-khac-truoc-het-phai-mo-hinh-hoa-duoc-chinh-minh',
    title: 'Bài 139. Muốn dạy người khác, trước hết phải mô hình hóa được chính mình',
    nameVi: 'Muốn dạy người khác, trước hết phải mô hình hóa được chính mình',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 5,
    lessonNumber: 139,
    excerpt: 'Khi bước sang hướng mentoring hay đào tạo, điều kiện tiên quyết không phải là nói hay.',
    content: `## Muốn dạy người khác, trước hết phải mô hình hóa được chính mình

Khi bước sang hướng mentoring hay đào tạo, điều kiện tiên quyết không phải là nói hay. Đó là khả năng mô hình hóa: vì sao bạn vào lệnh, bạn loại cơ hội nào, bạn phản ứng ra sao khi sai, bạn review bằng chỉ số gì. Cái không mô hình hóa được rất khó truyền đạt. Và thứ truyền không rõ sẽ không tạo được kết quả bền cho người học.

**Thực hành 5 phút:** Giải thích quy trình vào một lệnh gần đây như thể đang viết SOP cho người khác.`,
  },
  {
    slug: 'ib-chuyen-nghiep-phai-co-bo-loc-khach-hang',
    title: 'Bài 140. IB chuyên nghiệp phải có bộ lọc khách hàng',
    nameVi: 'IB chuyên nghiệp phải có bộ lọc khách hàng',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 4,
    lessonNumber: 140,
    excerpt: 'Không phải lead nào cũng là khách hàng phù hợp.',
    content: `## IB chuyên nghiệp phải có bộ lọc khách hàng

Không phải lead nào cũng là khách hàng phù hợp. Nếu bạn kéo mọi đối tượng vào cùng một thông điệp, tỷ lệ rời bỏ sẽ cao và chất lượng tệp thấp. IB bền vững cần bộ lọc: ai phù hợp với sản phẩm, ai cần được giáo dục thêm, ai chưa nên bắt đầu, ai có rủi ro tài chính không phù hợp. Lọc kỹ từ đầu giúp cả hệ thống khỏe hơn.

**Thực hành 4 phút:** Viết 3 tiêu chí xác định khách hàng phù hợp và 3 dấu hiệu nên từ chối.`,
  },
  {
    slug: 'he-sinh-thai-tot-phai-giam-nhieu-khong-tang-nhieu',
    title: 'Bài 141. Hệ sinh thái tốt phải giảm nhiễu, không tăng nhiễu',
    nameVi: 'Hệ sinh thái tốt phải giảm nhiễu, không tăng nhiễu',
    category: 'Psychology',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 141,
    excerpt: 'Rất nhiều cộng đồng trader chết vì quá nhiều tiếng ồn: khoe lệnh, khoe PnL, tin nóng, cảm xúc đám đông.',
    content: `## Hệ sinh thái tốt phải giảm nhiễu, không tăng nhiễu

Rất nhiều cộng đồng trader chết vì quá nhiều tiếng ồn: khoe lệnh, khoe PnL, tin nóng, cảm xúc đám đông, tín hiệu chồng chéo. Nếu bạn xây hệ sinh thái, nhiệm vụ không chỉ là thêm giá trị, mà còn là cắt bớt nhiễu. Người điều hành giỏi tạo ra môi trường giúp thành viên ra quyết định tốt hơn, không bị kích thích giao dịch nhiều hơn.

**Thực hành 3 phút:** Xem lại nội dung bạn đang chia sẻ: nó giúp người ta rõ hơn hay chỉ kích thích hơn?`,
  },
  {
    slug: 'team-trading-can-ngon-ngu-chung',
    title: 'Bài 142. Team trading cần ngôn ngữ chung',
    nameVi: 'Team trading cần ngôn ngữ chung',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 5,
    lessonNumber: 142,
    excerpt: 'Khi làm việc theo nhóm, rất nhiều xung đột đến từ việc cùng một khái niệm nhưng mỗi người hiểu một kiểu.',
    content: `## Team trading cần ngôn ngữ chung

Khi làm việc theo nhóm, rất nhiều xung đột đến từ việc cùng một khái niệm nhưng mỗi người hiểu một kiểu. "Setup đẹp", "vùng mạnh", "trend rõ", "risk cao" — nếu không định nghĩa, đội nhóm sẽ khó phối hợp. Ngôn ngữ chung là nền móng của quy trình chung. Đây là nguyên tắc rất cổ điển nhưng luôn đúng trong mọi tổ chức.

**Thực hành 5 phút:** Chọn 10 thuật ngữ team hay dùng và thống nhất định nghĩa bằng văn bản.`,
  },
  {
    slug: 'he-thong-manh-can-co-tai-lieu-hoa',
    title: 'Bài 143. Hệ thống mạnh cần có tài liệu hóa',
    nameVi: 'Hệ thống mạnh cần có tài liệu hóa',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 4,
    lessonNumber: 143,
    excerpt: 'Dù bạn làm một mình hay có team, tài liệu hóa luôn tăng chất lượng vận hành.',
    content: `## Hệ thống mạnh cần có tài liệu hóa

Dù bạn làm một mình hay có team, tài liệu hóa luôn tăng chất lượng vận hành. Nó biến kiến thức ngầm thành tài sản hữu hình: checklist, playbook, post-mortem, quy tắc risk, quy trình review, quy chuẩn nội dung. Khi mọi thứ được ghi rõ, việc đào tạo, audit và cải tiến trở nên nhẹ hơn rất nhiều.

**Thực hành 4 phút:** Chọn một phần đang nằm trong đầu bạn và biến nó thành tài liệu trong hôm nay.`,
  },
  {
    slug: 'tu-duy-phan-bien-giup-tranh-sung-bai-he-thong',
    title: 'Bài 144. Tư duy phản biện giúp tránh sùng bái hệ thống',
    nameVi: 'Tư duy phản biện giúp tránh sùng bái hệ thống',
    category: 'Psychology',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 144,
    excerpt: 'Khi một chiến lược chạy tốt, trader rất dễ bắt đầu tin rằng nó "đúng" trong hầu hết hoàn cảnh.',
    content: `## Tư duy phản biện giúp tránh sùng bái hệ thống

Khi một chiến lược chạy tốt, trader rất dễ bắt đầu tin rằng nó "đúng" trong hầu hết hoàn cảnh. Đây là lúc phản biện nội bộ trở nên quan trọng. Bạn cần liên tục hỏi: giả định nào đang đứng sau edge này, điều kiện nào có thể làm edge suy yếu, dấu hiệu hỏng đầu tiên là gì. Yêu hệ thống của mình quá mức sẽ làm bạn mù.

**Thực hành 3 phút:** Ghi ra 3 lý do khiến setup chủ lực của bạn có thể thất bại.`,
  },
  {
    slug: 'khong-phai-insight-nao-cung-can-bien-thanh-hanh-dong',
    title: 'Bài 145. Không phải insight nào cũng cần biến thành hành động',
    nameVi: 'Không phải insight nào cũng cần biến thành hành động',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 4,
    lessonNumber: 145,
    excerpt: 'Trader ở cấp cao thường có nhiều quan sát tốt hơn. Nhưng không phải insight mới nào cũng nên được đưa ngay vào hệ thống.',
    content: `## Không phải insight nào cũng cần biến thành hành động

Trader ở cấp cao thường có nhiều quan sát tốt hơn. Nhưng không phải insight mới nào cũng nên được đưa ngay vào hệ thống. Mỗi thay đổi đều có chi phí vận hành. Tư duy tốt là lọc: cái gì đủ lặp lại, đủ đo được, đủ quan trọng thì mới đưa vào rule. Phần còn lại nên giữ ở dạng ghi chú quan sát.

**Thực hành 4 phút:** Phân tách rõ "ý tưởng đáng test" và "rule chính thức" trong ghi chú của bạn.`,
  },
  {
    slug: 'nguoi-dieu-hanh-tot-biet-xay-nhip-khong-chi-xay-muc-tieu',
    title: 'Bài 146. Người điều hành tốt biết xây nhịp, không chỉ xây mục tiêu',
    nameVi: 'Người điều hành tốt biết xây nhịp, không chỉ xây mục tiêu',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 5,
    lessonNumber: 146,
    excerpt: 'Mục tiêu rất quan trọng, nhưng nhịp vận hành mới tạo kết quả dài hạn.',
    content: `## Người điều hành tốt biết xây nhịp, không chỉ xây mục tiêu

Mục tiêu rất quan trọng, nhưng nhịp vận hành mới tạo kết quả dài hạn. Nhịp ở đây gồm lịch review, lịch backtest, lịch cập nhật dashboard, lịch họp team, lịch chăm khách, lịch nghỉ. Không có nhịp, mọi thứ phụ thuộc vào cảm hứng. Mà cảm hứng thì không thể là nền vận hành chuyên nghiệp.

**Thực hành 5 phút:** Thiết kế một nhịp tuần cố định cho trading và review của bạn.`,
  },
  {
    slug: 'muon-scale-truoc-het-phai-lam-cho-viec-nho-tro-nen-on-dinh',
    title: 'Bài 147. Muốn scale, trước hết phải làm cho việc nhỏ trở nên ổn định',
    nameVi: 'Muốn scale, trước hết phải làm cho việc nhỏ trở nên ổn định',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 147,
    excerpt: 'Nhiều người muốn mở rộng rất nhanh nhưng việc cơ bản còn chưa đều: journal lúc có lúc không, risk thay đổi thất thường, review theo hứng.',
    content: `## Muốn scale, trước hết phải làm cho việc nhỏ trở nên ổn định

Nhiều người muốn mở rộng rất nhanh nhưng việc cơ bản còn chưa đều: journal lúc có lúc không, risk thay đổi thất thường, review theo hứng. Không có chuyện scale bền từ nền vận hành rời rạc. Quy luật cũ vẫn đúng: làm nhỏ cho chuẩn rồi mới làm lớn. Đây là điểm tách biệt rõ giữa tăng trưởng nóng và tăng trưởng có nền.

**Thực hành 3 phút:** Chọn một việc nhỏ nhưng quan trọng và cam kết làm đều 10 phiên liên tiếp.`,
  },
  {
    slug: 'he-thong-ca-nhan-phai-di-truoc-hinh-anh-ca-nhan',
    title: 'Bài 148. Hệ thống cá nhân phải đi trước hình ảnh cá nhân',
    nameVi: 'Hệ thống cá nhân phải đi trước hình ảnh cá nhân',
    category: 'Psychology',
    difficulty: 'Advanced',
    readingTime: 2,
    lessonNumber: 148,
    excerpt: 'Xây hình ảnh trader trước khi xây hệ thống thường tạo ra một áp lực ngược.',
    content: `## Hệ thống cá nhân phải đi trước hình ảnh cá nhân

Xây hình ảnh trader trước khi xây hệ thống thường tạo ra một áp lực ngược. Bạn sẽ bắt đầu ra quyết định để bảo vệ hình ảnh, thay vì bảo vệ quy trình. Điều đó rất nguy hiểm. Trình tự là: có hệ thống, có dữ liệu, có kỷ luật, rồi mới nói đến thương hiệu. Làm đúng thứ tự giúp uy tín có gốc.

**Thực hành 2 phút:** Tự hỏi: hình ảnh hiện tại của tôi có đang gây áp lực sai lên quyết định trading không?`,
  },
  {
    slug: 'do-truong-thanh-the-hien-o-kha-nang-quay-ve-chuan',
    title: 'Bài 149. Độ trưởng thành thể hiện ở khả năng quay về chuẩn',
    nameVi: 'Độ trưởng thành thể hiện ở khả năng quay về chuẩn',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 149,
    excerpt: 'Không ai giao dịch hoàn hảo mãi. Sẽ có giai đoạn lệch chuẩn.',
    content: `## Độ trưởng thành thể hiện ở khả năng quay về chuẩn

Không ai giao dịch hoàn hảo mãi. Sẽ có giai đoạn lệch chuẩn. Điều làm nên trader mạnh không phải là không bao giờ lệch, mà là phát hiện nhanh và quay lại chuẩn nhanh. Khả năng hồi chuẩn là năng lực vận hành rất cao. Nó cho thấy bạn có hệ thống, có cơ chế cảnh báo và có đủ trung thực để chặn mình đúng lúc.

**Thực hành 3 phút:** Xác định "dấu hiệu đầu tiên" báo rằng bạn đang lệch hệ thống.`,
  },
  {
    slug: 'thanh-cong-dai-han-la-su-lap-lai-co-kiem-soat',
    title: 'Bài 150. Thành công dài hạn là sự lặp lại có kiểm soát',
    nameVi: 'Thành công dài hạn là sự lặp lại có kiểm soát',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 150,
    excerpt: 'Đến cuối cùng, trading bền vững không phải là chuỗi cảm hứng, mà là chuỗi lặp lại có kiểm soát.',
    content: `## Thành công dài hạn là sự lặp lại có kiểm soát

Đến cuối cùng, trading bền vững không phải là chuỗi cảm hứng, mà là chuỗi lặp lại có kiểm soát: setup rõ, risk rõ, hành vi được giám sát, lỗi được sửa, dữ liệu được lưu, và quy trình được nâng cấp đúng nhịp. Đây là tư duy vận hành cứng, không hào nhoáng, nhưng chính nó mới tạo nền cho nghề trader, cho IB, cho team và cho bất kỳ hệ sinh thái nào bạn muốn xây sau này.

**Thực hành 3 phút:** Hoàn thành câu này: "Điều tôi cần lặp lại tốt hơn mỗi tuần là…"`,
  },
  // === INTERMEDIATE (Bài 151–175) - Price action & market structure ===
  {
    slug: 'nen-chi-co-y-nghia-khi-dat-vao-boi-canh',
    title: 'Bài 151. Nến chỉ có ý nghĩa khi đặt vào bối cảnh',
    nameVi: 'Nến chỉ có ý nghĩa khi đặt vào bối cảnh',
    category: 'Charts',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 151,
    excerpt: 'Một cây nến đẹp tự nó không tạo ra lợi thế. Pin bar, engulfing hay breakout candle chỉ thực sự có giá trị khi nó xuất hiện tại một vùng quan trọng.',
    content: `## Nến chỉ có ý nghĩa khi đặt vào bối cảnh

Một cây nến đẹp tự nó không tạo ra lợi thế. Pin bar, engulfing hay breakout candle chỉ thực sự có giá trị khi nó xuất hiện tại một vùng quan trọng, trong một bối cảnh rõ ràng, và đi cùng câu chuyện thị trường hợp lý. Sai lầm phổ biến là thấy mẫu nến quen mắt rồi vào lệnh ngay. Trader tốt luôn đọc theo thứ tự: bối cảnh trước, cấu trúc sau, tín hiệu cuối cùng. Khi đổi đúng thứ tự này, bạn sẽ giảm đáng kể số lệnh cảm tính và tăng chất lượng quyết định.

**Thực hành 3 phút:** Mở một chart và chỉ đánh dấu các tín hiệu nến có cấu trúc ủng hộ phía sau.`,
  },
  {
    slug: 'trend-khong-chi-la-duong-doc-len-hoac-xuong',
    title: 'Bài 152. Trend không chỉ là đường dốc lên hoặc xuống',
    nameVi: 'Trend không chỉ là đường dốc lên hoặc xuống',
    category: 'Charts',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 152,
    excerpt: 'Nhiều người định nghĩa xu hướng quá đơn giản: giá tăng là uptrend, giá giảm là downtrend.',
    content: `## Trend không chỉ là đường dốc lên hoặc xuống

Nhiều người định nghĩa xu hướng quá đơn giản: giá tăng là uptrend, giá giảm là downtrend. Cách hiểu đó thiếu chiều sâu. Xu hướng thực chiến cần được nhìn qua cấu trúc: các đỉnh đáy có đang mở rộng đúng hướng không, nhịp hồi có khỏe không, lực phá có rõ không. Khi cấu trúc bắt đầu yếu đi, xu hướng dù còn "đang chạy" cũng có thể đã bước vào giai đoạn dễ đảo chiều hoặc chuyển sang sideway. Đọc trend đúng là đọc chất lượng chuyển động, không chỉ nhìn màu nến.

**Thực hành 4 phút:** Xác định trend hiện tại không chỉ bằng hướng giá, mà còn bằng cấu trúc đỉnh đáy.`,
  },
  {
    slug: 'nhip-hoi-noi-rat-nhieu-ve-suc-khoe-xu-huong',
    title: 'Bài 153. Nhịp hồi nói rất nhiều về sức khỏe xu hướng',
    nameVi: 'Nhịp hồi nói rất nhiều về sức khỏe xu hướng',
    category: 'Charts',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 153,
    excerpt: 'Trong một xu hướng tốt, nhịp hồi thường có trật tự: không quá sâu, không quá hỗn loạn, và khi chạm vùng hợp lý thì giá có phản ứng rõ.',
    content: `## Nhịp hồi nói rất nhiều về sức khỏe xu hướng

Trong một xu hướng tốt, nhịp hồi thường có trật tự: không quá sâu, không quá hỗn loạn, và khi chạm vùng hợp lý thì giá có phản ứng rõ. Nếu nhịp hồi ngày càng sâu, kéo dài, và liên tục phá các đáy hoặc đỉnh gần nhất, đó là tín hiệu cảnh báo rằng bên đang kiểm soát đã yếu đi. Trader mới chỉ chăm nhìn nhịp chạy. Trader khá hơn biết quan sát cả nhịp hồi, vì nhịp hồi thường tiết lộ ai đang thực sự nắm quyền.

**Thực hành 3 phút:** Đánh giá nhịp hồi gần nhất: độ sâu, thời gian, và phản ứng tại vùng quan trọng.`,
  },
  {
    slug: 'ho-tro-va-khang-cu-la-vung-phan-ung-khong-phai-vach-ke-tuyet-doi',
    title: 'Bài 154. Hỗ trợ và kháng cự là vùng phản ứng, không phải vạch kẻ tuyệt đối',
    nameVi: 'Hỗ trợ và kháng cự là vùng phản ứng, không phải vạch kẻ tuyệt đối',
    category: 'Structure',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 154,
    excerpt: 'Một trong những sai số cơ bản nhất là vẽ support/resistance như thể giá phải đảo chiều chính xác tại một mức duy nhất.',
    content: `## Hỗ trợ và kháng cự là vùng phản ứng, không phải vạch kẻ tuyệt đối

Một trong những sai số cơ bản nhất là vẽ support/resistance như thể giá phải đảo chiều chính xác tại một mức duy nhất. Trên thực tế, nhiều tài liệu giáo dục giao dịch đều coi đây là **zone** hơn là một đường mảnh, vì thị trường hiếm khi phản ứng "đúng từng pip". Khi hiểu như vùng phản ứng, bạn sẽ bớt bị ám ảnh bởi vài cú xuyên nhẹ và tránh được các lệnh vào quá sớm chỉ vì giá vừa chạm một đường kẻ.

**Thực hành 2 phút:** Vẽ lại các vùng hỗ trợ/kháng cự dưới dạng zone có độ rộng, không phải đường mảnh.`,
  },
  {
    slug: 'gia-thuong-phan-ung-manh-tai-noi-nhieu-nguoi-cung-nhin',
    title: 'Bài 155. Giá thường phản ứng mạnh tại nơi nhiều người cùng nhìn',
    nameVi: 'Giá thường phản ứng mạnh tại nơi nhiều người cùng nhìn',
    category: 'Psychology',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 155,
    excerpt: 'Các mức giá tròn, đỉnh đáy cũ, vùng bị test nhiều lần hoặc đường xu hướng rõ ràng thường thu hút sự chú ý của đám đông.',
    content: `## Giá thường phản ứng mạnh tại nơi nhiều người cùng nhìn

Các mức giá tròn, đỉnh đáy cũ, vùng bị test nhiều lần hoặc đường xu hướng rõ ràng thường thu hút sự chú ý của đám đông. Khi nhiều người cùng đặt lệnh, dời stop hoặc chờ xác nhận tại đó, khu vực này dễ trở thành điểm xoay của giá. Điều này không có nghĩa cứ chạm vùng là sẽ đảo chiều, nhưng nó cho bạn biết nơi nào đáng theo dõi kỹ hơn. Trong trading, nơi đám đông tập trung sự chú ý thường cũng là nơi biến động tăng lên.

**Thực hành 2 phút:** Đánh dấu 3 vùng trên chart mà nhiều trader có thể cùng nhìn.`,
  },
  {
    slug: 'breakout-tot-can-co-su-tiep-dien-khong-chi-cu-pha-ban-dau',
    title: 'Bài 156. Breakout tốt cần có sự tiếp diễn, không chỉ cú phá ban đầu',
    nameVi: 'Breakout tốt cần có sự tiếp diễn, không chỉ cú phá ban đầu',
    category: 'Charts',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 156,
    excerpt: 'Một breakout đáng tin không chỉ là cây nến vượt vùng. Điều đáng quan tâm là sau cú phá, giá có giữ được vùng đã vượt qua hay không.',
    content: `## Breakout tốt cần có sự tiếp diễn, không chỉ cú phá ban đầu

Một breakout đáng tin không chỉ là cây nến vượt vùng. Điều đáng quan tâm là sau cú phá, giá có giữ được vùng đã vượt qua hay không, có tiếp tục được hỗ trợ bởi động lượng hay không, và có bị kéo ngược mạnh trở lại không. Nhiều cú phá nhìn rất mạnh trong vài phút đầu nhưng nhanh chóng biến thành false break. Nếu bạn chỉ nhìn cú xuyên đầu tiên mà không nhìn phần tiếp diễn, bạn đang mua cảm xúc chứ không mua xác nhận.

**Thực hành 3 phút:** Xem lại 3 breakout gần nhất: cái nào giữ được vùng, cái nào bị reclaim?`,
  },
  {
    slug: 'false-breakout-khong-phai-tai-nan-ma-la-hanh-vi-rat-thuong-thay',
    title: 'Bài 157. False breakout không phải tai nạn, mà là hành vi rất thường thấy',
    nameVi: 'False breakout không phải tai nạn, mà là hành vi rất thường thấy',
    category: 'Charts',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 157,
    excerpt: 'Thị trường nhiều lần vượt một vùng rõ ràng rồi quay đầu ngay.',
    content: `## False breakout không phải tai nạn, mà là hành vi rất thường thấy

Thị trường nhiều lần vượt một vùng rõ ràng rồi quay đầu ngay. Với trader thiếu chuẩn bị, đây là "bị quét stop". Với trader hiểu cơ chế, đó là dấu hiệu cho thấy cú phá chưa được chấp nhận hoặc đang có lực đối ứng mạnh. Bạn không cần thần bí hóa hiện tượng này. Chỉ cần nhớ rằng vùng càng rõ, càng nhiều người chờ breakout, thì khả năng xuất hiện phá giả càng đáng lưu ý. Điều này buộc bạn phải tôn trọng xác nhận và quản trị vị thế kỹ hơn.

**Thực hành 2 phút:** Tìm một false breakout gần nhất và ghi lại dấu hiệu cảnh báo trước đó.`,
  },
  {
    slug: 'volume-khong-cho-ban-dap-an-nhung-cho-ban-manh-moi',
    title: 'Bài 158. Volume không cho bạn đáp án, nhưng cho bạn manh mối',
    nameVi: 'Volume không cho bạn đáp án, nhưng cho bạn manh mối',
    category: 'Charts',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 158,
    excerpt: 'Volume không phải "chiếc chìa khóa vạn năng", nhưng nó là lớp thông tin hữu ích khi đọc price action.',
    content: `## Volume không cho bạn đáp án, nhưng cho bạn manh mối

Volume không phải "chiếc chìa khóa vạn năng", nhưng nó là lớp thông tin hữu ích khi đọc price action. Một cú phá vùng đi kèm sự tham gia lớn thường đáng chú ý hơn một cú phá mỏng và thiếu theo sau. Tương tự, một đợt tăng giá mà khối lượng suy yếu dần có thể cho thấy động lượng không còn khỏe như vẻ bề ngoài. Dùng volume đúng cách nghĩa là coi nó như yếu tố xác nhận, không phải yếu tố ra quyết định độc lập.

**Thực hành 3 phút:** So sánh volume của 3 cú phá gần nhất và đánh giá độ tin cậy.`,
  },
  {
    slug: 'timeframe-cao-giup-ban-bot-bi-nhieu',
    title: 'Bài 159. Timeframe cao giúp bạn bớt bị nhiễu',
    nameVi: 'Timeframe cao giúp bạn bớt bị nhiễu',
    category: 'Charts',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 159,
    excerpt: 'Khi nhìn quá sát, bạn sẽ thấy rất nhiều chuyển động nhỏ và dễ tưởng mình có vô số cơ hội.',
    content: `## Timeframe cao giúp bạn bớt bị nhiễu

Khi nhìn quá sát, bạn sẽ thấy rất nhiều chuyển động nhỏ và dễ tưởng mình có vô số cơ hội. Nhưng nhiễu ở timeframe thấp rất lớn. Khung thời gian cao hơn giúp bạn nhìn ra bối cảnh, mức giá quan trọng và hướng chính dễ hơn. Điều đó không có nghĩa lúc nào cũng phải giao dịch khung cao; nó có nghĩa là mọi quyết định ở khung nhỏ nên được đặt dưới sự dẫn dắt của khung lớn. Bối cảnh tốt sẽ làm entry ở khung thấp bớt ngẫu nhiên hơn.

**Thực hành 2 phút:** Xác định bối cảnh chính từ khung cao hơn trước khi phân tích khung nhỏ.`,
  },
  {
    slug: 'timeframe-thap-dung-de-thuc-thi-khong-dung-de-suy-doan',
    title: 'Bài 160. Timeframe thấp dùng để thực thi, không dùng để suy đoán cả bức tranh',
    nameVi: 'Timeframe thấp dùng để thực thi, không dùng để suy đoán cả bức tranh',
    category: 'Charts',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 160,
    excerpt: 'Khung thấp rất mạnh ở chỗ cho bạn điểm vào, stop loss và quản trị lệnh tốt hơn.',
    content: `## Timeframe thấp dùng để thực thi, không dùng để suy đoán cả bức tranh

Khung thấp rất mạnh ở chỗ cho bạn điểm vào, stop loss và quản trị lệnh tốt hơn. Nhưng nếu dùng nó để tự kể toàn bộ câu chuyện thị trường, bạn sẽ bị cuốn vào nhiễu. Trader mới thường đưa ra kết luận lớn từ vài cây nến nhỏ. Trader có hệ thống dùng khung thấp đúng vai: tối ưu thực thi sau khi bối cảnh đã được xác định ở khung lớn hơn. Sự phân vai này làm tư duy phân tích sắc hơn rất nhiều.

**Thực hành 3 phút:** Phân biệt rõ: bối cảnh từ H4/D1, entry từ M15/M30.`,
  },
  {
    slug: 'cau-truc-manh-thuong-the-hien-qua-kha-nang-giu-vung',
    title: 'Bài 161. Cấu trúc mạnh thường thể hiện qua khả năng giữ vùng',
    nameVi: 'Cấu trúc mạnh thường thể hiện qua khả năng giữ vùng',
    category: 'Structure',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 161,
    excerpt: 'Không phải cú tăng mạnh nào cũng là cấu trúc khỏe.',
    content: `## Cấu trúc mạnh thường thể hiện qua khả năng giữ vùng

Không phải cú tăng mạnh nào cũng là cấu trúc khỏe. Một cấu trúc khỏe thường cho thấy giá có thể rời vùng nhanh, nhưng quan trọng hơn là khi quay lại, nó giữ được vùng quan trọng và phản ứng đúng hướng. Đây là lý do tại sao retest thường đáng quan sát: nó cho bạn thấy liệu cú phá trước đó có thực sự được thị trường chấp nhận hay chỉ là bùng nổ ngắn hạn. Khả năng giữ vùng quan trọng là bài test chất lượng rất thực tế.

**Thực hành 2 phút:** Quan sát một retest gần nhất: giá có giữ được vùng đã phá hay không?`,
  },
  {
    slug: 'mot-vung-bi-test-nhieu-lan-thuong-yeu-dan',
    title: 'Bài 162. Một vùng bị test nhiều lần thường yếu dần',
    nameVi: 'Một vùng bị test nhiều lần thường yếu dần',
    category: 'Structure',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 162,
    excerpt: 'Mỗi lần giá quay lại một vùng hỗ trợ hay kháng cự, một phần lực cung hoặc cầu tại đó có thể đã được hấp thụ.',
    content: `## Một vùng bị test nhiều lần thường yếu dần

Mỗi lần giá quay lại một vùng hỗ trợ hay kháng cự, một phần lực cung hoặc cầu tại đó có thể đã được hấp thụ. Vì vậy, vùng càng bị chạm nhiều lần trong thời gian ngắn, xác suất giữ vững mãi thường không cao như lần đầu. Điều này không phải quy luật tuyệt đối, nhưng là nguyên tắc thực chiến hữu ích. Nhiều trader mua lần chạm thứ tư với sự tự tin như lần đầu, trong khi bản chất bối cảnh đã khác.

**Thực hành 3 phút:** Đếm số lần test các vùng quan trọng trên chart của bạn.`,
  },
  {
    slug: 'khoang-cach-den-vung-can-tiep-theo-quyet-dinh-chat-luong-setup',
    title: 'Bài 163. Khoảng cách đến vùng cản tiếp theo quyết định chất lượng setup',
    nameVi: 'Khoảng cách đến vùng cản tiếp theo quyết định chất lượng setup',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 163,
    excerpt: 'Một lệnh vào tốt không chỉ là "đúng hướng". Bạn còn phải nhìn xem phía trước còn bao nhiêu không gian để giá di chuyển.',
    content: `## Khoảng cách đến vùng cản tiếp theo quyết định chất lượng setup

Một lệnh vào tốt không chỉ là "đúng hướng". Bạn còn phải nhìn xem phía trước còn bao nhiêu không gian để giá di chuyển. Nếu vừa vào lệnh xong đã gặp ngay một vùng kháng cự hoặc hỗ trợ mạnh, lợi thế risk/reward thường kém. Trader yếu hay chỉ nhìn điểm vào. Trader khá hơn nhìn cả quãng đường còn lại. Không gian di chuyển là một phần của setup, không phải chi tiết phụ.

**Thực hành 3 phút:** Đo khoảng cách từ entry đến vùng cản tiếp theo trước khi vào lệnh.`,
  },
  {
    slug: 'momentum-la-thu-can-duoc-doc-bang-hanh-vi-khong-phai-cam-giac',
    title: 'Bài 164. Momentum là thứ cần được đọc bằng hành vi, không phải cảm giác',
    nameVi: 'Momentum là thứ cần được đọc bằng hành vi, không phải cảm giác',
    category: 'Charts',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 164,
    excerpt: 'Momentum không chỉ là "giá chạy nhanh". Nó còn thể hiện qua việc giá phá vùng dễ hay khó, nhịp hồi nông hay sâu.',
    content: `## Momentum là thứ cần được đọc bằng hành vi, không phải cảm giác

Momentum không chỉ là "giá chạy nhanh". Nó còn thể hiện qua việc giá phá vùng dễ hay khó, nhịp hồi nông hay sâu, phản ứng tại vùng mạnh hay yếu. Nếu giá tăng nhưng mỗi nhịp tiến lên đều khó khăn và liên tục bị đạp mạnh trở lại, bạn cần cẩn trọng với việc gán cho nó nhãn "động lượng mạnh". Momentum thật thường để lại dấu vết khá rõ trên cấu trúc.

**Thực hành 3 phút:** Mô tả momentum hiện tại bằng 3 dấu hiệu hành vi cụ thể.`,
  },
  {
    slug: 'gia-di-nhanh-thuong-de-lai-khoang-trong-thong-tin',
    title: 'Bài 165. Giá đi nhanh thường để lại khoảng trống thông tin',
    nameVi: 'Giá đi nhanh thường để lại khoảng trống thông tin',
    category: 'Charts',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 165,
    excerpt: 'Khi thị trường rời một vùng quá nhanh, khu vực đó thường chưa được kiểm định kỹ.',
    content: `## Giá đi nhanh thường để lại khoảng trống thông tin

Khi thị trường rời một vùng quá nhanh, khu vực đó thường chưa được kiểm định kỹ. Về sau, giá có thể quay lại vùng đó để "kiểm tra" xem liệu cung cầu cũ còn phản ứng không. Bạn không cần biến khái niệm này thành công thức cứng, nhưng nên hiểu rằng những vùng giá bị bỏ lại quá nhanh thường đáng chú ý trong các lần quay lại sau. Nhiều setup tốt hình thành chính từ quá trình kiểm định này.

**Thực hành 3 phút:** Tìm vùng giá đã bị bỏ qua nhanh và đánh dấu để theo dõi.`,
  },
  {
    slug: 'cho-xac-nhan-khong-lam-ban-yeu-di',
    title: 'Bài 166. Chờ xác nhận không làm bạn yếu đi',
    nameVi: 'Chờ xác nhận không làm bạn yếu đi',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 166,
    excerpt: 'Một số trader sợ rằng chờ xác nhận sẽ làm "mất điểm đẹp".',
    content: `## Chờ xác nhận không làm bạn yếu đi

Một số trader sợ rằng chờ xác nhận sẽ làm "mất điểm đẹp". Đúng, có lúc bạn sẽ vào trễ hơn. Nhưng đổi lại, bạn loại bớt được nhiều cú phá giả và nhiều vùng phản ứng không thành công. Trading không phải cuộc thi vào sớm nhất. Nó là cuộc chơi của xác suất và quản trị rủi ro. Bỏ một phần lợi nhuận tiềm năng để tăng chất lượng quyết định thường là giao dịch rất đáng giá.

**Thực hành 2 phút:** Viết quy tắc xác nhận cụ thể cho setup của bạn.`,
  },
  {
    slug: 'entry-dep-nhung-vo-hieu-hoa-mo-ho-la-entry-kem',
    title: 'Bài 167. Entry đẹp nhưng vô hiệu hóa mơ hồ là entry kém',
    nameVi: 'Entry đẹp nhưng vô hiệu hóa mơ hồ là entry kém',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 167,
    excerpt: 'Rất nhiều lệnh trông khá đẹp ở thời điểm vào, nhưng khi hỏi "sai thì thoát ở đâu?" thì trader lại không trả lời rõ.',
    content: `## Entry đẹp nhưng vô hiệu hóa mơ hồ là entry kém

Rất nhiều lệnh trông khá đẹp ở thời điểm vào, nhưng khi hỏi "sai thì thoát ở đâu?" thì trader lại không trả lời rõ. Đó là dấu hiệu của một setup chưa chín. Một điểm vào tốt phải đi cùng điểm vô hiệu hóa rõ ràng. Nếu không biết lúc nào mình sai, bạn sẽ rơi vào trạng thái vừa sợ vừa hy vọng, và hành vi quản trị lệnh sẽ rất cảm tính. Entry và invalidation phải là một cặp.

**Thực hành 2 phút:** Xác định invalidation rõ ràng trước khi vào mỗi lệnh.`,
  },
  {
    slug: 'thi-truong-sideway-doi-hoi-tu-duy-hai-dau-bien',
    title: 'Bài 168. Thị trường sideway đòi hỏi tư duy hai đầu biên',
    nameVi: 'Thị trường sideway đòi hỏi tư duy hai đầu biên',
    category: 'Structure',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 168,
    excerpt: 'Trong range, phần giữa thường là nơi chất lượng tín hiệu kém nhất.',
    content: `## Thị trường sideway đòi hỏi tư duy hai đầu biên

Trong range, phần giữa thường là nơi chất lượng tín hiệu kém nhất. Vùng đáng theo dõi hơn nằm ở hai đầu biên, nơi phản ứng cung cầu rõ hơn và risk thường dễ kiểm soát hơn. Sai lầm điển hình là giao dịch ở giữa range vì thấy giá "có vẻ đang chạy". Thực ra đó thường là vùng nhiễu nhất. Muốn sống được với thị trường sideway, bạn phải tôn trọng cấu trúc của nó, không được mang logic trend áp vào.

**Thực hành 3 phút:** Xác định hai đầu biên của range hiện tại và tránh giao dịch giữa.`,
  },
  {
    slug: 'trendline-huu-ich-nhung-khong-nen-duoc-than-thanh-hoa',
    title: 'Bài 169. Trendline hữu ích, nhưng không nên được thần thánh hóa',
    nameVi: 'Trendline hữu ích, nhưng không nên được thần thánh hóa',
    category: 'Charts',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 169,
    excerpt: 'Đường xu hướng có thể giúp bạn nhìn rõ hướng đi và vùng phản ứng tiềm năng, nhưng nó không phải luật vật lý.',
    content: `## Trendline hữu ích, nhưng không nên được thần thánh hóa

Đường xu hướng có thể giúp bạn nhìn rõ hướng đi và vùng phản ứng tiềm năng, nhưng nó không phải luật vật lý. Có lúc giá chạm trendline rồi bật mạnh; có lúc xuyên qua nhẹ rồi mới đi đúng hướng; cũng có lúc phá hẳn và đổi trạng thái. Cách dùng đúng là xem trendline như một lớp thông tin hỗ trợ, không phải chân lý tuyệt đối. Nếu một lệnh chỉ dựa vào một đường kẻ, nền tảng đó thường quá mỏng.

**Thực hành 2 phút:** Đánh giá các trendline trên chart: cái nào đang hỗ trợ, cái nào đã bị phá?`,
  },
  {
    slug: 'round-numbers-co-suc-hut-vi-tam-ly-dam-dong',
    title: 'Bài 170. Round numbers có sức hút vì tâm lý đám đông',
    nameVi: 'Round numbers có sức hút vì tâm lý đám đông',
    category: 'Psychology',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 170,
    excerpt: 'Các mức giá tròn thường thu hút sự chú ý vì con người có xu hướng neo kỳ vọng vào những con số dễ nhớ.',
    content: `## Round numbers có sức hút vì tâm lý đám đông

Các mức giá tròn thường thu hút sự chú ý vì con người có xu hướng neo kỳ vọng vào những con số dễ nhớ. Khi nhiều người cùng đặt lệnh hoặc theo dõi các mốc này, chúng có thể trở thành vùng phản ứng đáng kể. Không phải mức tròn nào cũng mạnh, nhưng bỏ qua yếu tố tâm lý số đông tại các mốc này là một thiếu sót. Trong trading, điều nhiều người cùng tin có thể tự tạo ra ảnh hưởng ngắn hạn lên giá.

**Thực hành 2 phút:** Đánh dấu các mức giá tròn quan trọng trên chart hiện tại.`,
  },
  {
    slug: 'gia-manh-that-su-thuong-khong-cho-nhieu-co-hoi-sua-sai',
    title: 'Bài 171. Giá mạnh thật sự thường không cho nhiều cơ hội sửa sai',
    nameVi: 'Giá mạnh thật sự thường không cho nhiều cơ hội sửa sai',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 171,
    excerpt: 'Một xu hướng khỏe thường di chuyển quyết liệt, hồi nông và nhanh chóng tiếp diễn.',
    content: `## Giá mạnh thật sự thường không cho nhiều cơ hội sửa sai

Một xu hướng khỏe thường di chuyển quyết liệt, hồi nông và nhanh chóng tiếp diễn. Điều này tạo áp lực tâm lý cho trader: hoặc vào đúng lúc, hoặc bị bỏ lại. Nhiều người vì khó chịu với cảm giác bỏ lỡ nên lao vào ở vị trí xấu. Bài học ở đây không phải là đuổi theo, mà là chấp nhận rằng có những chuyển động không dành cho mình. Kỷ luật đứng ngoài đôi khi chính là giữ chất lượng hệ thống.

**Thực hành 2 phút:** Tự nhắc: "Không phải mọi chuyển động đều dành cho tôi."`,
  },
  {
    slug: 'rejection-chi-manh-khi-di-kem-vung-dang-tin',
    title: 'Bài 172. Rejection chỉ mạnh khi đi kèm vùng đáng tin',
    nameVi: 'Rejection chỉ mạnh khi đi kèm vùng đáng tin',
    category: 'Charts',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 172,
    excerpt: 'Một cú từ chối giá có thể rất đẹp, nhưng nếu nó xảy ra ở nơi không có ý nghĩa cấu trúc thì giá trị của tín hiệu bị giảm mạnh.',
    content: `## Rejection chỉ mạnh khi đi kèm vùng đáng tin

Một cú từ chối giá có thể rất đẹp, nhưng nếu nó xảy ra ở nơi không có ý nghĩa cấu trúc thì giá trị của tín hiệu bị giảm mạnh. Trader mới thường bị hấp dẫn bởi wick dài hoặc nến phản ứng mạnh. Nhưng điều làm tín hiệu đáng tin không chỉ là hình dáng, mà là vị trí của nó. Trong kỹ thuật giao dịch, địa điểm thường quan trọng hơn hình thức.

**Thực hành 3 phút:** Đánh giá các rejection gần nhất: chúng ở vùng có ý nghĩa không?`,
  },
  {
    slug: 'mot-lenh-tot-luon-co-cau-chuyen-ngan-gon',
    title: 'Bài 173. Một lệnh tốt luôn có câu chuyện ngắn gọn',
    nameVi: 'Một lệnh tốt luôn có câu chuyện ngắn gọn',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 173,
    excerpt: 'Nếu bạn phải giải thích quá dài để biện minh cho một lệnh, rất có thể cơ hội đó không đủ rõ.',
    content: `## Một lệnh tốt luôn có câu chuyện ngắn gọn

Nếu bạn phải giải thích quá dài để biện minh cho một lệnh, rất có thể cơ hội đó không đủ rõ. Những setup chất lượng thường có logic đơn giản: thị trường đang ở đâu, vùng nào quan trọng, tín hiệu nào xác nhận, sai ở đâu thì thoát. Sự rõ ràng là dấu hiệu của lợi thế. Khi câu chuyện quá rối, hành vi thực thi cũng thường rối theo.

**Thực hành 2 phút:** Diễn đạt setup gần nhất trong 2 câu ngắn gọn.`,
  },
  {
    slug: 'khong-gian-trong-la-ban-cua-trader',
    title: 'Bài 174. Không gian trống là bạn của trader',
    nameVi: 'Không gian trống là bạn của trader',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 174,
    excerpt: 'Một setup đẹp nhưng phía trước dày đặc vùng cản thường khó tạo kết quả tốt.',
    content: `## Không gian trống là bạn của trader

Một setup đẹp nhưng phía trước dày đặc vùng cản thường khó tạo kết quả tốt. Ngược lại, khi phía trước có "khoảng trống" đủ rộng, giá có cơ hội đi thuận lợi hơn và lệnh dễ đạt R:R tốt hơn. Đây là lý do trader có kinh nghiệm luôn nhìn phía trước chứ không chỉ nhìn điểm vào. Không gian trống không bảo đảm thắng, nhưng nó cải thiện điều kiện của cuộc chơi.

**Thực hành 2 phút:** Kiểm tra không gian trống phía trước trước khi đánh giá setup.`,
  },
  {
    slug: 'price-action-tot-la-thu-ban-co-the-mo-ta-ro',
    title: 'Bài 175. Price action tốt là thứ bạn có thể mô tả rõ, không phải cảm thấy mơ hồ',
    nameVi: 'Price action tốt là thứ bạn có thể mô tả rõ, không phải cảm thấy mơ hồ',
    category: 'Charts',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 175,
    excerpt: 'Khi bạn thật sự hiểu price action, bạn có thể nói ra bằng lời: vùng nào đang được bảo vệ, bên nào đang mất lực.',
    content: `## Price action tốt là thứ bạn có thể mô tả rõ, không phải cảm thấy mơ hồ

Khi bạn thật sự hiểu price action, bạn có thể nói ra bằng lời: vùng nào đang được bảo vệ, bên nào đang mất lực, cú phá nào đáng tin, cú hồi nào yếu. Nếu tất cả vẫn chỉ là "tôi thấy có vẻ đẹp", thì kiến thức chưa được hệ thống hóa. Giao dịch bền vững đòi hỏi khả năng biến quan sát thành ngôn ngữ rõ ràng. Cái gì nói rõ được thì mới review và cải tiến được.

**Thực hành 5 phút:** Viết mô tả bằng lời cho tình huống giá hiện tại.`,
  },
  // === ADVANCED (Bài 176–200) - Liquidity, timing, entry/exit refinement ===
  {
    slug: 'liquidity-la-khai-niem-thuc-dung-khong-phai-than-bi',
    title: 'Bài 176. Liquidity là khái niệm thực dụng, không phải thần bí',
    nameVi: 'Liquidity là khái niệm thực dụng, không phải thần bí',
    category: 'Structure',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 176,
    excerpt: 'Nói đơn giản, liquidity thường tập trung ở nơi nhiều lệnh dừng lỗ, lệnh chờ và sự chú ý của đám đông cùng hội tụ.',
    content: `## Liquidity là khái niệm thực dụng, không phải thần bí

Nói đơn giản, liquidity thường tập trung ở nơi nhiều lệnh dừng lỗ, lệnh chờ và sự chú ý của đám đông cùng hội tụ. Giá thường bị hút về những khu vực như vậy vì đó là nơi có thể khớp được nhiều giao dịch hơn. Bạn không cần biến liquidity thành lý thuyết quá nặng. Chỉ cần hiểu rằng những điểm "quá rõ ràng" với số đông thường đáng được quan sát kỹ hơn, cả ở phía breakout lẫn đảo chiều.

**Thực hành 3 phút:** Đánh dấu các vùng có thể tập trung liquidity trên chart hiện tại.`,
  },
  {
    slug: 'dinh-day-cu-thuong-la-noi-chua-ky-vong-lan-stop-loss',
    title: 'Bài 177. Đỉnh đáy cũ thường là nơi chứa kỳ vọng lẫn stop loss',
    nameVi: 'Đỉnh đáy cũ thường là nơi chứa kỳ vọng lẫn stop loss',
    category: 'Structure',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 177,
    excerpt: 'Những swing high và swing low nổi bật không chỉ là dấu mốc cấu trúc. Chúng còn là nơi nhiều trader neo kỳ vọng, đặt lệnh breakout hoặc giấu stop loss.',
    content: `## Đỉnh đáy cũ thường là nơi chứa kỳ vọng lẫn stop loss

Những swing high và swing low nổi bật không chỉ là dấu mốc cấu trúc. Chúng còn là nơi nhiều trader neo kỳ vọng, đặt lệnh breakout hoặc giấu stop loss. Vì vậy, khi giá tiến gần các điểm này, biến động thường nhạy hơn và xác suất xuất hiện những cú quét cũng tăng lên. Đọc swing point như kho chứa hành vi của đám đông sẽ giúp bạn nhìn thị trường thực dụng hơn.

**Thực hành 3 phút:** Xác định các swing points quan trọng và dự đoán phản ứng khi giá gần đó.`,
  },
  {
    slug: 'cu-quet-thanh-khoan-khong-tu-dong-la-tin-hieu-dao-chieu',
    title: 'Bài 178. Cú quét thanh khoản không tự động là tín hiệu đảo chiều',
    nameVi: 'Cú quét thanh khoản không tự động là tín hiệu đảo chiều',
    category: 'Structure',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 178,
    excerpt: 'Rất nhiều trader thấy giá quét đỉnh hoặc đáy là lập tức giao dịch ngược lại. Đây là cách dùng liquidity quá máy móc.',
    content: `## Cú quét thanh khoản không tự động là tín hiệu đảo chiều

Rất nhiều trader thấy giá quét đỉnh hoặc đáy là lập tức giao dịch ngược lại. Đây là cách dùng liquidity quá máy móc. Một cú quét có thể là bẫy, nhưng cũng có thể chỉ là bước đệm trước khi tiếp diễn. Điều làm nên giá trị không phải hành động quét một mình, mà là phản ứng sau đó: giá có bị từ chối mạnh, có reclaim vùng quan trọng, có đổi cấu trúc ngắn hạn hay không.

**Thực hành 4 phút:** Xem lại các cú quét gần nhất: cái nào dẫn đến đảo chiều, cái nào là bước đệm?`,
  },
  {
    slug: 'timing-tot-giup-cung-mot-y-tuong-tro-nen-khac-han',
    title: 'Bài 179. Timing tốt giúp cùng một ý tưởng trở nên khác hẳn',
    nameVi: 'Timing tốt giúp cùng một ý tưởng trở nên khác hẳn',
    category: 'Structure',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 179,
    excerpt: 'Cùng một setup, nhưng vào ở thời điểm phiên sôi động sẽ khác rất nhiều so với lúc thị trường lặng hoặc gần tin lớn.',
    content: `## Timing tốt giúp cùng một ý tưởng trở nên khác hẳn

Cùng một setup, nhưng vào ở thời điểm phiên sôi động sẽ khác rất nhiều so với lúc thị trường lặng hoặc gần tin lớn. Timing không biến lệnh xấu thành lệnh tốt, nhưng nó có thể làm lệnh tốt trở nên dễ chạy hơn, ít bị nhiễu hơn và ít tốn thời gian chờ hơn. Đây là lớp tối ưu hóa mà trader advanced nên chú ý. Không chỉ trade đúng thứ, mà còn trade đúng lúc.

**Thực hành 3 phút:** Đánh giá timing của các lệnh gần nhất: đúng giờ vàng hay đúng giờ xấu?`,
  },
  {
    slug: 'phien-giao-dich-la-mot-phan-cua-boi-canh',
    title: 'Bài 180. Phiên giao dịch là một phần của bối cảnh',
    nameVi: 'Phiên giao dịch là một phần của bối cảnh',
    category: 'Structure',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 180,
    excerpt: 'Giá thường không hành xử giống nhau ở mọi thời điểm trong ngày.',
    content: `## Phiên giao dịch là một phần của bối cảnh

Giá thường không hành xử giống nhau ở mọi thời điểm trong ngày. Có lúc thanh khoản cao, có lúc co hẹp, có lúc dễ bùng nổ, có lúc dễ quét rồi đứng im. Vì thế, nếu bỏ qua session, bạn đang thiếu một lớp bối cảnh quan trọng. Trader có hệ thống tốt thường biết mình phù hợp với thời điểm nào và tránh thời điểm nào. Điều này giảm rất nhiều lệnh chất lượng thấp.

**Thực hành 3 phút:** Xác định session nào bạn trade tốt nhất và session nào nên tránh.`,
  },
  {
    slug: 'entry-cang-muon-quan-tri-cang-kho',
    title: 'Bài 181. Entry càng muộn, quản trị càng khó',
    nameVi: 'Entry càng muộn, quản trị càng khó',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 2,
    lessonNumber: 181,
    excerpt: 'Khi vào lệnh sau khi giá đã chạy quá nhiều, bạn thường phải đặt stop loss khó hơn, R:R xấu hơn và tâm lý dễ dao động hơn.',
    content: `## Entry càng muộn, quản trị càng khó

Khi vào lệnh sau khi giá đã chạy quá nhiều, bạn thường phải đặt stop loss khó hơn, R:R xấu hơn và tâm lý dễ dao động hơn. Đây là lý do FOMO không chỉ nguy hiểm về mặt cảm xúc mà còn làm méo toàn bộ cấu trúc lệnh. Một ý tưởng có thể đúng, nhưng nếu vị trí quá muộn thì lợi thế giảm rõ. Trong vận hành thực chiến, vị trí vào là yếu tố sống còn của quản trị rủi ro.

**Thực hành 2 phút:** Tự nhắc: "Nếu đã muộn, tôi sẽ đứng ngoài chờ cơ hội khác."`,
  },
  {
    slug: 'scale-in-chi-hop-ly-khi-he-thong-cho-phep',
    title: 'Bài 182. Scale in chỉ hợp lý khi hệ thống cho phép',
    nameVi: 'Scale in chỉ hợp lý khi hệ thống cho phép',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 182,
    excerpt: 'Thêm vị thế khi lệnh đang đi đúng hướng có thể là kỹ thuật hữu ích, nhưng chỉ khi nó nằm trong kế hoạch rõ ràng.',
    content: `## Scale in chỉ hợp lý khi hệ thống cho phép

Thêm vị thế khi lệnh đang đi đúng hướng có thể là kỹ thuật hữu ích, nhưng chỉ khi nó nằm trong kế hoạch rõ ràng. Nếu scale in chỉ vì hưng phấn hoặc vì thấy "giá đang chạy đẹp", bạn đang biến quản trị thành cảm xúc. Mỗi lần thêm vị thế đều làm thay đổi rủi ro toàn lệnh. Trader advanced chỉ dùng scale in khi biết chính xác điều kiện nào cho phép và tổng risk sẽ được giữ ra sao.

**Thực hành 3 phút:** Viết quy tắc scale in cụ thể: khi nào được thêm, thêm bao nhiêu.`,
  },
  {
    slug: 'scale-out-giup-khoa-ket-qua-nhung-khong-nen-lam-vo-nguyen-tac',
    title: 'Bài 183. Scale out giúp khóa kết quả, nhưng không nên làm vô nguyên tắc',
    nameVi: 'Scale out giúp khóa kết quả, nhưng không nên làm vô nguyên tắc',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 183,
    excerpt: 'Chốt từng phần có thể giúp ổn định tâm lý và bảo vệ thành quả.',
    content: `## Scale out giúp khóa kết quả, nhưng không nên làm vô nguyên tắc

Chốt từng phần có thể giúp ổn định tâm lý và bảo vệ thành quả. Tuy nhiên, nếu cứ thấy lời là cắt bớt vì sợ mất, bạn sẽ làm giảm payoff của hệ thống. Scale out nên là công cụ được thiết kế trước: cắt ở vùng nào, theo R nào, hay sau tín hiệu nào. Khi được dùng có cấu trúc, nó giúp cân bằng giữa bảo vệ lợi nhuận và giữ cơ hội cho phần còn lại của vị thế.

**Thực hành 3 phút:** Thiết kế quy tắc scale out: chốt bao nhiêu % ở mốc nào.`,
  },
  {
    slug: 'trailing-stop-chi-tot-khi-phu-hop-voi-loai-thi-truong',
    title: 'Bài 184. Trailing stop chỉ tốt khi phù hợp với loại thị trường',
    nameVi: 'Trailing stop chỉ tốt khi phù hợp với loại thị trường',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 184,
    excerpt: 'Trailing stop hoạt động khá tốt trong những pha xu hướng sạch và có động lượng.',
    content: `## Trailing stop chỉ tốt khi phù hợp với loại thị trường

Trailing stop hoạt động khá tốt trong những pha xu hướng sạch và có động lượng. Nhưng trong môi trường giật mạnh, hồi sâu, hoặc nhiều nhiễu, trailing quá sát sẽ làm bạn bị đá khỏi lệnh liên tục. Không có công cụ quản trị nào tốt trong mọi điều kiện. Bài toán đúng là ghép công cụ phù hợp với kiểu vận động của market, thay vì áp một mẫu quản trị cho mọi hoàn cảnh.

**Thực hành 3 phút:** Xác định kiểu thị trường nào phù hợp với trailing stop của bạn.`,
  },
  {
    slug: 'retest-dep-khong-phai-luc-nao-cung-xuat-hien',
    title: 'Bài 185. Retest đẹp không phải lúc nào cũng xuất hiện',
    nameVi: 'Retest đẹp không phải lúc nào cũng xuất hiện',
    category: 'Structure',
    difficulty: 'Advanced',
    readingTime: 2,
    lessonNumber: 185,
    excerpt: 'Nhiều trader nghiện retest và bỏ lỡ rất nhiều cơ hội vì thị trường đơn giản là không quay lại vùng lý tưởng.',
    content: `## Retest đẹp không phải lúc nào cũng xuất hiện

Nhiều trader nghiện retest và bỏ lỡ rất nhiều cơ hội vì thị trường đơn giản là không quay lại vùng lý tưởng. Retest là kịch bản tốt để giảm rủi ro, nhưng nó không phải nghĩa vụ của thị trường. Bài học ở đây là phải biết phân biệt giữa "điều kiện bắt buộc của hệ thống" và "kỳ vọng cá nhân về cái đẹp". Thị trường không nợ bạn một entry hoàn hảo.

**Thực hành 2 phút:** Đặt câu hỏi: tôi có đang từ chối lệnh tốt vì chờ retest không?`,
  },
  {
    slug: 'mot-vung-cang-ro-voi-so-dong-phan-ung-quanh-vung-do-cang-dang-ngo',
    title: 'Bài 186. Một vùng càng rõ với số đông, phản ứng quanh vùng đó càng đáng ngờ',
    nameVi: 'Một vùng càng rõ với số đông, phản ứng quanh vùng đó càng đáng ngờ',
    category: 'Psychology',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 186,
    excerpt: 'Khi ai cũng nhìn cùng một mức, các chiến lược quanh mức đó cũng trở nên đông đúc hơn.',
    content: `## Một vùng càng rõ với số đông, phản ứng quanh vùng đó càng đáng ngờ

Khi ai cũng nhìn cùng một mức, các chiến lược quanh mức đó cũng trở nên đông đúc hơn: breakout trader chờ vượt, mean reversion trader chờ đảo, stop loss nằm dày ngay phía sau. Điều này làm khu vực đó dễ xuất hiện những chuyển động nhiễu trước khi thị trường quyết định hướng rõ hơn. Trader advanced không chỉ nhìn vùng; họ còn nhìn số lượng hành vi đối nghịch đang hội tụ quanh vùng đó.

**Thực hành 3 phút:** Đánh giá: vùng nào đang quá rõ và có thể gây nhiễu?`,
  },
  {
    slug: 'news-co-the-lam-sai-timing-cua-mot-setup-dung',
    title: 'Bài 187. News có thể làm sai timing của một setup đúng',
    nameVi: 'News có thể làm sai timing của một setup đúng',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 187,
    excerpt: 'Một ý tưởng kỹ thuật có thể hợp lý, nhưng nếu nằm ngay trước hoặc trong lúc tin lớn, chất lượng thực thi thường giảm mạnh.',
    content: `## News có thể làm sai timing của một setup đúng

Một ý tưởng kỹ thuật có thể hợp lý, nhưng nếu nằm ngay trước hoặc trong lúc tin lớn, chất lượng thực thi thường giảm mạnh. Spread, slippage và biến động bất thường có thể làm thay đổi hoàn toàn cấu trúc risk/reward ban đầu. Đây là lý do trader chuyên nghiệp thường có quy tắc rất rõ với thời điểm công bố tin. Không phải tránh tin vì sợ hãi, mà tránh vì bảo vệ tính toàn vẹn của quy trình.

**Thực hành 3 phút:** Kiểm tra lịch tin sắp tới trước khi vào lệnh.`,
  },
  {
    slug: 'leverage-lam-sai-lam-ky-thuat-tro-nen-dat-hon-nhieu',
    title: 'Bài 188. Leverage làm sai lầm kỹ thuật trở nên đắt hơn nhiều',
    nameVi: 'Leverage làm sai lầm kỹ thuật trở nên đắt hơn nhiều',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 188,
    excerpt: 'Một điểm vào hơi xấu, một stop loss hơi rộng, hay một lần dời lệnh sai có thể vẫn còn cứu được ở quy mô nhỏ.',
    content: `## Leverage làm sai lầm kỹ thuật trở nên đắt hơn nhiều

Một điểm vào hơi xấu, một stop loss hơi rộng, hay một lần dời lệnh sai có thể vẫn còn cứu được ở quy mô nhỏ. Nhưng với leverage cao, những sai số đó lập tức trở nên nghiêm trọng. CFTC cảnh báo rằng giao dịch forex OTC dùng margin có thể khuếch đại cả lời lẫn lỗ, và khách hàng có thể mất toàn bộ margin hoặc hơn thế. Vì vậy, kỹ thuật giao dịch và quản trị đòn bẩy không thể tách rời nhau.

**Thực hành 2 phút:** Tính lại position size với leverage hiện tại: có an toàn không?`,
  },
  {
    slug: 'setup-dep-nhung-risk-lon-van-la-setup-te',
    title: 'Bài 189. Setup đẹp nhưng risk lớn vẫn là setup tệ',
    nameVi: 'Setup đẹp nhưng risk lớn vẫn là setup tệ',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 2,
    lessonNumber: 189,
    excerpt: 'Một trong những biểu hiện của tư duy chưa trưởng thành là quá say mê câu chuyện thị trường mà quên bài toán risk.',
    content: `## Setup đẹp nhưng risk lớn vẫn là setup tệ

Một trong những biểu hiện của tư duy chưa trưởng thành là quá say mê câu chuyện thị trường mà quên bài toán risk. Có những ý tưởng phân tích rất hay, nhưng stop loss quá rộng hoặc kích thước vị thế không tối ưu khiến giao dịch đó kém hấp dẫn về mặt vận hành. Trader advanced luôn để risk đi trước quan điểm. Ý tưởng đúng mà quản trị sai vẫn có thể phá tài khoản.

**Thực hành 2 phút:** Đánh giá lại setup gần nhất: đẹp về phân tích nhưng có tốt về risk không?`,
  },
  {
    slug: 'khong-phai-moi-vung-liquidity-deu-dang-giao-dich',
    title: 'Bài 190. Không phải mọi vùng liquidity đều đáng giao dịch',
    nameVi: 'Không phải mọi vùng liquidity đều đáng giao dịch',
    category: 'Structure',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 190,
    excerpt: 'Biết nơi thị trường có thể hướng tới là một chuyện. Biến điều đó thành giao dịch chất lượng là chuyện khác.',
    content: `## Không phải mọi vùng liquidity đều đáng giao dịch

Biết nơi thị trường có thể hướng tới là một chuyện. Biến điều đó thành giao dịch chất lượng là chuyện khác. Nếu vùng thanh khoản ở quá xa, nằm giữa môi trường tin tức xấu, hoặc đòi hỏi bạn phải đoán nhiều hơn xác nhận, tốt hơn nên bỏ qua. Trading nâng cao không phải là cố khai thác mọi ý tưởng hay ho, mà là chọn những ý tưởng đủ sạch để thực thi.

**Thực hành 3 phút:** Lọc các vùng liquidity: cái nào đáng trade, cái nào nên bỏ qua?`,
  },
  {
    slug: 'entry-quality-anh-huong-truc-tiep-toi-exit-quality',
    title: 'Bài 191. Entry quality ảnh hưởng trực tiếp tới exit quality',
    nameVi: 'Entry quality ảnh hưởng trực tiếp tới exit quality',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 191,
    excerpt: 'Điểm vào tốt giúp exit trở nên đơn giản hơn.',
    content: `## Entry quality ảnh hưởng trực tiếp tới exit quality

Điểm vào tốt giúp exit trở nên đơn giản hơn. Khi bạn vào đúng vị trí, gần invalidation và trong bối cảnh rõ, bạn sẽ ít bị lay động hơn khi giá rung lắc. Ngược lại, vào lệnh ở vị trí xấu khiến mọi quyết định sau đó đều nặng cảm xúc: cắt non, giữ quá lâu, dời stop, chốt lời sớm. Entry không chỉ quyết định risk ban đầu; nó quyết định cả chất lượng quản trị phần sau của lệnh.

**Thực hành 3 phút:** Đánh giá: entry gần nhất có làm exit dễ dàng hay khó khăn hơn?`,
  },
  {
    slug: 'phan-ung-dau-tien-sau-khi-cham-vung-rat-dang-quan-sat',
    title: 'Bài 192. Phản ứng đầu tiên sau khi chạm vùng rất đáng quan sát',
    nameVi: 'Phản ứng đầu tiên sau khi chạm vùng rất đáng quan sát',
    category: 'Charts',
    difficulty: 'Advanced',
    readingTime: 2,
    lessonNumber: 192,
    excerpt: 'Khi giá chạm một vùng quan trọng, phản ứng đầu tiên cho bạn nhiều thông tin: bật lên dứt khoát, xuyên nhẹ rồi reclaim, hay xuyên mạnh không do dự.',
    content: `## Phản ứng đầu tiên sau khi chạm vùng rất đáng quan sát

Khi giá chạm một vùng quan trọng, phản ứng đầu tiên cho bạn nhiều thông tin: bật lên dứt khoát, xuyên nhẹ rồi reclaim, hay xuyên mạnh không do dự. Những hành vi này giúp bạn đọc xem vùng đang được bảo vệ tốt hay đã yếu đi. Thay vì mặc định vùng sẽ giữ hoặc sẽ phá, hãy nhìn cách giá cư xử ngay khi chạm vùng. Price action thường nói trước khi kết quả hiện ra.

**Thực hành 3 phút:** Quan sát và ghi lại phản ứng đầu tiên khi giá chạm vùng quan trọng.`,
  },
  {
    slug: 'cang-nhieu-bien-so-cang-kho-thuc-thi-nhanh',
    title: 'Bài 193. Càng nhiều biến số, càng khó thực thi nhanh',
    nameVi: 'Càng nhiều biến số, càng khó thực thi nhanh',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 193,
    excerpt: 'Ở cấp độ advanced, mục tiêu không phải là biết nhiều thứ hơn để làm chart phức tạp hơn.',
    content: `## Càng nhiều biến số, càng khó thực thi nhanh

Ở cấp độ advanced, mục tiêu không phải là biết nhiều thứ hơn để làm chart phức tạp hơn. Mục tiêu là xây bộ lọc đủ tinh nhưng vẫn dễ thực thi. Nếu một lệnh cần 12 điều kiện nhỏ mới dám vào, bạn sẽ rất khó nhất quán trong môi trường thời gian thực. Hệ thống tốt là hệ thống có đủ lớp xác nhận, nhưng không quá rối đến mức người vận hành tự làm mình tê liệt.

**Thực hành 4 phút:** Đếm số điều kiện trong setup của bạn: có quá nhiều không?`,
  },
  {
    slug: 'he-thong-entry-phai-phu-hop-voi-ca-tinh-nguoi-trade',
    title: 'Bài 194. Hệ thống entry phải phù hợp với cá tính người trade',
    nameVi: 'Hệ thống entry phải phù hợp với cá tính người trade',
    category: 'Psychology',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 194,
    excerpt: 'Có người hợp chờ xác nhận kỹ rồi vào, dù trễ hơn. Có người phù hợp với entry sớm hơn nhưng đổi lại chấp nhận tỷ lệ sai cao hơn.',
    content: `## Hệ thống entry phải phù hợp với cá tính người trade

Có người hợp chờ xác nhận kỹ rồi vào, dù trễ hơn. Có người phù hợp với entry sớm hơn nhưng đổi lại chấp nhận tỷ lệ sai cao hơn. Không có kiểu entry đúng cho tất cả mọi người. Điều quan trọng là hệ thống entry phải phù hợp với mức chịu đựng rủi ro, tốc độ ra quyết định và khả năng giữ kỷ luật của bạn. Hệ thống tốt trên giấy nhưng không hợp người vận hành thì khó bền.

**Thực hành 4 phút:** Đánh giá: hệ thống entry của tôi có thực sự hợp với tính cách không?`,
  },
  {
    slug: 'session-overlap-thuong-tao-moi-truong-tot-hon-cho-intraday',
    title: 'Bài 195. Session overlap thường tạo môi trường tốt hơn cho nhiều chiến lược intraday',
    nameVi: 'Session overlap thường tạo môi trường tốt hơn cho nhiều chiến lược intraday',
    category: 'Structure',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 195,
    excerpt: 'Những thời điểm thanh khoản chồng lấn giữa các phiên lớn thường đem lại chuyển động rõ hơn và khối lượng tham gia dày hơn.',
    content: `## Session overlap thường tạo môi trường tốt hơn cho nhiều chiến lược intraday

Những thời điểm thanh khoản chồng lấn giữa các phiên lớn thường đem lại chuyển động rõ hơn và khối lượng tham gia dày hơn. Với nhiều trader intraday, đây là lúc market "thật" hơn và ít đứng im hơn. Dĩ nhiên, không có giờ vàng áp dụng cho mọi hệ thống, nhưng việc chọn khung giờ có đặc tính phù hợp với chiến lược sẽ làm chất lượng cơ hội cải thiện đáng kể.

**Thực hành 3 phút:** Xác định các session overlap và đánh giá chất lượng setup trong những khung giờ đó.`,
  },
  {
    slug: 'giao-dich-o-giua-phien-yen-ang-thuong-doi-hoi-ky-vong-thap-hon',
    title: 'Bài 196. Giao dịch ở giữa phiên yên ắng thường đòi hỏi kỳ vọng thấp hơn',
    nameVi: 'Giao dịch ở giữa phiên yên ắng thường đòi hỏi kỳ vọng thấp hơn',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 196,
    excerpt: 'Khi thanh khoản mỏng và thị trường ít động lượng, kỳ vọng rằng giá sẽ chạy xa và mượt như lúc phiên sôi động thường là không thực tế.',
    content: `## Giao dịch ở giữa phiên yên ắng thường đòi hỏi kỳ vọng thấp hơn

Khi thanh khoản mỏng và thị trường ít động lượng, kỳ vọng rằng giá sẽ chạy xa và mượt như lúc phiên sôi động thường là không thực tế. Trong những thời điểm như vậy, setup có thể vẫn xuất hiện nhưng cần mục tiêu khiêm tốn hơn, quản trị sát hơn, hoặc đơn giản là không giao dịch. Trader trưởng thành điều chỉnh kỳ vọng theo môi trường thay vì áp một tiêu chuẩn cố định lên mọi thời điểm.

**Thực hành 3 phút:** Điều chỉnh target và stop cho phù hợp với thanh khoản hiện tại.`,
  },
  {
    slug: 'mot-chien-luoc-entry-khong-the-tach-khoi-chien-luoc-exit',
    title: 'Bài 197. Một chiến lược entry không thể tách khỏi chiến lược exit',
    nameVi: 'Một chiến lược entry không thể tách khỏi chiến lược exit',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 197,
    excerpt: 'Nhiều trader tối ưu entry rất nhiều nhưng gần như bỏ mặc exit cho cảm xúc xử lý. Đây là lỗ hổng nghiêm trọng.',
    content: `## Một chiến lược entry không thể tách khỏi chiến lược exit

Nhiều trader tối ưu entry rất nhiều nhưng gần như bỏ mặc exit cho cảm xúc xử lý. Đây là lỗ hổng nghiêm trọng. Entry và exit là hai nửa của cùng một thiết kế. Cách bạn vào lệnh phải tương thích với cách bạn thoát: theo vùng, theo cấu trúc, theo R, theo thời gian hay theo tín hiệu đổi trạng thái. Nếu hai phần này không khớp, dữ liệu kết quả sẽ luôn méo.

**Thực hành 5 phút:** Viết rõ chiến lược exit cho mỗi loại entry bạn hay dùng.`,
  },
  {
    slug: 'ky-thuat-cang-cao-ngon-ngu-cang-phai-ro',
    title: 'Bài 198. Kỹ thuật càng cao, ngôn ngữ càng phải rõ',
    nameVi: 'Kỹ thuật càng cao, ngôn ngữ càng phải rõ',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 198,
    excerpt: 'Khi bước vào liquidity, timing, entry refinement hay session logic, rất dễ rơi vào trạng thái "biết nhiều nhưng nói không rõ".',
    content: `## Kỹ thuật càng cao, ngôn ngữ càng phải rõ

Khi bước vào liquidity, timing, entry refinement hay session logic, rất dễ rơi vào trạng thái "biết nhiều nhưng nói không rõ". Đây là tín hiệu xấu. Kiến thức nâng cao chỉ thật sự có giá trị khi bạn mô tả được thành quy tắc: điều kiện nào, bỏ qua khi nào, xác nhận ra sao, vô hiệu hóa ở đâu. Hệ thống không thể phát triển nếu ngôn ngữ của nó luôn mơ hồ.

**Thực hành 4 phút:** Chuyển một khái niệm "biết trong đầu" thành quy tắc viết ra giấy.`,
  },
  {
    slug: 'loi-the-that-den-tu-su-ket-hop-khong-phai-tu-mot-tin-hieu-don-le',
    title: 'Bài 199. Lợi thế thật đến từ sự kết hợp, không phải từ một tín hiệu đơn lẻ',
    nameVi: 'Lợi thế thật đến từ sự kết hợp, không phải từ một tín hiệu đơn lẻ',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 199,
    excerpt: 'Không một yếu tố nào — support/resistance, volume, trendline, liquidity hay session — đủ để gánh cả quyết định.',
    content: `## Lợi thế thật đến từ sự kết hợp, không phải từ một tín hiệu đơn lẻ

Không một yếu tố nào — support/resistance, volume, trendline, liquidity hay session — đủ để gánh cả quyết định. Lợi thế bền thường đến từ sự hội tụ: bối cảnh đúng, vùng đúng, tín hiệu đúng, risk đúng và timing đúng. Trader mới hay đi tìm "vũ khí bí mật". Trader advanced chấp nhận rằng lợi thế thường khiêm tốn hơn, nhưng vững hơn, vì nó được xây từ nhiều lớp thông tin hỗ trợ nhau.

**Thực hành 4 phút:** Liệt kê các yếu tố đang hội tụ trong setup gần nhất của bạn.`,
  },
  {
    slug: 'dinh-cao-cua-price-action-la-bien-quan-sat-thanh-quy-trinh',
    title: 'Bài 200. Đỉnh cao của price action là biến quan sát thành quy trình',
    nameVi: 'Đỉnh cao của price action là biến quan sát thành quy trình',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 200,
    excerpt: 'Biết nhìn chart là bước đầu. Bước cao hơn là biến thứ mình thấy thành một quy trình có thể lặp lại.',
    content: `## Đỉnh cao của price action là biến quan sát thành quy trình

Biết nhìn chart là bước đầu. Bước cao hơn là biến thứ mình thấy thành một quy trình có thể lặp lại: cùng cách xác định bối cảnh, cùng cách đánh dấu vùng, cùng điều kiện xác nhận, cùng logic vào/ra, cùng ngưỡng rủi ro. Khi đó, price action không còn là nghệ thuật mơ hồ nữa; nó trở thành năng lực vận hành. Và chỉ khi trở thành năng lực vận hành, nó mới có thể được review, cải tiến và scale lên thành hệ thống.

**Thực hành 5 phút:** Viết checklist price action để áp dụng cho mọi lệnh sắp tới.`,
  },
  // === INTERMEDIATE (Bài 201–225) - Risk nâng cao, leverage, position sizing ===
  {
    slug: 'risk-of-ruin-bat-dau-tu-viec-coi-nhe-mot-lenh',
    title: 'Bài 201. Risk of ruin bắt đầu từ việc coi nhẹ một lệnh',
    nameVi: 'Risk of ruin bắt đầu từ việc coi nhẹ một lệnh',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 201,
    excerpt: 'Một tài khoản hiếm khi sụp vì một quyết định duy nhất. Nó sụp vì bạn cho phép từng lệnh vượt quá mức rủi ro hệ thống có thể chịu.',
    content: `## Risk of ruin bắt đầu từ việc coi nhẹ một lệnh

Một tài khoản hiếm khi sụp vì một quyết định duy nhất. Nó sụp vì bạn cho phép từng lệnh vượt quá mức rủi ro hệ thống có thể chịu. Khi mỗi lệnh đều "hơi quá một chút", xác suất sống sót giảm rất nhanh. Trader có nghề luôn hiểu: điều quan trọng không phải một lệnh lời lớn, mà là khả năng ở lại đủ lâu để edge phát huy. Position sizing phải được quyết định từ trước, dựa trên stop loss logic và mức thua chấp nhận được của tài khoản.

**Thực hành 3 phút:** Kiểm tra lệnh gần nhất: size có được tính từ stop trước không?`,
  },
  {
    slug: 'position-sizing-luon-di-sau-stop-loss',
    title: 'Bài 202. Position sizing luôn đi sau stop loss',
    nameVi: 'Position sizing luôn đi sau stop loss',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 202,
    excerpt: 'Sai lầm rất phổ biến là chọn lot trước, rồi mới tìm chỗ đặt stop sao cho "vừa".',
    content: `## Position sizing luôn đi sau stop loss

Sai lầm rất phổ biến là chọn lot trước, rồi mới tìm chỗ đặt stop sao cho "vừa". Cách đó đảo ngược quy trình. Logic đúng là: xác định điểm vô hiệu hóa trước, đo khoảng cách stop, rồi mới tính khối lượng phù hợp với mức rủi ro cho phép. CME nhấn mạnh rằng proper position size phụ thuộc trước hết vào stop đặt ở đâu và bạn sẵn sàng risk bao nhiêu phần trăm tài khoản cho lệnh đó.

**Thực hành 2 phút:** Viết lại quy trình: stop trước, size sau.`,
  },
  {
    slug: 'risk-co-dinh-giup-du-lieu-sach-hon',
    title: 'Bài 203. Risk cố định giúp dữ liệu sạch hơn',
    nameVi: 'Risk cố định giúp dữ liệu sạch hơn',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 203,
    excerpt: 'Nếu hôm nay bạn risk 0.5%, mai risk 2%, ngày kia risk 4%, thì kết quả không còn phản ánh chất lượng setup nữa.',
    content: `## Risk cố định giúp dữ liệu sạch hơn

Nếu hôm nay bạn risk 0.5%, mai risk 2%, ngày kia risk 4%, thì kết quả không còn phản ánh chất lượng setup nữa. Nó phản ánh sự dao động cảm xúc. Risk per trade cố định giúp bạn biết hệ thống thực sự đang làm tốt hay không. Nó cũng giảm biến động tâm lý, vì mỗi lệnh không còn mang sức nặng khác nhau. Tính nhất quán trong risk là nền móng để review có giá trị.

**Thực hành 2 phút:** Xác định mức risk cố định và cam kết giữ nó trong 10 lệnh tới.`,
  },
  {
    slug: 'giam-size-la-cach-mua-lai-su-khach-quan',
    title: 'Bài 204. Giảm size là cách mua lại sự khách quan',
    nameVi: 'Giảm size là cách mua lại sự khách quan',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 204,
    excerpt: 'Khi vị thế quá lớn, bạn không còn nhìn chart như một trader. Bạn nhìn chart như một người đang bảo vệ tiền.',
    content: `## Giảm size là cách mua lại sự khách quan

Khi vị thế quá lớn, bạn không còn nhìn chart như một trader. Bạn nhìn chart như một người đang bảo vệ tiền. Lúc đó, nến nào cũng đáng sợ, nhịp hồi nào cũng làm bạn dao động. Quy mô nhỏ hơn thường giúp đầu óc trở lại trạng thái phân tích thay vì phòng thủ. Đây là lý do nhiều trader giao dịch tốt hơn ngay khi họ giảm size xuống mức thật sự chịu được.

**Thực hành 3 phút:** Đánh giá: size hiện tại có đang làm bạn cảm thấy áp lực không?`,
  },
  {
    slug: 'volatility-phai-phan-anh-vao-kich-thuoc-vi-the',
    title: 'Bài 205. Volatility phải phản ánh vào kích thước vị thế',
    nameVi: 'Volatility phải phản ánh vào kích thước vị thế',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 205,
    excerpt: 'Thị trường biến động mạnh mà bạn giữ nguyên size như lúc thị trường êm là một lỗi vận hành.',
    content: `## Volatility phải phản ánh vào kích thước vị thế

Thị trường biến động mạnh mà bạn giữ nguyên size như lúc thị trường êm là một lỗi vận hành. Khi biên dao động mở rộng, stop loss hợp lý thường phải rộng hơn, và nếu muốn giữ mức risk tiền ổn định thì khối lượng phải giảm xuống. Đây là tư duy căn bản nhưng nhiều người bỏ qua. Không thể dùng cùng một quy mô cho mọi điều kiện thị trường mà mong rủi ro vẫn như nhau.

**Thực hành 3 phút:** Điều chỉnh size cho phù hợp với volatility hiện tại.`,
  },
  {
    slug: 'hai-lenh-khac-ma-chua-chac-la-hai-rui-ro-khac-nhau',
    title: 'Bài 206. Hai lệnh khác mã chưa chắc là hai rủi ro khác nhau',
    nameVi: 'Hai lệnh khác mã chưa chắc là hai rủi ro khác nhau',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 206,
    excerpt: 'Nhiều trader thấy mình mở ba hay bốn vị thế khác nhau nên nghĩ là đã phân tán rủi ro.',
    content: `## Hai lệnh khác mã chưa chắc là hai rủi ro khác nhau

Nhiều trader thấy mình mở ba hay bốn vị thế khác nhau nên nghĩ là đã phân tán rủi ro. Nhưng nếu các vị thế đó cùng chịu một câu chuyện vĩ mô hoặc cùng tương quan cao, bạn thực chất chỉ đang nhân bản một rủi ro. Đa dạng hóa chỉ có ý nghĩa khi các khoản phơi nhiễm thật sự khác nhau về động lực. "Nhiều lệnh" không tự động đồng nghĩa với "đa dạng".

**Thực hành 3 phút:** Xem các vị thế đang mở: chúng có phụ thuộc cùng một câu chuyện không?`,
  },
  {
    slug: 'tong-open-risk-quan-trong-hon-risk-tung-lenh',
    title: 'Bài 207. Tổng open risk quan trọng hơn risk từng lệnh',
    nameVi: 'Tổng open risk quan trọng hơn risk từng lệnh',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 207,
    excerpt: 'Một lệnh 1% có thể rất ổn. Năm lệnh 1% cùng lúc lại là câu chuyện khác.',
    content: `## Tổng open risk quan trọng hơn risk từng lệnh

Một lệnh 1% có thể rất ổn. Năm lệnh 1% cùng lúc lại là câu chuyện khác. Nhiều trader chỉ kiểm soát risk per trade mà quên kiểm soát tổng risk đang mở. Điều này nguy hiểm đặc biệt trong những phiên tin lớn hoặc lúc tương quan giữa các vị thế tăng mạnh. Hệ thống risk bài bản luôn có trần cho tổng open risk, không chỉ cho từng giao dịch riêng lẻ.

**Thực hành 3 phút:** Tính tổng risk đang mở và so với ngưỡng an toàn của bạn.`,
  },
  {
    slug: 'risk-budget-theo-ngay-giup-chan-tu-huy',
    title: 'Bài 208. Risk budget theo ngày giúp chặn tự hủy',
    nameVi: 'Risk budget theo ngày giúp chặn tự hủy',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 208,
    excerpt: 'Nếu bạn không có giới hạn lỗ trong ngày, một buổi giao dịch tệ có thể phá thành quả của nhiều phiên tốt.',
    content: `## Risk budget theo ngày giúp chặn tự hủy

Nếu bạn không có giới hạn lỗ trong ngày, một buổi giao dịch tệ có thể phá thành quả của nhiều phiên tốt. Margin và leverage làm điều này xảy ra nhanh hơn nhiều. Vì vậy, ngoài risk per trade, trader nên có risk budget theo ngày và theo tuần. Mục tiêu của trần này không phải để "kìm kiếm tiền", mà để bảo vệ chất lượng quyết định khi tâm lý đã nhiễu.

**Thực hành 2 phút:** Đặt risk limit cho ngày hôm nay và tuần này.`,
  },
  {
    slug: 'buying-power-khong-phai-la-kha-nang-chiu-dung',
    title: 'Bài 209. Buying power không phải là khả năng chịu đựng',
    nameVi: 'Buying power không phải là khả năng chịu đựng',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 209,
    excerpt: 'Nhiều nền tảng cho bạn cảm giác rằng còn margin là còn được phép vào thêm lệnh. Đây là bẫy nhận thức.',
    content: `## Buying power không phải là khả năng chịu đựng

Nhiều nền tảng cho bạn cảm giác rằng còn margin là còn được phép vào thêm lệnh. Đây là bẫy nhận thức. Buying power là giới hạn kỹ thuật của hệ thống môi giới; nó không phải giới hạn an toàn của bạn. Một trader chuyên nghiệp luôn đặt chuẩn riêng thấp hơn nhiều so với thứ nền tảng cho phép. Cái được phép về mặt kỹ thuật chưa chắc đã hợp lý về mặt sống còn.

**Thực hành 2 phút:** Tính toán: bạn đang dùng bao nhiêu % buying power thực sự an toàn?`,
  },
  {
    slug: 'margin-call-la-that-bai-quan-tri-khong-chi-la-rui-ro-thi-truong',
    title: 'Bài 210. Margin call là thất bại quản trị, không chỉ là rủi ro thị trường',
    nameVi: 'Margin call là thất bại quản trị, không chỉ là rủi ro thị trường',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 210,
    excerpt: 'Khi đến mức margin call, vấn đề không còn là market đi ngược nữa. Vấn đề là bạn đã để cấu trúc rủi ro bị kéo đến điểm bị động.',
    content: `## Margin call là thất bại quản trị, không chỉ là rủi ro thị trường

Khi đến mức margin call, vấn đề không còn là market đi ngược nữa. Vấn đề là bạn đã để cấu trúc rủi ro bị kéo đến điểm bị động. FINRA lưu ý margin call có thể xuất hiện khi giá trị tài khoản giảm, khi bạn giao dịch quá buying power, hoặc khi công ty nâng house requirements. Trader giỏi không chờ broker nhắc mới giảm rủi ro; họ chủ động trước đó.

**Thực hành 3 phút:** Xác định ngưỡng margin mà bạn sẽ tự động giảm risk trước khi bị call.`,
  },
  {
    slug: 'house-requirements-co-the-thay-doi-ngay-khi-ban-khong-lam-gi',
    title: 'Bài 211. House requirements có thể thay đổi ngay khi bạn không làm gì',
    nameVi: 'House requirements có thể thay đổi ngay khi bạn không làm gì',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 211,
    excerpt: 'Một ảo tưởng phổ biến là nếu không mở thêm vị thế thì sẽ không có thay đổi lớn về margin.',
    content: `## House requirements có thể thay đổi ngay khi bạn không làm gì

Một ảo tưởng phổ biến là nếu không mở thêm vị thế thì sẽ không có thay đổi lớn về margin. FINRA nêu rõ công ty có thể tăng house maintenance requirements mà không cần báo trước bằng văn bản, và điều đó có thể tự tạo margin call. Đây là lý do bạn không nên vận hành tài khoản ở sát mép chịu đựng. Luôn cần có vùng đệm.

**Thực hành 2 phút:** Đảm bảo bạn có margin buffer ít nhất 30% so với maximum.`,
  },
  {
    slug: 'leverage-lam-sai-lam-nho-tro-thanh-sai-lam-dat',
    title: 'Bài 212. Leverage làm sai lầm nhỏ trở thành sai lầm đắt',
    nameVi: 'Leverage làm sai lầm nhỏ trở thành sai lầm đắt',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 212,
    excerpt: 'Đòn bẩy không tạo ra lợi thế. Nó chỉ khuếch đại thứ bạn đã có.',
    content: `## Leverage làm sai lầm nhỏ trở thành sai lầm đắt

Đòn bẩy không tạo ra lợi thế. Nó chỉ khuếch đại thứ bạn đã có. Nếu hệ thống chưa sạch, leverage chỉ giúp bạn trả giá nhanh hơn. CFTC cảnh báo giao dịch forex dùng margin có thể làm bạn mất toàn bộ margin và thậm chí chịu thêm lỗ. Vì vậy, kỷ luật leverage không phải là chuyện "thích an toàn", mà là tiêu chuẩn vận hành bắt buộc nếu muốn tồn tại.

**Thực hành 3 phút:** Tính lại maximum leverage thực sự an toàn cho hệ thống của bạn.`,
  },
  {
    slug: 'dung-leverage-thap-la-cach-keo-dai-tuoi-tho-he-thong',
    title: 'Bài 213. Dùng leverage thấp là cách kéo dài tuổi thọ hệ thống',
    nameVi: 'Dùng leverage thấp là cách kéo dài tuổi thọ hệ thống',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 213,
    excerpt: 'Rất nhiều trader thua không phải vì thiếu edge, mà vì không cho edge đủ thời gian để thể hiện.',
    content: `## Dùng leverage thấp là cách kéo dài tuổi thọ hệ thống

Rất nhiều trader thua không phải vì thiếu edge, mà vì không cho edge đủ thời gian để thể hiện. Leverage thấp hơn làm drawdown chậm hơn, giảm áp lực tâm lý và cho phép bạn bám sát rule tốt hơn. Khi biến động không còn quá lớn so với tài khoản, quyết định cũng ít bị méo. Tuổi thọ hệ thống thường được mua bằng sự khiêm tốn về đòn bẩy.

**Thực hành 3 phút:** Giảm leverage xuống một nửa trong tuần tới và quan sát tâm lý.`,
  },
  {
    slug: 'lo-50-khong-can-loi-50-de-hoi-lai',
    title: 'Bài 214. Lỗ 50% không cần lời 50% để hồi lại',
    nameVi: 'Lỗ 50% không cần lời 50% để hồi lại',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 214,
    excerpt: 'Một nguyên tắc rất hay bị xem nhẹ: drawdown có tính bất đối xứng.',
    content: `## Lỗ 50% không cần lời 50% để hồi lại

Một nguyên tắc rất hay bị xem nhẹ: drawdown có tính bất đối xứng. Khi giảm sâu, quãng đường phục hồi dài hơn trực giác của bạn. Điều đó có nghĩa là phòng thủ sớm luôn rẻ hơn cứu chữa muộn. Càng để tài khoản lún sâu, bạn càng dễ bị kéo vào những quyết định nóng vội. Trader bền luôn tôn trọng toán học phục hồi vốn, không chỉ nhìn mỗi cơ hội hiện tại.

**Thực hành 2 phút:** Tính: nếu tài khoản giảm 20%, cần tăng bao nhiêu % để về lại điểm xuất phát?`,
  },
  {
    slug: 'phan-bo-size-theo-chat-luong-setup-tot-hon-phan-bo-theo-cam-xuc',
    title: 'Bài 215. Phân bổ size theo chất lượng setup tốt hơn phân bổ theo cảm xúc',
    nameVi: 'Phân bổ size theo chất lượng setup tốt hơn phân bổ theo cảm xúc',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 215,
    excerpt: 'Không phải mọi cơ hội đều đáng nhận cùng một quy mô. Nhưng khác biệt về size phải đi từ rule, không đi từ mức độ hưng phấn.',
    content: `## Phân bổ size theo chất lượng setup tốt hơn phân bổ theo cảm xúc

Không phải mọi cơ hội đều đáng nhận cùng một quy mô. Nhưng khác biệt về size phải đi từ rule, không đi từ mức độ hưng phấn. Bạn có thể định nghĩa setup A được phép risk đầy đủ, setup B chỉ nửa size, setup C không giao dịch. Khi tiêu chuẩn hóa như vậy, bạn vẫn có sự linh hoạt mà không đánh mất tính hệ thống.

**Thực hành 3 phút:** Phân loại 3 loại setup và gán mức size riêng cho mỗi loại.`,
  },
  {
    slug: 'chi-tang-size-sau-khi-du-lieu-du-sach',
    title: 'Bài 216. Chỉ tăng size sau khi dữ liệu đủ sạch',
    nameVi: 'Chỉ tăng size sau khi dữ liệu đủ sạch',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 216,
    excerpt: 'Tăng quy mô vốn không nên là phần thưởng cảm xúc sau vài lệnh thắng.',
    content: `## Chỉ tăng size sau khi dữ liệu đủ sạch

Tăng quy mô vốn không nên là phần thưởng cảm xúc sau vài lệnh thắng. Nó phải là kết quả của dữ liệu: số lượng mẫu đủ lớn, drawdown trong kiểm soát, tỷ lệ tuân thủ cao, và kết quả ổn định qua nhiều chu kỳ. Nếu tăng size trước khi hệ thống chứng minh được độ bền, bạn đang lấy may mắn ngắn hạn để ra quyết định dài hạn.

**Thực hành 4 phút:** Đánh giá dữ liệu gần đây: đủ sạch để tăng size chưa?`,
  },
  {
    slug: 'giai-doan-phuc-hoi-phai-giao-dich-nho-hon-binh-thuong',
    title: 'Bài 217. Giai đoạn phục hồi phải giao dịch nhỏ hơn bình thường',
    nameVi: 'Giai đoạn phục hồi phải giao dịch nhỏ hơn bình thường',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 217,
    excerpt: 'Sau drawdown, nhiệm vụ đầu tiên không phải là kiếm lại tiền nhanh. Nhiệm vụ đầu tiên là khôi phục hành vi đúng.',
    content: `## Giai đoạn phục hồi phải giao dịch nhỏ hơn bình thường

Sau drawdown, nhiệm vụ đầu tiên không phải là kiếm lại tiền nhanh. Nhiệm vụ đầu tiên là khôi phục hành vi đúng. Cách thực tế nhất là thu nhỏ risk để giảm tải tâm lý. CME nhấn mạnh strict limits on position size có thể giúp hạn chế thua lỗ, đặc biệt khi bạn đang ở giai đoạn dễ phạm lỗi hơn. Phục hồi tốt bắt đầu từ việc làm mọi thứ nhẹ lại.

**Thực hành 3 phút:** Nếu đang drawdown, giảm size xuống 50% ngay hôm nay.`,
  },
  {
    slug: 'dung-nham-conviction-voi-size',
    title: 'Bài 218. Đừng nhầm conviction với size',
    nameVi: 'Đừng nhầm conviction với size',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 2,
    lessonNumber: 218,
    excerpt: 'Tin tưởng vào một ý tưởng là chuyện phân tích. Còn chọn khối lượng là chuyện quản trị.',
    content: `## Đừng nhầm conviction với size

Tin tưởng vào một ý tưởng là chuyện phân tích. Còn chọn khối lượng là chuyện quản trị. Rất nhiều trader trộn hai thứ này vào nhau: càng tin càng tăng size. Đây là lối nghĩ nguy hiểm, vì niềm tin cá nhân không làm thị trường bớt bất định. Size phải đi theo khung risk, không đi theo mức độ chắc trong đầu bạn.

**Thực hành 2 phút:** Kiểm tra: có lệnh nào vừa được tăng size chỉ vì "cảm thấy chắc" không?`,
  },
  {
    slug: 'event-risk-luon-dang-gia-bang-mot-muc-chiet-khau-size',
    title: 'Bài 219. Event risk luôn đáng giá bằng một mức chiết khấu size',
    nameVi: 'Event risk luôn đáng giá bằng một mức chiết khấu size',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 219,
    excerpt: 'Khi sắp có tin lớn, bài toán không chỉ là "đoán đúng hay sai".',
    content: `## Event risk luôn đáng giá bằng một mức chiết khấu size

Khi sắp có tin lớn, bài toán không chỉ là "đoán đúng hay sai". Tin tức có thể kéo spread giãn, tăng slippage, thay đổi tốc độ vận động và khiến setup bình thường trở nên méo mó. Trong những giai đoạn như vậy, hoặc bạn đứng ngoài, hoặc bạn phải giảm size và hạ kỳ vọng. Risk event không nên được định giá như một phiên thường.

**Thực hành 2 phút:** Kiểm tra lịch tin sắp tới và giảm size cho các lệnh trước tin lớn.`,
  },
  {
    slug: 'rui-ro-qua-dem-va-cuoi-tuan-khong-giong-rui-ro-trong-phien',
    title: 'Bài 220. Rủi ro qua đêm và cuối tuần không giống rủi ro trong phiên',
    nameVi: 'Rủi ro qua đêm và cuối tuần không giống rủi ro trong phiên',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 220,
    excerpt: 'Khi giữ vị thế qua giai đoạn thị trường đóng hoặc thanh khoản thấp, bạn phải chấp nhận khả năng gap và khả năng thực thi kém hơn mức dự kiến.',
    content: `## Rủi ro qua đêm và cuối tuần không giống rủi ro trong phiên

Khi giữ vị thế qua giai đoạn thị trường đóng hoặc thanh khoản thấp, bạn phải chấp nhận khả năng gap và khả năng thực thi kém hơn mức dự kiến. Điều đó có nghĩa cùng một size có thể tạo ra rủi ro thực lớn hơn so với khi bạn quản trị lệnh trong phiên hoạt động bình thường. Trader kỷ luật luôn định giá thêm phần bất định này trước khi quyết định giữ qua đêm hay cuối tuần.

**Thực hành 2 phút:** Xem xét: có vị thế nào đang mở qua cuối tuần mà size quá lớn không?`,
  },
  {
    slug: 're-risk-chi-nen-dien-ra-sau-giai-doan-on-dinh',
    title: 'Bài 221. Re-risk chỉ nên diễn ra sau giai đoạn ổn định, không sau một lệnh lời',
    nameVi: 'Re-risk chỉ nên diễn ra sau giai đoạn ổn định, không sau một lệnh lời',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 221,
    excerpt: 'Rất nhiều trader vừa lấy lại chút tự tin là tăng risk ngay. Cách làm đó thường phá hỏng quá trình phục hồi.',
    content: `## Re-risk chỉ nên diễn ra sau giai đoạn ổn định, không sau một lệnh lời

Rất nhiều trader vừa lấy lại chút tự tin là tăng risk ngay. Cách làm đó thường phá hỏng quá trình phục hồi. Re-risk đúng phải dựa trên chuỗi hành vi sạch, không phải trên một kết quả đẹp. Bạn cần thấy sự ổn định lặp lại nhiều lần rồi mới nâng tốc. Về bản chất, đây là tư duy rebalancing cho hệ thống cá nhân: chỉ tăng phơi nhiễu khi nền đã cân lại.

**Thực hành 4 phút:** Xác định số lệnh cần thiết để chứng minh hệ thống đã ổn định trước khi tăng risk.`,
  },
  {
    slug: 'hay-do-hieu-suat-bang-r-thay-vi-chi-bang-tien',
    title: 'Bài 222. Hãy đo hiệu suất bằng R thay vì chỉ bằng tiền',
    nameVi: 'Hãy đo hiệu suất bằng R thay vì chỉ bằng tiền',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 222,
    excerpt: 'Khi đo bằng tiền, tài khoản lớn nhỏ khác nhau sẽ làm bạn khó nhìn ra chất lượng quyết định.',
    content: `## Hãy đo hiệu suất bằng R thay vì chỉ bằng tiền

Khi đo bằng tiền, tài khoản lớn nhỏ khác nhau sẽ làm bạn khó nhìn ra chất lượng quyết định. Đo bằng R-multiple giúp chuẩn hóa kết quả theo mức risk của mỗi lệnh. Nó cho phép bạn nhìn rõ hơn xem hệ thống tạo payoff ra sao, bạn có cắt lệnh quá sớm không, và drawdown thực chất nặng đến mức nào. R là ngôn ngữ quản trị tốt hơn tiền mặt trong review kỹ thuật.

**Thực hành 3 phút:** Tính R-multiple của 3 lệnh gần nhất.`,
  },
  {
    slug: 'win-rate-khong-cuu-duoc-mot-payoff-te',
    title: 'Bài 223. Win rate không cứu được một payoff tệ',
    nameVi: 'Win rate không cứu được một payoff tệ',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 223,
    excerpt: 'Một hệ thống có thể thắng nhiều nhưng vẫn không tạo tăng trưởng nếu mỗi lệnh lời nhỏ còn mỗi lệnh lỗ lại vượt khung.',
    content: `## Win rate không cứu được một payoff tệ

Một hệ thống có thể thắng nhiều nhưng vẫn không tạo tăng trưởng nếu mỗi lệnh lời nhỏ còn mỗi lệnh lỗ lại vượt khung. Position sizing, stop placement và take-profit logic phải được thiết kế để kỳ vọng dài hạn dương. Đây là lý do trader chuyên nghiệp không bị ám ảnh quá mức với win rate. Thứ họ quan tâm hơn là expectancy có dương và có bền không.

**Thực hành 4 phút:** Tính expectancy của hệ thống: (win rate × avg win) − (loss rate × avg loss).`,
  },
  {
    slug: 'song-sot-la-dieu-kien-tien-quyet-cua-compounding',
    title: 'Bài 224. Sống sót là điều kiện tiên quyết của compounding',
    nameVi: 'Sống sót là điều kiện tiên quyết của compounding',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 224,
    excerpt: 'Ai cũng thích nói về compounding, nhưng ít người nhắc rằng compounding chỉ dành cho hệ thống sống đủ lâu.',
    content: `## Sống sót là điều kiện tiên quyết của compounding

Ai cũng thích nói về compounding, nhưng ít người nhắc rằng compounding chỉ dành cho hệ thống sống đủ lâu. Nếu leverage quá cao và drawdown quá sâu, bạn không còn nền để tăng trưởng kép nữa. Vì vậy, compounding không bắt đầu từ việc tăng tốc lợi nhuận, mà bắt đầu từ việc bảo vệ vốn và giữ risk nhất quán. Càng ít phải hồi phục sâu, compounding càng có đất để hoạt động.

**Thực hành 3 phút:** Viết kế hoạch compounding dựa trên risk cố định, không phải return target.`,
  },
  {
    slug: 'kpi-dau-tien-cua-trader-la-kha-nang-ton-tai',
    title: 'Bài 225. KPI đầu tiên của trader là khả năng tồn tại',
    nameVi: 'KPI đầu tiên của trader là khả năng tồn tại',
    category: 'Risk',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 225,
    excerpt: 'Lợi nhuận là mục tiêu, nhưng khả năng tồn tại là KPI gốc.',
    content: `## KPI đầu tiên của trader là khả năng tồn tại

Lợi nhuận là mục tiêu, nhưng khả năng tồn tại là KPI gốc. Nếu hệ thống khiến bạn liên tục chạm ngưỡng margin stress, mất kiểm soát hành vi hoặc phải hồi vốn bằng những đợt tăng size liều lĩnh, thì đó chưa phải hệ thống trưởng thành. Tồn tại đủ lâu để học, đo, sửa và lặp lại mới là nền tài sản thật. Mọi thứ khác đến sau.

**Thực hành 2 phút:** Tự hỏi: hệ thống của tôi có đang giúp tôi tồn tại không?`,
  },
  // === ADVANCED (Bài 226–250) - Portfolio thinking & risk systems ===
  {
    slug: 'portfolio-thinking-bat-dau-tu-ban-do-rui-ro',
    title: 'Bài 226. Portfolio thinking bắt đầu từ bản đồ rủi ro',
    nameVi: 'Portfolio thinking bắt đầu từ bản đồ rủi ro',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 226,
    excerpt: 'Ở cấp cao hơn, bạn không chỉ nhìn từng lệnh riêng lẻ. Bạn phải nhìn toàn bộ danh mục phơi nhiễm.',
    content: `## Portfolio thinking bắt đầu từ bản đồ rủi ro

Ở cấp cao hơn, bạn không chỉ nhìn từng lệnh riêng lẻ. Bạn phải nhìn toàn bộ danh mục phơi nhiễm: cùng hướng USD, cùng nhạy với lãi suất, cùng phụ thuộc vào một nhịp risk-on/risk-off, hoặc cùng chịu một cụm tin tức. Khi dựng được "risk map", bạn sẽ thấy mình có thể đang đặt nhiều vị thế khác nhau nhưng thực chất chỉ đang đặt một cược lớn dưới nhiều hình dạng.

**Thực hành 5 phút:** Vẽ risk map cho danh mục hiện tại: các vị thế đang phụ thuộc vào bao nhiêu driver độc lập?`,
  },
  {
    slug: 'rui-ro-theo-chu-de-thuong-quan-trong-hon-rui-ro-theo-ma',
    title: 'Bài 227. Rủi ro theo chủ đề thường quan trọng hơn rủi ro theo mã',
    nameVi: 'Rủi ro theo chủ đề thường quan trọng hơn rủi ro theo mã',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 227,
    excerpt: 'Một trader có thể tránh dồn vốn vào một cặp tiền nhưng vẫn vô tình dồn mạnh vào cùng một câu chuyện.',
    content: `## Rủi ro theo chủ đề thường quan trọng hơn rủi ro theo mã

Một trader có thể tránh dồn vốn vào một cặp tiền nhưng vẫn vô tình dồn mạnh vào cùng một câu chuyện, ví dụ USD mạnh hay hàng hóa suy yếu. Đây là concentration risk ở cấp theme. Portfolio thinking buộc bạn nhìn vượt khỏi ticker để xem driver thực sự là gì. Khi theme risk quá tập trung, một sự kiện bất lợi có thể đánh vào toàn bộ danh mục cùng lúc.

**Thực hành 4 phút:** Liệt kê các theme đang chiếm nhiều risk nhất trong danh mục.`,
  },
  {
    slug: 'da-dang-hoa-setup-cung-la-mot-dang-giam-rui-ro',
    title: 'Bài 228. Đa dạng hóa setup cũng là một dạng giảm rủi ro',
    nameVi: 'Đa dạng hóa setup cũng là một dạng giảm rủi ro',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 228,
    excerpt: 'Đa dạng hóa không chỉ là khác tài sản. Nó còn có thể là khác kiểu edge: breakout, pullback, mean reversion, continuation.',
    content: `## Đa dạng hóa setup cũng là một dạng giảm rủi ro

Đa dạng hóa không chỉ là khác tài sản. Nó còn có thể là khác kiểu edge: breakout, pullback, mean reversion, continuation, hay session-specific. Nếu toàn bộ kết quả của bạn phụ thuộc vào một môi trường duy nhất, hệ thống dễ mất hiệu quả khi thị trường đổi trạng thái. Đa dạng hóa đúng không phải thêm lung tung; nó là mở rộng vừa đủ những edge thật sự khác nhau.

**Thực hành 3 phút:** Đánh giá: bao nhiêu % kết quả đang phụ thuộc vào một loại setup?`,
  },
  {
    slug: 'da-dang-hoa-timeframe-giup-giam-phu-thuoc-vao-mot-nhip-thi-truong',
    title: 'Bài 229. Đa dạng hóa timeframe giúp giảm phụ thuộc vào một nhịp thị trường',
    nameVi: 'Đa dạng hóa timeframe giúp giảm phụ thuộc vào một nhịp thị trường',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 229,
    excerpt: 'Một người chỉ giao dịch intraday có thể bị ảnh hưởng rất mạnh bởi vài phiên nhiễu.',
    content: `## Đa dạng hóa timeframe giúp giảm phụ thuộc vào một nhịp thị trường

Một người chỉ giao dịch intraday có thể bị ảnh hưởng rất mạnh bởi vài phiên nhiễu. Một người chỉ giao dịch swing lại dễ chịu tác động từ gap và news lớn hơn. Ở cấp độ chiến lược, việc kết hợp các nhịp nắm giữ khác nhau có thể làm đường cong vốn bớt phụ thuộc vào một loại chuyển động duy nhất. Dĩ nhiên, chỉ làm điều này khi bạn thực sự quản trị được từng lớp chiến lược.

**Thực hành 4 phút:** Đánh giá: kết quả của bạn có quá phụ thuộc vào một timeframe không?`,
  },
  {
    slug: 'mot-cuoc-co-the-doi-lot-nhieu-vi-the',
    title: 'Bài 230. Một cược có thể đội lốt nhiều vị thế',
    nameVi: 'Một cược có thể đội lốt nhiều vị thế',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 230,
    excerpt: 'Đây là lỗi rất tinh vi. Bạn nghĩ mình đang "đa dạng" vì mở vàng, EURUSD và một chỉ số, nhưng cả ba có thể đang cùng phản ứng với một biến động lợi suất.',
    content: `## Một cược có thể đội lốt nhiều vị thế

Đây là lỗi rất tinh vi. Bạn nghĩ mình đang "đa dạng" vì mở vàng, EURUSD và một chỉ số, nhưng cả ba có thể đang cùng phản ứng với một biến động lợi suất hay một cú đổi khẩu vị rủi ro. Vì vậy, đếm số vị thế là chưa đủ. Cần đọc xem những vị thế đó đang phụ thuộc vào bao nhiêu nguồn rủi ro độc lập. Portfolio mạnh được xây trên nguồn rủi ro khác nhau, không phải trên số lượng lệnh.

**Thực hành 5 phút:** Phân tích danh mục: các vị thế có thực sự độc lập không?`,
  },
  {
    slug: 'rebalancing-khong-chi-danh-cho-nha-dau-tu-dai-han',
    title: 'Bài 231. Rebalancing không chỉ dành cho nhà đầu tư dài hạn',
    nameVi: 'Rebalancing không chỉ dành cho nhà đầu tư dài hạn',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 231,
    excerpt: 'Investor.gov nhấn mạnh việc rebalancing giúp đưa danh mục về mức rủi ro gốc khi tỷ trọng bị lệch.',
    content: `## Rebalancing không chỉ dành cho nhà đầu tư dài hạn

Investor.gov nhấn mạnh việc rebalancing giúp đưa danh mục về mức rủi ro gốc khi tỷ trọng bị lệch. Tư duy đó áp dụng rất tốt cho trader: sau một chuỗi tăng mạnh ở một mảng, danh mục của bạn có thể vô tình nghiêng quá nhiều về một theme hoặc một phong cách giao dịch. Rebalance ở đây nghĩa là đưa rủi ro trở lại đúng cấu trúc ban đầu, không để quán tính kết quả làm méo phân bổ.

**Thực hành 3 phút:** Kiểm tra: danh mục có đang lệch quá nhiều về một theme không?`,
  },
  {
    slug: 'open-risk-va-realized-risk-la-hai-thu-khac-nhau',
    title: 'Bài 232. Open risk và realized risk là hai thứ khác nhau',
    nameVi: 'Open risk và realized risk là hai thứ khác nhau',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 232,
    excerpt: 'Có lúc bạn chưa lỗ nhiều, nhưng open risk đang rất cao vì quá nhiều vị thế cùng mở và đều gần điểm vô hiệu hóa.',
    content: `## Open risk và realized risk là hai thứ khác nhau

Có lúc bạn chưa lỗ nhiều, nhưng open risk đang rất cao vì quá nhiều vị thế cùng mở và đều gần điểm vô hiệu hóa. Nếu chỉ nhìn PnL hiện tại, bạn sẽ đánh giá thấp mức nguy hiểm. Trader advanced theo dõi cả realized drawdown lẫn risk còn treo trong danh mục. Đây là cách nhìn trưởng thành hơn nhiều so với việc chỉ nhìn số tiền đang lời hoặc lỗ ở thời điểm hiện tại.

**Thực hành 4 phút:** Tính tổng open risk: nếu tất cả stop bị chạm, tổng lỗ là bao nhiêu?`,
  },
  {
    slug: 'risk-budget-nen-duoc-phan-tang',
    title: 'Bài 233. Risk budget nên được phân tầng',
    nameVi: 'Risk budget nên được phân tầng',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 233,
    excerpt: 'Một cấu trúc hiệu quả thường có ít nhất ba tầng: risk cho từng lệnh, risk cho từng chiến lược, và risk cho toàn danh mục.',
    content: `## Risk budget nên được phân tầng

Một cấu trúc hiệu quả thường có ít nhất ba tầng: risk cho từng lệnh, risk cho từng chiến lược, và risk cho toàn danh mục. Nếu thiếu một tầng nào đó, bạn sẽ có điểm mù. Ví dụ, mỗi lệnh đều đúng 1%, nhưng cả chiến lược breakout đang chiếm quá nhiều danh mục; hoặc danh mục ổn nhưng một cụm chiến lược đang chồng rủi ro quá mạnh. Phân tầng risk giúp hệ thống có xương sống.

**Thực hành 4 phút:** Xác định risk allocation ở 3 tầng: lệnh, chiến lược, danh mục.`,
  },
  {
    slug: 'capital-tiers-giup-ban-tranh-trom-muc-dich-von',
    title: 'Bài 234. Capital tiers giúp bạn tránh trộn mục đích vốn',
    nameVi: 'Capital tiers giúp bạn tránh trộn mục đích vốn',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 234,
    excerpt: 'Ở cấp độ cao hơn, nên tách vốn thành các tầng: vốn lõi để bảo toàn và tăng trưởng ổn định, vốn chiến thuật cho cơ hội ngắn hạn.',
    content: `## Capital tiers giúp bạn tránh trộn mục đích vốn

Ở cấp độ cao hơn, nên tách vốn thành các tầng: vốn lõi để bảo toàn và tăng trưởng ổn định, vốn chiến thuật cho cơ hội ngắn hạn, và có thể cả vùng thử nghiệm rất nhỏ cho ý tưởng mới. Khi mọi thứ chung một chỗ, bạn rất dễ lấy vốn lõi đi nuôi các quyết định nóng. Tách tầng vốn là cách tạo kỷ luật bằng cấu trúc, không chỉ bằng ý chí.

**Thực hành 4 phút:** Phân chia vốn thành các tiers và đặt rule riêng cho mỗi tier.`,
  },
  {
    slug: 'max-adverse-excursion-giup-ban-nhin-lai-stop-loss',
    title: 'Bài 235. Max adverse excursion giúp bạn nhìn lại stop loss',
    nameVi: 'Max adverse excursion giúp bạn nhìn lại stop loss',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 235,
    excerpt: 'Một cách nâng cấp quản trị là đo xem những lệnh thắng của bạn thường đi ngược bao xa trước khi đi đúng hướng.',
    content: `## Max adverse excursion giúp bạn nhìn lại stop loss

Một cách nâng cấp quản trị là đo xem những lệnh thắng của bạn thường đi ngược bao xa trước khi đi đúng hướng. Nếu stop loss hiện tại thường bị chạm bởi nhiễu bình thường, có thể cấu trúc size-stop của bạn chưa hợp lý. Ngược lại, nếu adverse excursion luôn rất nhỏ mà stop luôn quá rộng, bạn có thể đang dùng vốn kém hiệu quả. Đây là dạng review giúp stop bớt cảm tính.

**Thực hành 5 phút:** Xem lại 10 lệnh thắng gần nhất: chúng đi ngược bao nhiêu R trước khi lời?`,
  },
  {
    slug: 'stop-distance-va-size-la-hai-mat-cua-cung-mot-quyet-dinh',
    title: 'Bài 236. Stop distance và size là hai mặt của cùng một quyết định',
    nameVi: 'Stop distance và size là hai mặt của cùng một quyết định',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 2,
    lessonNumber: 236,
    excerpt: 'Nhiều trader xem stop là chuyện kỹ thuật, còn size là chuyện vốn. Thực ra hai thứ này dính chặt với nhau.',
    content: `## Stop distance và size là hai mặt của cùng một quyết định

Nhiều trader xem stop là chuyện kỹ thuật, còn size là chuyện vốn. Thực ra hai thứ này dính chặt với nhau. Stop càng rộng thì size càng phải nhỏ nếu muốn giữ risk tiền ổn định. Đây là logic cơ bản mà CME nhấn mạnh trong bài học về proper position size. Tách rời hai biến này là tự đẩy mình vào sai số.

**Thực hành 3 phút:** Tính lại: với stop hiện tại, size có đang đúng tỷ lệ không?`,
  },
  {
    slug: 'kill-switch-la-tieu-chuan-van-hanh-chuyen-nghiep',
    title: 'Bài 237. Kill switch là tiêu chuẩn vận hành chuyên nghiệp',
    nameVi: 'Kill switch là tiêu chuẩn vận hành chuyên nghiệp',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 2,
    lessonNumber: 237,
    excerpt: 'FINRA cho thấy broker có thể xử lý tài sản khi margin stress xảy ra; trader chuyên nghiệp không đợi đến mức đó.',
    content: `## Kill switch là tiêu chuẩn vận hành chuyên nghiệp

FINRA cho thấy broker có thể xử lý tài sản khi margin stress xảy ra; trader chuyên nghiệp không đợi đến mức đó. Họ tự có kill switch: dừng toàn bộ khi chạm drawdown nhất định, khi xuất hiện chuỗi lỗi hành vi, hoặc khi dashboard rủi ro vượt ngưỡng. Kill switch không phải bi quan. Nó là hệ thống phanh khẩn cấp, giống như trong mọi mô hình vận hành bài bản.

**Thực hành 3 phút:** Xác định 3 điều kiện kích hoạt kill switch của bạn.`,
  },
  {
    slug: 'scenario-planning-tot-hon-phan-ung-ngau-hung',
    title: 'Bài 238. Scenario planning tốt hơn phản ứng ngẫu hứng',
    nameVi: 'Scenario planning tốt hơn phản ứng ngẫu hứng',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 238,
    excerpt: 'Khi một sự kiện lớn sắp đến, bạn nên có ít nhất vài kịch bản: nếu thị trường gap, nếu spread giãn, nếu vị thế đang mở bị đẩy mạnh.',
    content: `## Scenario planning tốt hơn phản ứng ngẫu hứng

Khi một sự kiện lớn sắp đến, bạn nên có ít nhất vài kịch bản: nếu thị trường gap, nếu spread giãn, nếu vị thế đang mở bị đẩy mạnh, nếu thanh khoản biến mất tạm thời. Chuẩn bị trước không làm bạn đoán đúng hơn, nhưng làm bạn phản ứng trật tự hơn. Trader giỏi không cố kiểm soát kết quả; họ kiểm soát chất lượng phản ứng với các kết quả khác nhau.

**Thực hành 4 phút:** Viết 3 kịch bản xấu và cách xử lý cho mỗi kịch bản.`,
  },
  {
    slug: 'liquidity-cua-thi-truong-nen-anh-huong-den-size',
    title: 'Bài 239. Liquidity của thị trường nên ảnh hưởng đến size',
    nameVi: 'Liquidity của thị trường nên ảnh hưởng đến size',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 239,
    excerpt: 'Cùng một mức risk lý thuyết, nhưng nếu giao dịch ở môi trường thanh khoản mỏng hoặc instrument trượt mạnh, risk thực tế có thể lớn hơn nhiều.',
    content: `## Liquidity của thị trường nên ảnh hưởng đến size

Cùng một mức risk lý thuyết, nhưng nếu giao dịch ở môi trường thanh khoản mỏng hoặc instrument trượt mạnh, risk thực tế có thể lớn hơn nhiều. Đây là lý do size nên được điều chỉnh không chỉ theo stop mà còn theo chất lượng thực thi dự kiến. Nếu sản phẩm dễ gap, spread rộng hoặc khó thoát, khối lượng hợp lý phải bảo thủ hơn.

**Thực hành 3 phút:** Đánh giá liquidity hiện tại và điều chỉnh size nếu cần.`,
  },
  {
    slug: 'slippage-cung-can-co-ngan-sach',
    title: 'Bài 240. Slippage cũng cần có ngân sách',
    nameVi: 'Slippage cũng cần có ngân sách',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 2,
    lessonNumber: 240,
    excerpt: 'Nhiều hệ thống backtest rất đẹp cho đến khi đưa vào thực chiến và bắt đầu mất tiền vì slippage.',
    content: `## Slippage cũng cần có ngân sách

Nhiều hệ thống backtest rất đẹp cho đến khi đưa vào thực chiến và bắt đầu mất tiền vì slippage, đặc biệt quanh tin hoặc ở thị trường kém thanh khoản. Nếu bỏ qua chi phí thực thi, bạn đang đánh giá sai payoff thật. Ở cấp advanced, nên có "slippage budget" tối thiểu khi xét tính khả thi của một setup hoặc một khung giờ giao dịch.

**Thực hành 3 phút:** Tính slippage trung bình của bạn và đưa vào expectancy.`,
  },
  {
    slug: 'concentration-risk-la-ke-giet-danh-muc-trong-am-tham',
    title: 'Bài 241. Concentration risk là kẻ giết danh mục trong âm thầm',
    nameVi: 'Concentration risk là kẻ giết danh mục trong âm thầm',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 241,
    excerpt: 'Danh mục thường không sụp vì ai đó muốn mạo hiểm rõ ràng. Nó sụp vì sự tập trung tăng lên từ từ.',
    content: `## Concentration risk là kẻ giết danh mục trong âm thầm

Danh mục thường không sụp vì ai đó muốn mạo hiểm rõ ràng. Nó sụp vì sự tập trung tăng lên từ từ: cùng theme, cùng side, cùng session, cùng loại setup, cùng một giai đoạn thị trường. Vì thế, đa dạng hóa phải được kiểm tra định kỳ chứ không chỉ giả định. SEC và Investor.gov đều nhấn mạnh đa dạng hóa giúp giảm phụ thuộc vào một nguồn rủi ro đơn lẻ, dù không loại bỏ rủi ro chung của thị trường.

**Thực hành 3 phút:** Kiểm tra concentration: có bao nhiêu % risk đang nằm trên cùng một theme?`,
  },
  {
    slug: 'dashboard-rui-ro-nen-di-truoc-dashboard-loi-nhuan',
    title: 'Bài 242. Dashboard rủi ro nên đi trước dashboard lợi nhuận',
    nameVi: 'Dashboard rủi ro nên đi trước dashboard lợi nhuận',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 242,
    excerpt: 'PnL làm bạn hưng phấn hoặc thất vọng rất nhanh, nhưng không phải lúc nào cũng chỉ ra điều gì đang hỏng.',
    content: `## Dashboard rủi ro nên đi trước dashboard lợi nhuận

PnL làm bạn hưng phấn hoặc thất vọng rất nhanh, nhưng không phải lúc nào cũng chỉ ra điều gì đang hỏng. Dashboard rủi ro tốt hơn nên hiển thị: open risk, concentration by theme, leverage sử dụng, margin headroom, drawdown hiện tại, và số lệnh ngoài plan. Khi nhìn đúng bảng điều khiển, bạn sẽ ra quyết định như người vận hành, không như người bị số tiền dẫn dắt.

**Thực hành 5 phút:** Thiết kế dashboard risk cá nhân với 5 chỉ số quan trọng nhất.`,
  },
  {
    slug: 'moi-chien-luoc-nen-co-tran-rui-ro-rieng',
    title: 'Bài 243. Mỗi chiến lược nên có trần rủi ro riêng',
    nameVi: 'Mỗi chiến lược nên có trần rủi ro riêng',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 243,
    excerpt: 'Nếu tất cả chiến lược cùng dùng chung một "rọ" rủi ro mà không có giới hạn riêng, chiến lược đang chạy tốt có thể vô tình che khuất chiến lược đang suy yếu.',
    content: `## Mỗi chiến lược nên có trần rủi ro riêng

Nếu tất cả chiến lược cùng dùng chung một "rọ" rủi ro mà không có giới hạn riêng, chiến lược đang chạy tốt có thể vô tình che khuất chiến lược đang suy yếu. Tách risk theo chiến lược giúp bạn thấy rõ chiến lược nào đang tiêu hao vốn, chiến lược nào đang đóng góp, và chiến lược nào cần giảm phân bổ. Đây là tư duy danh mục ở cấp hệ thống, không chỉ cấp lệnh.

**Thực hành 4 phút:** Phân bổ risk limit riêng cho từng chiến lược bạn đang dùng.`,
  },
  {
    slug: 'volatility-regime-switch-nen-keo-theo-risk-regime-switch',
    title: 'Bài 244. Volatility regime switch nên kéo theo risk regime switch',
    nameVi: 'Volatility regime switch nên kéo theo risk regime switch',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 244,
    excerpt: 'Khi thị trường đổi từ trạng thái yên sang trạng thái bùng nổ, hoặc từ xu hướng sạch sang nhiễu cao, giữ nguyên cơ chế risk thường tạo ra vấn đề.',
    content: `## Volatility regime switch nên kéo theo risk regime switch

Khi thị trường đổi từ trạng thái yên sang trạng thái bùng nổ, hoặc từ xu hướng sạch sang nhiễu cao, giữ nguyên cơ chế risk thường tạo ra vấn đề. Hệ thống trưởng thành nên có risk mode tương ứng với regime: bình thường, phòng thủ, hoặc thậm chí tạm ngừng. Đây là cách nối quản trị vốn với cấu trúc thị trường, thay vì coi risk là một con số cố định bất biến.

**Thực hành 3 phút:** Xác định regime hiện tại và risk mode phù hợp.`,
  },
  {
    slug: 'khong-cong-vi-the-thua-neu-khong-co-rule-cuc-ro',
    title: 'Bài 245. Không cộng vị thế thua nếu không có rule cực rõ',
    nameVi: 'Không cộng vị thế thua nếu không có rule cực rõ',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 245,
    excerpt: 'Averaging down hoặc adding to losers là kỹ thuật cực dễ bị lạm dụng.',
    content: `## Không cộng vị thế thua nếu không có rule cực rõ

Averaging down hoặc adding to losers là kỹ thuật cực dễ bị lạm dụng. Nếu không có khuôn khổ rất chặt, bạn đang dùng thêm vốn để che giấu việc ý tưởng ban đầu có thể sai. Margin làm hành vi này nguy hiểm hơn nhiều, vì một vị thế đang bất lợi được bơm thêm size có thể kéo tài khoản đến vùng cưỡng bức rất nhanh. Không có rule rõ thì tốt nhất là không làm.

**Thực hành 2 phút:** Viết rule cực rõ cho adding to losers, hoặc cam kết không làm.`,
  },
  {
    slug: 'drawdown-guardrail-phai-ton-tai-o-cap-danh-muc',
    title: 'Bài 246. Drawdown guardrail phải tồn tại ở cấp danh mục',
    nameVi: 'Drawdown guardrail phải tồn tại ở cấp danh mục',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 246,
    excerpt: 'Một danh mục có thể chịu được drawdown ở một chiến lược nhưng không chịu được drawdown đồng thời ở nhiều chiến lược.',
    content: `## Drawdown guardrail phải tồn tại ở cấp danh mục

Một danh mục có thể chịu được drawdown ở một chiến lược nhưng không chịu được drawdown đồng thời ở nhiều chiến lược. Bởi vậy, ngoài stop ở từng lệnh, cần có guardrail ở cấp toàn hệ thống: ngưỡng giảm vốn nào sẽ kích hoạt chế độ phòng thủ, ngưỡng nào buộc giảm một nửa risk, ngưỡng nào dừng hoàn toàn. Đây là cách bảo vệ compounding khỏi những vết gãy lớn.

**Thực hành 4 phút:** Thiết lập 3 ngưỡng drawdown với hành động tương ứng.`,
  },
  {
    slug: 'von-trading-phai-tach-khoi-von-van-hanh-kinh-doanh',
    title: 'Bài 247. Vốn trading phải tách khỏi vốn vận hành kinh doanh',
    nameVi: 'Vốn trading phải tách khỏi vốn vận hành kinh doanh',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 247,
    excerpt: 'Nếu bạn đang xây IB, cộng đồng hay đội nhóm, đừng để vốn giao dịch và dòng tiền kinh doanh hòa vào nhau.',
    content: `## Vốn trading phải tách khỏi vốn vận hành kinh doanh

Nếu bạn đang xây IB, cộng đồng hay đội nhóm, đừng để vốn giao dịch và dòng tiền kinh doanh hòa vào nhau. Khi hai thứ này trộn lẫn, bạn rất dễ dùng quyết định trading để sửa vấn đề dòng tiền, hoặc ngược lại dùng tiền vận hành để nuôi drawdown. Tách biệt mục đích vốn là nguyên tắc cũ nhưng rất hiệu quả để giữ cả hai hệ thống không kéo nhau xuống.

**Thực hành 3 phút:** Phân tách rõ ràng: vốn trading bao nhiêu, vốn vận hành bao nhiêu.`,
  },
  {
    slug: 'compounding-chi-nen-duoc-tang-toc-bang-su-on-dinh',
    title: 'Bài 248. Compounding chỉ nên được tăng tốc bằng sự ổn định',
    nameVi: 'Compounding chỉ nên được tăng tốc bằng sự ổn định',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 248,
    excerpt: 'Càng lên cấp cao, bạn càng thấy compounding không đến từ sự hung hăng, mà đến từ nền risk sạch trong thời gian dài.',
    content: `## Compounding chỉ nên được tăng tốc bằng sự ổn định

Càng lên cấp cao, bạn càng thấy compounding không đến từ sự hung hăng, mà đến từ nền risk sạch trong thời gian dài. Tăng quy mô quá sớm dễ làm đường cong vốn đứt gãy. Tăng quy mô sau khi hệ thống chứng minh được độ ổn định mới cho compounding cơ hội phát huy. Nói cách khác, compounding là phần thưởng của kiểm soát, không phải phần thưởng của nóng vội.

**Thực hành 4 phút:** Đánh giá: có đang cố tăng tốc compounding quá sớm không?`,
  },
  {
    slug: 'quan-tri-rui-ro-chuyen-nghiep-la-mot-quy-trinh-khong-phai-mot-cam-giac',
    title: 'Bài 249. Quản trị rủi ro chuyên nghiệp là một quy trình, không phải một cảm giác',
    nameVi: 'Quản trị rủi ro chuyên nghiệp là một quy trình, không phải một cảm giác',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 249,
    excerpt: 'Bạn không thể "cảm thấy an toàn" rồi gọi đó là risk management.',
    content: `## Quản trị rủi ro chuyên nghiệp là một quy trình, không phải một cảm giác

Bạn không thể "cảm thấy an toàn" rồi gọi đó là risk management. Risk management chuyên nghiệp phải được viết ra: cách tính size, giới hạn leverage, tổng open risk, nguyên tắc diversification, kịch bản margin stress, kill switch, quy tắc phục hồi và lịch rebalance. Khi được quy trình hóa, rủi ro mới được kiểm soát nhất quán. Khi còn nằm trong đầu, nó sẽ thay đổi theo tâm trạng.

**Thực hành 5 phút:** Viết toàn bộ quy trình risk management của bạn ra giấy.`,
  },
  {
    slug: 'loi-the-cuoi-cung-la-bao-toan-von-tot-hon-so-dong',
    title: 'Bài 250. Lợi thế cuối cùng là bảo toàn vốn tốt hơn số đông',
    nameVi: 'Lợi thế cuối cùng là bảo toàn vốn tốt hơn số đông',
    category: 'Risk',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 250,
    excerpt: 'Phần lớn trader nhìn lợi thế ở entry, indicator, hay timing. Nhưng về dài hạn, lợi thế lớn nhất thường đến từ việc bạn mất ít hơn số đông khi điều kiện xấu xuất hiện.',
    content: `## Lợi thế cuối cùng là bảo toàn vốn tốt hơn số đông

Phần lớn trader nhìn lợi thế ở entry, indicator, hay timing. Nhưng về dài hạn, lợi thế lớn nhất thường đến từ việc bạn mất ít hơn số đông khi điều kiện xấu xuất hiện. CFTC cảnh báo nhiều khách hàng retail forex thua tiền và margin có thể làm lỗ phình nhanh; vì vậy, người giữ được vốn, giữ được đầu óc và giữ được quy trình qua các giai đoạn khó sẽ luôn có lợi thế chiến lược hơn. Đó mới là nền để đi tiếp sang quy mô lớn hơn.

**Thực hành 3 phút:** Tự hỏi: tôi có đang bảo toàn vốn tốt hơn số đông không?`,
  },
  // === CLUSTER 1: Journal, Review, KPI, Dashboard (251–260) ===
  {
    slug: 'journal-khong-phai-de-ghi-nho-ma-de-nhin-ra-mau-loi',
    title: 'Bài 251. Journal không phải để ghi nhớ, mà để nhìn ra mẫu lỗi',
    nameVi: 'Journal không phải để ghi nhớ, mà để nhìn ra mẫu lỗi',
    category: 'Discipline',
    difficulty: 'Beginner',
    readingTime: 3,
    lessonNumber: 251,
    excerpt: 'Nhiều trader mở journal theo cảm hứng: thắng thì ghi sơ sài, thua thì viết rất dài, tuần sau lại bỏ.',
    content: `## Journal không phải để ghi nhớ, mà để nhìn ra mẫu lỗi

Nhiều trader mở journal theo cảm hứng: thắng thì ghi sơ sài, thua thì viết rất dài, tuần sau lại bỏ. Cách đó không tạo ra dữ liệu vận hành. Journal đúng phải giúp bạn nhìn ra mẫu lỗi lặp lại: vào sớm, FOMO, sai khung giờ, sai cấu trúc, hay tăng size vô nguyên tắc. Khi thông tin được ghi đều và cùng format, bạn mới so sánh được giữa các lệnh. Journal tốt không cần hoa mỹ; nó cần nhất quán, đo được và đủ trung thực để phản ánh hành vi thật.

**Thực hành 5 phút:** Tạo template journal đơn giản với 5 trường cố định cho mọi lệnh.`,
  },
  {
    slug: 'review-lenh-phai-di-tu-du-lieu-truoc-cam-xuc-sau',
    title: 'Bài 252. Review lệnh phải đi từ dữ liệu trước, cảm xúc sau',
    nameVi: 'Review lệnh phải đi từ dữ liệu trước, cảm xúc sau',
    category: 'Discipline',
    difficulty: 'Beginner',
    readingTime: 3,
    lessonNumber: 252,
    excerpt: 'Sai lầm phổ biến là review bằng cảm giác: "hôm nay trade tệ", "market khó quá", "tôi bị xui".',
    content: `## Review lệnh phải đi từ dữ liệu trước, cảm xúc sau

Sai lầm phổ biến là review bằng cảm giác: "hôm nay trade tệ", "market khó quá", "tôi bị xui". Những câu đó không giúp cải thiện quy trình. Review hiệu quả phải bắt đầu từ dữ liệu: setup nào, khung giờ nào, lý do vào lệnh, stop ở đâu, kết quả bao nhiêu R, có phá rule không. Sau đó mới đến lớp cảm xúc: lúc đó bạn có nóng không, có sợ không, có bị áp lực ngoài đời không. Trình tự này giúp bài review bớt phòng thủ và có giá trị vận hành cao hơn.

**Thực hành 4 phút:** Review lệnh gần nhất theo trình tự: dữ liệu trước, cảm xúc sau.`,
  },
  {
    slug: 'kpi-trader-phai-do-hanh-vi-khong-chi-do-tien',
    title: 'Bài 253. KPI trader phải đo hành vi, không chỉ đo tiền',
    nameVi: 'KPI trader phải đo hành vi, không chỉ đo tiền',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 253,
    excerpt: 'Nếu KPI duy nhất của bạn là lợi nhuận, bạn sẽ rất dễ tưởng mình đang làm tốt trong khi hành vi đang xấu đi.',
    content: `## KPI trader phải đo hành vi, không chỉ đo tiền

Nếu KPI duy nhất của bạn là lợi nhuận, bạn sẽ rất dễ tưởng mình đang làm tốt trong khi hành vi đang xấu đi. Một tuần xanh chưa chắc là một tuần sạch. KPI tốt phải phản ánh cả chất lượng vận hành: tỷ lệ tuân thủ rule, số lệnh ngoài kế hoạch, risk trung bình, drawdown, số lần dời stop, và chất lượng journal. KPI hoặc success measures phải gắn với mục tiêu, đo được, có kỳ báo cáo rõ và đủ hữu ích để dẫn đến quyết định tốt hơn.

**Thực hành 5 phút:** Liệt kê 3 KPI hành vi quan trọng hơn PnL cho tuần tới.`,
  },
  {
    slug: 'dashboard-tot-la-bang-dieu-khien-khong-phai-noi-khoe-ket-qua',
    title: 'Bài 254. Dashboard tốt là bảng điều khiển, không phải nơi khoe kết quả',
    nameVi: 'Dashboard tốt là bảng điều khiển, không phải nơi khoe kết quả',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 254,
    excerpt: 'Dashboard không nên chỉ để nhìn PnL. Đó là cách dùng rất nông.',
    content: `## Dashboard tốt là bảng điều khiển, không phải nơi khoe kết quả

Dashboard không nên chỉ để nhìn PnL. Đó là cách dùng rất nông. Dashboard đúng phải trả lời nhanh 3 câu: hệ thống có đang khỏe không, lỗi nào đang tăng lên, và tôi cần điều chỉnh điều gì. Bạn nên theo dõi tối thiểu: open risk, drawdown hiện tại, tỷ lệ win theo setup, số lệnh ngoài plan, và mức độ tuân thủ checklist. Khi dashboard hiển thị đúng tín hiệu vận hành, bạn ra quyết định bằng cấu trúc thay vì bằng tâm trạng.

**Thực hành 4 phút:** Thiết kế dashboard cá nhân với 5 chỉ số quan trọng nhất.`,
  },
  {
    slug: 'review-ngay-va-review-tuan-khong-co-cung-chuc-nang',
    title: 'Bài 255. Review ngày và review tuần không có cùng chức năng',
    nameVi: 'Review ngày và review tuần không có cùng chức năng',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 255,
    excerpt: 'Review ngày giúp bạn xử lý lỗi gần: vào sai, thoát sai, lệch tâm lý.',
    content: `## Review ngày và review tuần không có cùng chức năng

Review ngày giúp bạn xử lý lỗi gần: vào sai, thoát sai, lệch tâm lý. Review tuần giúp bạn thấy mô hình lớn hơn: lỗi nào lặp lại nhiều nhất, setup nào tạo giá trị nhất, khung giờ nào làm hao vốn, trạng thái nào khiến bạn phá hệ thống. Nếu chỉ review từng lệnh, bạn sẽ bị sa vào chi tiết. Nếu chỉ review tuần, bạn sẽ bỏ sót tín hiệu cảnh báo sớm. Hai lớp review phải bổ sung cho nhau, không thay thế nhau.

**Thực hành 3 phút:** Lên lịch review ngày và review tuần với mục tiêu rõ ràng khác nhau.`,
  },
  {
    slug: 'goals-signals-measures-cach-nang-review-len-cap-he-thong',
    title: 'Bài 256. Goals, signals, measures: cách nâng review lên cấp hệ thống',
    nameVi: 'Goals, signals, measures: cách nâng review lên cấp hệ thống',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 256,
    excerpt: 'Tách rất rõ giữa goal, signal và measure. Goal có thể là "tăng độ nhất quán".',
    content: `## Goals, signals, measures: cách nâng review lên cấp hệ thống

Tách rất rõ giữa goal, signal và measure. Goal có thể là "tăng độ nhất quán". Signal có thể là "ít lệnh ngoài plan hơn" hoặc "journal sạch hơn". Measure mới là con số cụ thể như "dưới 2 lệnh ngoài plan mỗi tuần". Cách nghĩ này buộc bạn rời khỏi kiểu đặt mục tiêu cảm tính và chuyển sang quản trị bằng tín hiệu dẫn đường. Đó là bước rất quan trọng nếu bạn muốn scale từ trader cá nhân sang vận hành như một business unit.

**Thực hành 5 phút:** Xác định 1 goal, 2 signals, và 3 measures cụ thể cho tháng tới.`,
  },
  {
    slug: 'journal-tot-phai-phan-loai-theo-setup-khong-chi-theo-ngay',
    title: 'Bài 257. Journal tốt phải phân loại theo setup, không chỉ theo ngày',
    nameVi: 'Journal tốt phải phân loại theo setup, không chỉ theo ngày',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 257,
    excerpt: 'Nếu journal của bạn chỉ xếp lệnh theo thứ tự thời gian, bạn sẽ khó thấy setup nào thật sự có edge.',
    content: `## Journal tốt phải phân loại theo setup, không chỉ theo ngày

Nếu journal của bạn chỉ xếp lệnh theo thứ tự thời gian, bạn sẽ khó thấy setup nào thật sự có edge. Hãy gắn tag cho từng lệnh: breakout, pullback, reversal, news, London open, New York open, hoặc theo bất kỳ playbook nào bạn đang dùng. Khi đó, review sẽ chuyển từ "tôi trade tuần này thế nào" sang "setup nào đang làm việc, setup nào đang hao vốn". Đây mới là cách journal phục vụ ra quyết định chiến lược.

**Thực hành 4 phút:** Thêm trường "setup type" vào journal và phân loại 5 lệnh gần nhất.`,
  },
  {
    slug: 'dashboard-nen-co-chi-so-dan-truoc-va-chi-so-ket-qua',
    title: 'Bài 258. Dashboard nên có chỉ số dẫn trước và chỉ số kết quả',
    nameVi: 'Dashboard nên có chỉ số dẫn trước và chỉ số kết quả',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 258,
    excerpt: 'KPI kết quả là thứ ai cũng nhìn: lợi nhuận, win rate, drawdown. Nhưng KPI dẫn trước mới giúp phòng ngừa.',
    content: `## Dashboard nên có chỉ số dẫn trước và chỉ số kết quả

KPI kết quả là thứ ai cũng nhìn: lợi nhuận, win rate, drawdown. Nhưng KPI dẫn trước mới giúp phòng ngừa: số giờ ngủ, số lệnh ngoài khung giờ chuẩn, mức tập trung, số lần bỏ checklist, mức open risk. Trong quản trị, chỉ nhìn kết quả là đi sau vấn đề. Khi có chỉ số dẫn trước, bạn có thể chặn lệch chuẩn trước khi nó biến thành drawdown. Đây là logic điều hành rất truyền thống nhưng cực hiệu quả.

**Thực hành 4 phút:** Xác định 2 KPI dẫn trước mới để thêm vào dashboard.`,
  },
  {
    slug: 'tao-mot-trang-post-mortem-rieng-cho-chuoi-thua',
    title: 'Bài 259. Tạo một trang "post-mortem" riêng cho chuỗi thua',
    nameVi: 'Tạo một trang "post-mortem" riêng cho chuỗi thua',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 259,
    excerpt: 'Không nên trộn mọi bài học vào journal hằng ngày.',
    content: `## Tạo một trang "post-mortem" riêng cho chuỗi thua

Không nên trộn mọi bài học vào journal hằng ngày. Với các chuỗi thua lớn hoặc pha phá kỷ luật nghiêm trọng, bạn cần một khu vực riêng để viết post-mortem: điều gì xảy ra, tín hiệu cảnh báo đầu tiên là gì, lỗi gốc là gì, và rule mới nào cần thêm vào hệ thống. Internal documentation hiệu quả giúp giữ lại tri thức và tránh việc cả team hoặc chính bạn lặp lại cùng một lỗi trong tương lai.

**Thực hành 5 phút:** Tạo template post-mortem với 5 câu hỏi bắt buộc.`,
  },
  {
    slug: 'neu-khong-do-duoc-ban-khong-that-su-dang-cai-thien',
    title: 'Bài 260. Nếu không đo được, bạn không thật sự đang cải thiện',
    nameVi: 'Nếu không đo được, bạn không thật sự đang cải thiện',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 260,
    excerpt: 'Tiến bộ không thể chỉ được cảm nhận; nó phải được ghi lại và kiểm chứng.',
    content: `## Nếu không đo được, bạn không thật sự đang cải thiện

Tiến bộ không thể chỉ được cảm nhận; nó phải được ghi lại và kiểm chứng. KPI template, metric definition và dashboard tồn tại để biến những thứ mơ hồ thành tín hiệu có thể theo dõi theo thời gian. Khi một trader nói "tôi thấy mình kỷ luật hơn", điều đó chưa đủ. Hãy hỏi: tỷ lệ lệnh ngoài plan đã giảm bao nhiêu, review có đều hơn không, open risk có gọn hơn không. Cái đo được mới cải tiến được.

**Thực hành 3 phút:** Chọn 1 chỉ số để theo dõi trong 30 ngày tới.`,
  },
  // === CLUSTER 2: Backtest, Forward Test, Playbook (261–270) ===
  {
    slug: 'backtest-la-de-kiem-dinh-gia-thuyet-khong-phai-de-tu-tran-an',
    title: 'Bài 261. Backtest là để kiểm định giả thuyết, không phải để tự trấn an',
    nameVi: 'Backtest là để kiểm định giả thuyết, không phải để tự trấn an',
    category: 'Structure',
    difficulty: 'Beginner',
    readingTime: 3,
    lessonNumber: 261,
    excerpt: 'Backtest đúng không nhằm chứng minh rằng hệ thống của bạn "rất hay".',
    content: `## Backtest là để kiểm định giả thuyết, không phải để tự trấn an

Backtest đúng không nhằm chứng minh rằng hệ thống của bạn "rất hay". Nó nhằm trả lời câu hỏi cụ thể: nếu áp dụng rule này trên dữ liệu cũ, kết quả sẽ ra sao, drawdown thế nào, payoff ra sao, điều kiện nào làm chiến lược yếu đi. Backtesting là cách dùng dữ liệu lịch sử để xem một chiến lược có thể đã hoạt động ra sao, nhưng cũng nhấn mạnh rằng kết quả chỉ là giả định và không bảo đảm lặp lại trong tương lai.

**Thực hành 4 phút:** Viết 1 giả thuyết cụ thể và cách backtest để kiểm định.`,
  },
  {
    slug: 'backtest-xau-doi-khi-lai-la-tin-hieu-tot',
    title: 'Bài 262. Backtest xấu đôi khi lại là tín hiệu tốt',
    nameVi: 'Backtest xấu đôi khi lại là tín hiệu tốt',
    category: 'Structure',
    difficulty: 'Beginner',
    readingTime: 2,
    lessonNumber: 262,
    excerpt: 'Nhiều trader chỉ giữ những ý tưởng cho ra đường cong đẹp. Điều đó dễ dẫn đến thiên kiến xác nhận.',
    content: `## Backtest xấu đôi khi lại là tín hiệu tốt

Nhiều trader chỉ giữ những ý tưởng cho ra đường cong đẹp. Điều đó dễ dẫn đến thiên kiến xác nhận. Một backtest xấu, nếu được làm đúng, vẫn rất có giá trị vì nó giúp bạn loại bỏ nhanh một giả thuyết yếu trước khi mất tiền thật. Trong vận hành chuyên nghiệp, loại bỏ sai lầm sớm cũng quan trọng như tìm ra edge. Hệ thống trưởng thành không sợ dữ liệu xấu; nó sợ dữ liệu giả sạch.

**Thực hành 3 phút:** Xem lại backtest gần nhất: bạn có loại bỏ dữ liệu không đẹp không?`,
  },
  {
    slug: 'dung-bat-dau-backtest-khi-rule-con-mo-ho',
    title: 'Bài 263. Đừng bắt đầu backtest khi rule còn mơ hồ',
    nameVi: 'Đừng bắt đầu backtest khi rule còn mơ hồ',
    category: 'Structure',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 263,
    excerpt: 'Nếu entry của bạn vẫn là "nhìn đẹp", exit là "tùy market", và stop là "linh hoạt", thì backtest gần như vô nghĩa.',
    content: `## Đừng bắt đầu backtest khi rule còn mơ hồ

Nếu entry của bạn vẫn là "nhìn đẹp", exit là "tùy market", và stop là "linh hoạt", thì backtest gần như vô nghĩa. Dữ liệu chỉ có giá trị khi quy tắc đủ rõ để lặp lại. Một playbook chưa viết ra sẽ tạo ra backtest nhiễu, vì mỗi lần bạn nhìn chart sẽ lại vô thức đổi rule. Backtest chỉ mạnh khi ngôn ngữ hệ thống đã được chuẩn hóa trước.

**Thực hành 5 phút:** Viết rõ rule cho một setup trước khi bắt đầu backtest.`,
  },
  {
    slug: 'forward-test-la-cau-noi-giua-ly-thuyet-va-hanh-vi',
    title: 'Bài 264. Forward test là cầu nối giữa lý thuyết và hành vi',
    nameVi: 'Forward test là cầu nối giữa lý thuyết và hành vi',
    category: 'Structure',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 264,
    excerpt: 'Backtest giúp bạn nhìn giả thuyết trên dữ liệu cũ. Forward test mới cho thấy bạn có thực thi nổi hệ thống trong thời gian thực hay không.',
    content: `## Forward test là cầu nối giữa lý thuyết và hành vi

Backtest giúp bạn nhìn giả thuyết trên dữ liệu cũ. Forward test mới cho thấy bạn có thực thi nổi hệ thống trong thời gian thực hay không. Công cụ backtesting được phân biệt rất rõ với các môi trường mô phỏng như paperMoney hoặc thinkOnDemand, vốn dùng để luyện phản xạ và kiểm tra cách chiến lược vận hành trong môi trường gần với giao dịch thật hơn. Đây là bước nhiều trader bỏ qua rồi trả giá bằng tiền thật.

**Thực hành 5 phút:** Nếu có setup mới, chạy forward test 20 lệnh trước khi dùng tiền thật.`,
  },
  {
    slug: 'past-performance-khong-bao-dam-tuong-lai-nhung-van-dang-hoc',
    title: 'Bài 265. Past performance không bảo đảm tương lai, nhưng vẫn rất đáng học',
    nameVi: 'Past performance không bảo đảm tương lai, nhưng vẫn rất đáng học',
    category: 'Structure',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 265,
    excerpt: 'Đúng là kết quả lịch sử không bảo đảm hệ thống sẽ tiếp tục thắng.',
    content: `## Past performance không bảo đảm tương lai, nhưng vẫn rất đáng học

Đúng là kết quả lịch sử không bảo đảm hệ thống sẽ tiếp tục thắng. Kết quả lịch sử chỉ là giả định và không bảo đảm lặp lại trong tương lai. Nhưng không vì vậy mà dữ liệu lịch sử trở nên vô nghĩa. Nó vẫn giúp bạn biết hệ thống đã từng phản ứng thế nào, chuỗi thua tối đa từng ra sao, và những điều kiện nào làm edge suy yếu. Cách hiểu đúng là: backtest không phải lời hứa, mà là bối cảnh xác suất.

**Thực hành 4 phút:** Từ backtest gần nhất, ghi lại 3 điều kiện làm hệ thống yếu đi.`,
  },
  {
    slug: 'playbook-la-noi-bien-kien-thuc-thanh-tai-san-van-hanh',
    title: 'Bài 266. Playbook là nơi biến kiến thức thành tài sản vận hành',
    nameVi: 'Playbook là nơi biến kiến thức thành tài sản vận hành',
    category: 'Structure',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 266,
    excerpt: 'Trader biết nhiều chưa chắc giao dịch tốt. Playbook mới là thứ biến hiểu biết rời rạc thành quy trình có thể dùng.',
    content: `## Playbook là nơi biến kiến thức thành tài sản vận hành

Trader biết nhiều chưa chắc giao dịch tốt. Playbook mới là thứ biến hiểu biết rời rạc thành quy trình có thể dùng. Một playbook tối thiểu nên có: market condition phù hợp, điều kiện vào lệnh, điều kiện bỏ qua, cách đặt stop, cách thoát, lỗi thường gặp, và checklist trước phiên. Không có playbook, bạn sẽ luôn phụ thuộc vào trí nhớ và cảm giác. Có playbook, bạn bắt đầu xây được hệ thống nhân bản.

**Thực hành 5 phút:** Viết playbook cho 1 setup bạn dùng nhiều nhất.`,
  },
  {
    slug: 'moi-setup-can-mot-ho-so-hieu-suat-rieng',
    title: 'Bài 267. Mỗi setup cần một hồ sơ hiệu suất riêng',
    nameVi: 'Mỗi setup cần một hồ sơ hiệu suất riêng',
    category: 'Structure',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 267,
    excerpt: 'Đừng gộp mọi thứ vào một rổ rồi hỏi "hệ thống có tốt không".',
    content: `## Mỗi setup cần một hồ sơ hiệu suất riêng

Đừng gộp mọi thứ vào một rổ rồi hỏi "hệ thống có tốt không". Một setup breakout và một setup pullback có thể có kỳ vọng, drawdown và khung giờ hiệu quả hoàn toàn khác nhau. Nếu bạn không tách hồ sơ hiệu suất, bạn sẽ sửa sai chỗ. Strategy performance details nên được nhìn theo từng nhóm edge, không chỉ theo tổng kết quả.

**Thực hành 4 phút:** Tách PnL theo từng setup type để thấy cái nào đang tạo giá trị thật.`,
  },
  {
    slug: 'dung-toi-uu-qua-muc-cho-du-lieu-cu',
    title: 'Bài 268. Đừng tối ưu quá mức cho dữ liệu cũ',
    nameVi: 'Đừng tối ưu quá mức cho dữ liệu cũ',
    category: 'Structure',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 268,
    excerpt: 'Backtest rất dễ tạo ảo giác kiểm soát. Bạn sửa rule cho đến khi đường cong đẹp hơn, nhưng càng sửa theo quá khứ, bạn càng có nguy cơ overfit.',
    content: `## Đừng tối ưu quá mức cho dữ liệu cũ

Backtest rất dễ tạo ảo giác kiểm soát. Bạn sửa rule cho đến khi đường cong đẹp hơn, nhưng càng sửa theo quá khứ, bạn càng có nguy cơ overfit. Một hệ thống quá khớp lịch sử thường vận hành kém trong dữ liệu mới. Đây là lý do playbook tốt phải vừa đủ rõ để đo, nhưng không nên quá tinh vi đến mức chỉ sống được trong quá khứ.

**Thực hành 3 phút:** Kiểm tra: rule của bạn có đơn giản để vận hành trong điều kiện mới không?`,
  },
  {
    slug: 'forward-test-nen-duoc-do-nhu-mot-du-an-van-hanh',
    title: 'Bài 269. Forward test nên được đo như một dự án vận hành',
    nameVi: 'Forward test nên được đo như một dự án vận hành',
    category: 'Structure',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 269,
    excerpt: 'Forward test không phải "trade demo cho vui". Nó phải có khung thời gian, rule cố định, dashboard riêng và tiêu chuẩn đậu/rớt rõ ràng.',
    content: `## Forward test nên được đo như một dự án vận hành

Forward test không phải "trade demo cho vui". Nó phải có khung thời gian, rule cố định, dashboard riêng và tiêu chuẩn đậu/rớt rõ ràng. Nếu giữa chừng cứ thay setup hoặc đổi risk, dữ liệu sẽ mất giá trị. Hãy xem forward test như giai đoạn pilot trước khi đưa hệ thống vào production. Cách nghĩ này rất corporate, nhưng chính xác và cần thiết.

**Thực hành 5 phút:** Thiết lập tiêu chuẩn đậu/rớt cho forward test hiện tại.`,
  },
  {
    slug: 'mot-playbook-manh-phai-co-ca-phan-khong-lam-gi',
    title: 'Bài 270. Một playbook mạnh phải có cả phần "không làm gì"',
    nameVi: 'Một playbook mạnh phải có cả phần "không làm gì"',
    category: 'Structure',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 270,
    excerpt: 'Rất nhiều trader viết kỹ cách vào lệnh nhưng không viết khi nào phải đứng ngoài.',
    content: `## Một playbook mạnh phải có cả phần "không làm gì"

Rất nhiều trader viết kỹ cách vào lệnh nhưng không viết khi nào phải đứng ngoài. Đó là thiếu sót lớn. Playbook tốt cần nói rõ: không trade khi nào, giảm risk khi nào, dừng hoàn toàn khi nào, và kích hoạt chế độ phòng thủ trong điều kiện gì. Nói cách khác, playbook không chỉ là tài liệu tấn công; nó còn là tài liệu tự vệ.

**Thực hành 4 phút:** Viết "không làm gì" cho 3 điều kiện thị trường xấu.`,
  },
  // === CLUSTER 3: IB, Affiliate, Retention, Client Ops (271–280) ===
  {
    slug: 'ib-ben-khong-bat-dau-tu-ban-ma-tu-dinh-vi-dung',
    title: 'Bài 271. IB bền không bắt đầu từ bán, mà từ định vị đúng',
    nameVi: 'IB bền không bắt đầu từ bán, mà từ định vị đúng',
    category: 'Discipline',
    difficulty: 'Beginner',
    readingTime: 3,
    lessonNumber: 271,
    excerpt: 'Một Introducing Broker hoặc affiliate dễ rơi vào bẫy tăng chuyển đổi bằng kỳ vọng sai: dễ kiếm, nhanh giàu, ít rủi ro.',
    content: `## IB bền không bắt đầu từ bán, mà từ định vị đúng

Một Introducing Broker hoặc affiliate dễ rơi vào bẫy tăng chuyển đổi bằng kỳ vọng sai: dễ kiếm, nhanh giàu, ít rủi ro. Đó là cách làm ngắn hạn. Mô hình bền phải bắt đầu từ định vị rõ: bạn giúp khách hàng điều gì, hỗ trợ ở đâu, và ranh giới trách nhiệm ra sao. Nếu nền thông điệp sai, tệp khách hàng sẽ lệch ngay từ đầu và retention sẽ rất kém.

**Thực hành 4 phút:** Viết 1 câu định vị rõ ràng: tôi giúp ai làm gì bằng cách nào.`,
  },
  {
    slug: 'giu-khach-hang-luon-re-hon-keo-khach-hang-moi',
    title: 'Bài 272. Giữ khách hàng luôn rẻ hơn kéo khách hàng mới',
    nameVi: 'Giữ khách hàng luôn rẻ hơn kéo khách hàng mới',
    category: 'Discipline',
    difficulty: 'Beginner',
    readingTime: 2,
    lessonNumber: 272,
    excerpt: 'Retention metrics là chỉ báo rất quan trọng của sức khỏe vận hành, và các doanh nghiệp ngày càng quan tâm đến giữ chân hơn là chỉ chạy theo acquisition.',
    content: `## Giữ khách hàng luôn rẻ hơn kéo khách hàng mới

Retention metrics là chỉ báo rất quan trọng của sức khỏe vận hành, và các doanh nghiệp ngày càng quan tâm đến giữ chân hơn là chỉ chạy theo acquisition. Với IB cũng vậy: nếu chỉ kéo lead mà không giữ được khách, bạn đang đốt nguồn lực. Tư duy chuẩn là xây quy trình để khách ở lại lâu hơn, hiểu sản phẩm hơn và dùng dịch vụ có trách nhiệm hơn.

**Thực hành 3 phút:** Tính cost per acquisition vs. lifetime value của khách hiện tại.`,
  },
  {
    slug: 'client-ops-phai-co-quy-trinh-onboarding',
    title: 'Bài 273. Client ops phải có quy trình onboarding',
    nameVi: 'Client ops phải có quy trình onboarding',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 273,
    excerpt: 'Rất nhiều hệ thống IB thất thoát khách ngay tuần đầu vì không có onboarding rõ.',
    content: `## Client ops phải có quy trình onboarding

Rất nhiều hệ thống IB thất thoát khách ngay tuần đầu vì không có onboarding rõ. Khách vào rồi bị bỏ mặc, không hiểu nền tảng, không hiểu rủi ro, không biết ai hỗ trợ, không biết nên bắt đầu từ đâu. Client ops bài bản cần ít nhất 3 bước: chào đón, hướng dẫn cơ bản, và theo dõi sau đăng ký. Đây không phải việc phụ; đây là điểm đầu tiên quyết định retention.

**Thực hành 4 phút:** Viết checklist 3 bước onboarding cho khách mới.`,
  },
  {
    slug: 'dung-quan-ly-khach-hang-chi-bang-cam-giac',
    title: 'Bài 274. Đừng quản lý khách hàng chỉ bằng cảm giác',
    nameVi: 'Đừng quản lý khách hàng chỉ bằng cảm giác',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 274,
    excerpt: 'Khuyến nghị theo dõi retention bằng các chỉ số rõ như retention rate, churn, repeat activity và lifetime value.',
    content: `## Đừng quản lý khách hàng chỉ bằng cảm giác

Khuyến nghị theo dõi retention bằng các chỉ số rõ như retention rate, churn, repeat activity và lifetime value, đồng thời kết hợp thêm dữ liệu định tính như phản hồi, ticket hoặc phỏng vấn khách rời đi. Với IB, nguyên tắc tương tự: muốn biết hệ thống đang khỏe không, bạn phải đo. Nếu không đo, bạn sẽ luôn nghĩ vấn đề nằm ở lead, trong khi thực ra có thể nằm ở onboarding hoặc chăm sóc sau bán.

**Thực hành 4 phút:** Chọn 2 metric retention để theo dõi tháng tới.`,
  },
  {
    slug: 'tep-khach-hang-xau-thuong-xuat-phat-tu-thong-diep-sai',
    title: 'Bài 275. Tệp khách hàng xấu thường xuất phát từ thông điệp sai',
    nameVi: 'Tệp khách hàng xấu thường xuất phát từ thông điệp sai',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 275,
    excerpt: 'Nếu nội dung marketing của bạn chỉ nhấn vào tốc độ, lợi nhuận hoặc cảm giác hưng phấn, bạn sẽ thu hút đúng những người khó giữ nhất.',
    content: `## Tệp khách hàng xấu thường xuất phát từ thông điệp sai

Nếu nội dung marketing của bạn chỉ nhấn vào tốc độ, lợi nhuận hoặc cảm giác hưng phấn, bạn sẽ thu hút đúng những người khó giữ nhất. Tệp khách hàng tốt không đến từ lời hứa lớn; nó đến từ thông điệp rõ, thực tế và phù hợp. Trong vận hành, lead quality ảnh hưởng trực tiếp đến support load, churn và danh tiếng thương hiệu. Đầu vào sai thì đầu ra khó đẹp.

**Thực hành 3 phút:** Kiểm tra thông điệp marketing: có đang thu hút sai kỳ vọng không?`,
  },
  {
    slug: 'retention-phai-duoc-theo-doi-nhu-mot-dashboard-rieng',
    title: 'Bài 276. Retention phải được theo dõi như một dashboard riêng',
    nameVi: 'Retention phải được theo dõi như một dashboard riêng',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 276,
    excerpt: 'Retention không nên là một dòng ghi chú cuối tháng. Nó cần dashboard riêng.',
    content: `## Retention phải được theo dõi như một dashboard riêng

Retention không nên là một dòng ghi chú cuối tháng. Nó cần dashboard riêng: retention rate, churn, tỷ lệ kích hoạt, thời gian phản hồi, số khách quay lại, và cả tín hiệu định tính từ support hoặc cộng đồng. Số liệu retention cần được theo dõi liên tục và nên kết hợp với dữ liệu thực địa như khảo sát thoát hoặc phản hồi từ ticket. Đó là cách chuyển client ops từ phản ứng sang chủ động.

**Thực hành 5 phút:** Thiết kế dashboard retention với 4 chỉ số chính.`,
  },
  {
    slug: 'affiliate-manh-phai-co-tracking-ro-nguon-va-chat-luong',
    title: 'Bài 277. Affiliate mạnh phải có tracking rõ nguồn và chất lượng',
    nameVi: 'Affiliate mạnh phải có tracking rõ nguồn và chất lượng',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 277,
    excerpt: 'Không nên chỉ biết một lead "đến từ đâu". Bạn còn phải biết lead đó có chuyển đổi không, giữ được bao lâu.',
    content: `## Affiliate mạnh phải có tracking rõ nguồn và chất lượng

Không nên chỉ biết một lead "đến từ đâu". Bạn còn phải biết lead đó có chuyển đổi không, giữ được bao lâu, dùng sản phẩm thế nào, và có tạo ra gánh nặng support không. Một nguồn lead rẻ nhưng churn cao chưa chắc tốt bằng nguồn lead đắt hơn nhưng ở lại lâu. Tracking đúng giúp bạn phân biệt volume với value.

**Thực hành 4 phút:** Thêm trường "lead quality" vào tracking hiện tại.`,
  },
  {
    slug: 'quy-trinh-cham-soc-phai-tach-theo-giai-doan-vong-doi',
    title: 'Bài 278. Quy trình chăm sóc phải tách theo giai đoạn vòng đời',
    nameVi: 'Quy trình chăm sóc phải tách theo giai đoạn vòng đời',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 278,
    excerpt: 'Không phải khách nào cũng cần cùng một loại hỗ trợ. Khách mới cần onboarding.',
    content: `## Quy trình chăm sóc phải tách theo giai đoạn vòng đời

Không phải khách nào cũng cần cùng một loại hỗ trợ. Khách mới cần onboarding. Khách đã hoạt động cần tối ưu trải nghiệm. Khách giảm tương tác cần can thiệp giữ chân. Nếu dùng một kiểu nhắn tin và một kiểu chăm sóc cho tất cả, hiệu quả sẽ thấp. Client lifecycle thinking là nền để tăng retention và giảm support waste.

**Thực hành 4 phút:** Phân loại khách hiện tại thành 3 nhóm vòng đời và điều chỉnh cách tiếp cận.`,
  },
  {
    slug: 'community-co-the-la-lop-support-va-giu-chan-rat-manh',
    title: 'Bài 279. Community có thể là lớp support và giữ chân rất mạnh',
    nameVi: 'Community có thể là lớp support và giữ chân rất mạnh',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 279,
    excerpt: 'Cộng đồng giúp tạo lòng tin, phản hồi thời gian thực và tăng lòng trung thành.',
    content: `## Community có thể là lớp support và giữ chân rất mạnh

Cộng đồng giúp tạo lòng tin, phản hồi thời gian thực và tăng lòng trung thành. Với IB hoặc hệ sinh thái trading, community không chỉ là nơi "cho vui". Nếu vận hành đúng, nó là lớp hỗ trợ ngang hàng, là nơi khách hàng thấy mình được đồng hành, và là kênh cảnh báo sớm cho vấn đề sản phẩm hoặc trải nghiệm. Nhưng muốn có giá trị, cộng đồng phải được điều hành, không được để tự phát.

**Thực hành 3 phút:** Xác định 1 vai trò community có thể đảm nhiệm thay support.`,
  },
  {
    slug: 'client-ops-tot-phai-lam-khach-hang-thay-duoc-trach-nhiem',
    title: 'Bài 280. Client ops tốt phải làm khách hàng thấy được trách nhiệm',
    nameVi: 'Client ops tốt phải làm khách hàng thấy được trách nhiệm',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 280,
    excerpt: 'Trong lĩnh vực tài chính, khách hàng không chỉ đánh giá bạn bằng tốc độ phản hồi.',
    content: `## Client ops tốt phải làm khách hàng thấy được trách nhiệm

Trong lĩnh vực tài chính, khách hàng không chỉ đánh giá bạn bằng tốc độ phản hồi. Họ còn đánh giá bằng cảm giác an tâm: bạn có minh bạch không, có định hướng đúng rủi ro không, có nhất quán không. Một hệ thống IB trưởng thành luôn hiểu rằng vận hành hỗ trợ không chỉ để giữ khách, mà còn để xây niềm tin dài hạn. Và niềm tin chính là tài sản khó sao chép nhất.

**Thực hành 3 phút:** Đánh giá: khách hàng có thấy sự trách nhiệm qua cách bạn hỗ trợ không?`,
  },
  // === CLUSTER 4: Brand, Content, Community (281–290) ===
  {
    slug: 'thuong-hieu-trader-khong-nen-xay-tren-vai-lenh-dep',
    title: 'Bài 281. Thương hiệu trader không nên xây trên vài lệnh đẹp',
    nameVi: 'Thương hiệu trader không nên xây trên vài lệnh đẹp',
    category: 'Discipline',
    difficulty: 'Beginner',
    readingTime: 3,
    lessonNumber: 281,
    excerpt: 'Nếu bạn định vị bản thân chỉ bằng các pha thắng lớn, thương hiệu sẽ rất mỏng và rất mệt để duy trì.',
    content: `## Thương hiệu trader không nên xây trên vài lệnh đẹp

Nếu bạn định vị bản thân chỉ bằng các pha thắng lớn, thương hiệu sẽ rất mỏng và rất mệt để duy trì. Một thương hiệu bền cần được xây trên giá trị lặp lại: góc nhìn rõ, thông điệp nhất quán, triết lý giao dịch có trách nhiệm, và khả năng giúp người khác hiểu hơn chứ không chỉ kích thích hơn. Nội dung ngắn hạn có thể kéo view; định vị dài hạn mới giữ uy tín.

**Thực hành 4 phút:** Viết 1 câu định vị dài hạn không dựa vào kết quả giao dịch.`,
  },
  {
    slug: 'noi-dung-phai-gan-voi-muc-tieu-kinh-doanh',
    title: 'Bài 282. Nội dung phải gắn với mục tiêu kinh doanh',
    nameVi: 'Nội dung phải gắn với mục tiêu kinh doanh',
    category: 'Discipline',
    difficulty: 'Beginner',
    readingTime: 3,
    lessonNumber: 282,
    excerpt: 'Content strategy tốt có chức năng căn chỉnh đội ngũ vào mục tiêu chung, tránh sản xuất nội dung chỉ để "cho có".',
    content: `## Nội dung phải gắn với mục tiêu kinh doanh

Content strategy tốt có chức năng căn chỉnh đội ngũ vào mục tiêu chung, tránh sản xuất nội dung chỉ để "cho có". Với trader hoặc thương hiệu tài chính cũng vậy: mỗi cụm nội dung nên phục vụ một mục đích rõ, như nhận diện, giáo dục, giữ chân cộng đồng, hoặc chuyển đổi lead chất lượng. Nếu không có mục tiêu, nội dung dễ trôi vào vanity metrics.

**Thực hành 3 phút:** Xác định mục tiêu của 3 nội dung gần nhất bạn tạo ra.`,
  },
  {
    slug: 'brand-voice-phai-nhat-quan-tren-moi-kenh',
    title: 'Bài 283. Brand voice phải nhất quán trên mọi kênh',
    nameVi: 'Brand voice phải nhất quán trên mọi kênh',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 283,
    excerpt: 'Community manager và người vận hành nội dung phải đại diện cho tiếng nói thương hiệu một cách nhất quán.',
    content: `## Brand voice phải nhất quán trên mọi kênh

Community manager và người vận hành nội dung phải đại diện cho tiếng nói thương hiệu một cách nhất quán. Với trader brand, điều này đặc biệt quan trọng vì thị trường vốn đã đầy tiếng ồn. Nếu hôm nay bạn nói rất trách nhiệm, ngày mai lại đăng nội dung FOMO, niềm tin sẽ rạn rất nhanh. Voice nhất quán giúp người xem biết bạn đứng ở đâu.

**Thực hành 4 phút:** Kiểm tra 3 nền tảng: voice có đang nhất quán không?`,
  },
  {
    slug: 'community-khong-phai-la-phan-thuong-ma-la-ha-tang-thuong-hieu',
    title: 'Bài 284. Community không phải là phần thưởng, mà là hạ tầng thương hiệu',
    nameVi: 'Community không phải là phần thưởng, mà là hạ tầng thương hiệu',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 284,
    excerpt: 'Nhiều người nghĩ cộng đồng chỉ nên xây sau khi đã có tệp lớn. Thực ra, community là hạ tầng giúp thương hiệu có vòng phản hồi.',
    content: `## Community không phải là phần thưởng, mà là hạ tầng thương hiệu

Nhiều người nghĩ cộng đồng chỉ nên xây sau khi đã có tệp lớn. Thực ra, community là hạ tầng giúp thương hiệu có vòng phản hồi, có lớp giữ chân và có độ sâu quan hệ. Community là nơi khách hàng được nhìn thấy, được phản hồi và được tham gia vào đối thoại với thương hiệu. Với trader, đây là lợi thế dài hạn nếu bạn điều hành bằng nguyên tắc đúng.

**Thực hành 3 phút:** Xác định 1 vai trò cộng đồng có thể hỗ trợ thương hiệu.`,
  },
  {
    slug: 'moi-nen-tang-can-mot-cach-hien-dien-rieng',
    title: 'Bài 285. Mỗi nền tảng cần một cách hiện diện riêng',
    nameVi: 'Mỗi nền tảng cần một cách hiện diện riêng',
    category: 'Discipline',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 285,
    excerpt: 'Cộng đồng mạnh thường được xây theo đặc tính riêng của từng nền tảng, không phải bê nguyên một format đi khắp nơi.',
    content: `## Mỗi nền tảng cần một cách hiện diện riêng

Cộng đồng mạnh thường được xây theo đặc tính riêng của từng nền tảng, không phải bê nguyên một format đi khắp nơi. Điều này cực đúng trong thương hiệu trader: Telegram, Facebook, YouTube Shorts, TikTok hay email không thể dùng cùng một nhịp giao tiếp. Platform fit là một lớp chiến lược, không chỉ là chuyện đăng lại nội dung.

**Thực hành 4 phút:** Chọn 1 nền tảng và điều chỉnh format cho phù hợp đặc tính.`,
  },
  {
    slug: 'noi-dung-tot-phai-tao-vong-lap-tin-cay',
    title: 'Bài 286. Nội dung tốt phải tạo vòng lặp tin cậy',
    nameVi: 'Nội dung tốt phải tạo vòng lặp tin cậy',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 286,
    excerpt: 'Bạn không chỉ cần reach; bạn cần trust loop. Một vòng lặp nội dung tốt thường đi qua 4 bước.',
    content: `## Nội dung tốt phải tạo vòng lặp tin cậy

Bạn không chỉ cần reach; bạn cần trust loop. Một vòng lặp nội dung tốt thường đi qua 4 bước: người xem thấy bạn rõ ràng, theo dõi bạn đủ lâu, nhận giá trị lặp lại, rồi bắt đầu tin tưởng hơn vào góc nhìn của bạn. Nếu nội dung chỉ gây sốc hoặc chỉ chạy trend, vòng lặp này bị gãy. Nội dung thương hiệu mạnh là nội dung nuôi được mối quan hệ, không chỉ đẩy lượt xem.

**Thực hành 4 phút:** Đánh giá: nội dung gần nhất có giúp xây trust loop không?`,
  },
  {
    slug: 'community-manager-la-nguoi-giu-chuan-giong-dieu',
    title: 'Bài 287. Community manager là người giữ chuẩn giọng điệu',
    nameVi: 'Community manager là người giữ chuẩn giọng điệu',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 287,
    excerpt: 'Community manager là người đại diện tiếng nói thương hiệu trong nhiều bối cảnh: nội dung, phản hồi, khủng hoảng.',
    content: `## Community manager là người giữ chuẩn giọng điệu

Community manager là người đại diện tiếng nói thương hiệu trong nhiều bối cảnh: nội dung, phản hồi, khủng hoảng, thảo luận và kết nối cộng đồng. Với thương hiệu trader, vai trò này đặc biệt quan trọng vì chỉ cần vài phản hồi thiếu nhất quán là định vị có thể méo đi. Càng lớn, bạn càng không thể để ai cũng nói theo cảm hứng.

**Thực hành 3 phút:** Viết 3 nguyên tắc giọng điệu cho cộng đồng.`,
  },
  {
    slug: 'dung-de-community-tro-thanh-noi-lan-truyen-cam-xuc-xau',
    title: 'Bài 288. Đừng để community trở thành nơi lan truyền cảm xúc xấu',
    nameVi: 'Đừng để community trở thành nơi lan truyền cảm xúc xấu',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 288,
    excerpt: 'Một cộng đồng trader rất dễ trượt sang khoe lệnh, khoe PnL, tranh cãi, FOMO và áp lực đám đông.',
    content: `## Đừng để community trở thành nơi lan truyền cảm xúc xấu

Một cộng đồng trader rất dễ trượt sang khoe lệnh, khoe PnL, tranh cãi, FOMO và áp lực đám đông. Nếu không có rule vận hành, community sẽ phản tác dụng. Nền cộng đồng khỏe phải có guideline nội dung, cơ chế điều phối, và mục tiêu rõ: học tập, hỗ trợ, phản hồi hay networking. Community không thể mạnh nếu thiếu governance.

**Thực hành 4 phút:** Viết 3 rule cơ bản cho cộng đồng của bạn.`,
  },
  {
    slug: 'xay-thuong-hieu-la-xay-bo-loc-ky-vong',
    title: 'Bài 289. Xây thương hiệu là xây bộ lọc kỳ vọng',
    nameVi: 'Xây thương hiệu là xây bộ lọc kỳ vọng',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 289,
    excerpt: 'Thương hiệu tốt không chỉ thu hút đúng người; nó còn loại bớt người không phù hợp.',
    content: `## Xây thương hiệu là xây bộ lọc kỳ vọng

Thương hiệu tốt không chỉ thu hút đúng người; nó còn loại bớt người không phù hợp. Nếu định vị của bạn rõ ràng, có nguyên tắc, tôn trọng rủi ro và đề cao quy trình, bạn sẽ ít thu hút những kỳ vọng sai lệch. Đây là lợi ích rất thực dụng của branding: giảm nhiễu đầu vào, giảm support waste và tăng chất lượng cộng đồng.

**Thực hành 3 phút:** Xác định: thương hiệu của bạn đang lọc được ai và loại bỏ ai?`,
  },
  {
    slug: 'tai-san-manh-nhat-cua-thuong-hieu-trader-la-su-nhat-quan',
    title: 'Bài 290. Tài sản mạnh nhất của thương hiệu trader là sự nhất quán',
    nameVi: 'Tài sản mạnh nhất của thương hiệu trader là sự nhất quán',
    category: 'Discipline',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 290,
    excerpt: 'Kênh có thể đổi, format có thể đổi, thuật toán có thể đổi. Nhưng nếu thông điệp cốt lõi nhất quán, thương hiệu sẽ bền hơn nhiều.',
    content: `## Tài sản mạnh nhất của thương hiệu trader là sự nhất quán

Kênh có thể đổi, format có thể đổi, thuật toán có thể đổi. Nhưng nếu thông điệp cốt lõi và cách bạn vận hành quan hệ với cộng đồng đủ nhất quán, thương hiệu sẽ bền hơn nhiều. Chiến lược nội dung tốt giúp đội ngũ đồng bộ mục tiêu và giữ thông điệp không bị phân mảnh. Trong ngành nhiều biến động như trading, sự nhất quán chính là lợi thế cạnh tranh cổ điển nhưng vẫn hiệu quả nhất.

**Thực hành 4 phút:** Kiểm tra: thông điệp cốt lõi có đang nhất quán trên mọi nơi không?`,
  },
  // === CLUSTER 5: System, Team, Ecosystem (291–300) ===
  {
    slug: 'he-thong-bat-dau-khi-moi-thu-duoc-viet-ra',
    title: 'Bài 291. Hệ thống bắt đầu khi mọi thứ được viết ra',
    nameVi: 'Hệ thống bắt đầu khi mọi thứ được viết ra',
    category: 'Structure',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 291,
    excerpt: 'Internal documentation là việc ghi và duy trì quy trình, thủ tục để team có thể tham chiếu và vận hành nhất quán.',
    content: `## Hệ thống bắt đầu khi mọi thứ được viết ra

Internal documentation là việc ghi và duy trì quy trình, thủ tục để team có thể tham chiếu và vận hành nhất quán. Với trader hoặc tổ chức tài chính nhỏ, đây là bước chuyển rất lớn: từ "tôi biết trong đầu" sang "hệ thống biết trên tài liệu". Khi được viết ra, quy trình mới có thể đào tạo, kiểm tra và nâng cấp.

**Thực hành 5 phút:** Chọn 1 quy trình và viết ra các bước cụ thể.`,
  },
  {
    slug: 'tri-thuc-chua-tai-lieu-hoa-thi-chua-phai-tai-san',
    title: 'Bài 292. Tri thức chưa tài liệu hóa thì chưa phải tài sản',
    nameVi: 'Tri thức chưa tài liệu hóa thì chưa phải tài sản',
    category: 'Structure',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 292,
    excerpt: 'Nếu một người rời đi là cả nhóm mất phương hướng, hệ thống đó đang phụ thuộc quá mạnh vào trí nhớ cá nhân.',
    content: `## Tri thức chưa tài liệu hóa thì chưa phải tài sản

Nếu một người rời đi là cả nhóm mất phương hướng, hệ thống đó đang phụ thuộc quá mạnh vào trí nhớ cá nhân. Documentation giúp giữ ngữ cảnh, quy trình và kiến thức tập thể ở một nơi chung. Trong hệ sinh thái trading, điều này áp dụng cho playbook, KPI, onboarding khách, rule cộng đồng, template nội dung và cả post-mortem sau sự cố.

**Thực hành 4 phút:** Liệt kê 3 thứ chỉ "bạn biết" mà cần viết ra.`,
  },
  {
    slug: 'team-manh-can-muc-tieu-tin-hieu-va-thuoc-do',
    title: 'Bài 293. Team mạnh cần mục tiêu, tín hiệu và thước đo',
    nameVi: 'Team mạnh cần mục tiêu, tín hiệu và thước đo',
    category: 'Structure',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 293,
    excerpt: 'Không nên quản lý team bằng khẩu hiệu kiểu "cố gắng hơn". Xác định rõ goals, signals và measures để tất cả cùng hiểu thành công trông như thế nào.',
    content: `## Team mạnh cần mục tiêu, tín hiệu và thước đo

Không nên quản lý team bằng khẩu hiệu kiểu "cố gắng hơn". Xác định rõ goals, signals và measures để tất cả cùng hiểu thành công trông như thế nào. Với một team trader/IB/content, mục tiêu phải gắn với outcome: tăng retention, giảm churn, tăng độ sạch quy trình, cải thiện chất lượng lead. Khi outcome rõ, vai trò từng người mới gắn được vào hệ thống.

**Thực hành 4 phút:** Viết 1 goal, 2 signals, 3 measures cho team/tuần tới.`,
  },
  {
    slug: 'tang-truong-dai-han-doi-hoi-nhip-van-hanh-co-dinh',
    title: 'Bài 294. Tăng trưởng dài hạn đòi hỏi nhịp vận hành cố định',
    nameVi: 'Tăng trưởng dài hạn đòi hỏi nhịp vận hành cố định',
    category: 'Structure',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 294,
    excerpt: 'Một hệ sinh thái nhỏ nhưng có nhịp ổn định thường mạnh hơn một hệ sinh thái lớn nhưng vận hành theo cảm hứng.',
    content: `## Tăng trưởng dài hạn đòi hỏi nhịp vận hành cố định

Một hệ sinh thái nhỏ nhưng có nhịp ổn định thường mạnh hơn một hệ sinh thái lớn nhưng vận hành theo cảm hứng. Nhịp ở đây gồm lịch review, lịch dashboard, lịch họp team, lịch cập nhật tài liệu, lịch chăm sóc khách hàng và lịch đánh giá nội dung. Không có nhịp, mọi thứ sẽ phụ thuộc vào năng lượng ngắn hạn của người đứng đầu. Và đó không phải nền để scale.

**Thực hành 5 phút:** Thiết lập 3 lịch định kỳ quan trọng nhất cho hệ thống.`,
  },
  {
    slug: 'he-thong-muon-lon-phai-co-owner-ro',
    title: 'Bài 295. Hệ thống muốn lớn phải có owner rõ',
    nameVi: 'Hệ thống muốn lớn phải có owner rõ',
    category: 'Structure',
    difficulty: 'Intermediate',
    readingTime: 3,
    lessonNumber: 295,
    excerpt: 'Một lỗi rất thường gặp là "cả team cùng chịu trách nhiệm". Nghe có vẻ tích cực, nhưng thực tế thường dẫn tới không ai thật sự sở hữu đầu việc.',
    content: `## Hệ thống muốn lớn phải có owner rõ

Một lỗi rất thường gặp là "cả team cùng chịu trách nhiệm". Nghe có vẻ tích cực, nhưng thực tế thường dẫn tới không ai thật sự sở hữu đầu việc. Hệ thống bài bản cần owner cho từng trục: trading review, client ops, content calendar, dashboard, documentation, community moderation. Quyền sở hữu rõ là điều kiện để accountability tồn tại.

**Thực hành 3 phút:** Gán owner cho 3 trục chính của hệ thống hiện tại.`,
  },
  {
    slug: 'he-sinh-thai-manh-duoc-xay-tu-cac-module-ro-rang',
    title: 'Bài 296. Hệ sinh thái mạnh được xây từ các module rõ ràng',
    nameVi: 'Hệ sinh thái mạnh được xây từ các module rõ ràng',
    category: 'Structure',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 296,
    excerpt: 'Nếu mọi thứ dính chặt vào nhau, chỉ cần một lỗi nhỏ là toàn bộ hệ thống bị kéo theo.',
    content: `## Hệ sinh thái mạnh được xây từ các module rõ ràng

Nếu mọi thứ dính chặt vào nhau, chỉ cần một lỗi nhỏ là toàn bộ hệ thống bị kéo theo. Cách làm trưởng thành hơn là modularize: trading system, content system, client ops, community, reporting, documentation. Mỗi module có KPI, owner, tài liệu và điểm giao tiếp rõ. Đây là tư duy rất hệ thống và rất phù hợp nếu bạn muốn từ một cá nhân đi lên thành tổ chức nhỏ.

**Thực hành 5 phút:** Phân chia hệ thống hiện tại thành các module rõ ràng.`,
  },
  {
    slug: 'team-chi-scale-duoc-khi-ngon-ngu-lam-viec-duoc-chuan-hoa',
    title: 'Bài 297. Team chỉ scale được khi ngôn ngữ làm việc được chuẩn hóa',
    nameVi: 'Team chỉ scale được khi ngôn ngữ làm việc được chuẩn hóa',
    category: 'Structure',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 297,
    excerpt: 'Một hệ sinh thái muốn đi xa phải có từ điển nội bộ: setup là gì, lead qualified là gì, retention là gì.',
    content: `## Team chỉ scale được khi ngôn ngữ làm việc được chuẩn hóa

Một hệ sinh thái muốn đi xa phải có từ điển nội bộ: setup là gì, lead qualified là gì, retention là gì, clean execution là gì, incident là gì. Khi ngôn ngữ chưa chuẩn hóa, mọi dashboard đều dễ hiểu lệch và mọi cuộc họp đều mất nhiều thời gian giải thích lại từ đầu. Standardization nghe truyền thống, nhưng đó là nền của tăng trưởng bền.

**Thực hành 4 phút:** Viết định nghĩa cho 5 thuật ngữ hay bị hiểu lệch trong team.`,
  },
  {
    slug: 'documentation-khong-phai-viec-hanh-chinh-ma-la-don-bay-tang-truong',
    title: 'Bài 298. Documentation không phải việc hành chính, mà là đòn bẩy tăng trưởng',
    nameVi: 'Documentation không phải việc hành chính, mà là đòn bẩy tăng trưởng',
    category: 'Structure',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 298,
    excerpt: 'Nhiều người xem tài liệu nội bộ là việc tốn thời gian. Thực ra, tài liệu hóa tốt giúp giảm phụ thuộc cá nhân, tăng tốc onboarding, giảm lỗi lặp.',
    content: `## Documentation không phải việc hành chính, mà là đòn bẩy tăng trưởng

Nhiều người xem tài liệu nội bộ là việc tốn thời gian. Thực ra, tài liệu hóa tốt giúp giảm phụ thuộc cá nhân, tăng tốc onboarding, giảm lỗi lặp, và làm cho việc review chiến lược chính xác hơn. Documentation là công cụ để team "stay on the same page" và giữ kiến thức không bị thất thoát. Trong vận hành dài hạn, đó là đòn bẩy thật chứ không phải phần phụ.

**Thực hành 4 phút:** Chọn 1 quy trình và cải thiện tài liệu để người mới có thể tự làm.`,
  },
  {
    slug: 'muon-phat-trien-dai-han-phai-tach-tang-truong-nong-khoi-tang-truong-co-nen',
    title: 'Bài 299. Muốn phát triển dài hạn, phải tách tăng trưởng nóng khỏi tăng trưởng có nền',
    nameVi: 'Muốn phát triển dài hạn, phải tách tăng trưởng nóng khỏi tăng trưởng có nền',
    category: 'Structure',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 299,
    excerpt: 'Lead tăng, cộng đồng lớn hơn, nội dung có view hơn — tất cả đều tốt, nhưng không tự động đồng nghĩa với tăng trưởng bền.',
    content: `## Muốn phát triển dài hạn, phải tách tăng trưởng nóng khỏi tăng trưởng có nền

Lead tăng, cộng đồng lớn hơn, nội dung có view hơn — tất cả đều tốt, nhưng không tự động đồng nghĩa với tăng trưởng bền. Tăng trưởng có nền là khi tài liệu được cập nhật, KPI được theo dõi, owner rõ, retention giữ được, và quy trình không sụp khi người đứng đầu bận. Đây mới là tiêu chuẩn của một hệ sinh thái có thể tiếp tục mở rộng mà không tự bào mòn.

**Thực hành 5 phút:** Đánh giá: 80% tăng trưởng gần đây đến từ nền hay từ nóng?`,
  },
  {
    slug: 'dich-den-khong-phai-la-ban-hon-ma-la-he-thong-tu-van-hanh-tot-hon',
    title: 'Bài 300. Đích đến không phải là bận hơn, mà là hệ thống tự vận hành tốt hơn',
    nameVi: 'Đích đến không phải là bận hơn, mà là hệ thống tự vận hành tốt hơn',
    category: 'Structure',
    difficulty: 'Advanced',
    readingTime: 3,
    lessonNumber: 300,
    excerpt: 'Nhiều người tăng trưởng bằng cách tự ôm thêm việc. Đó không phải scale; đó là phình tải trọng cá nhân.',
    content: `## Đích đến không phải là bận hơn, mà là hệ thống tự vận hành tốt hơn

Nhiều người tăng trưởng bằng cách tự ôm thêm việc. Đó không phải scale; đó là phình tải trọng cá nhân. Hệ thống trưởng thành phải khiến bạn bớt phụ thuộc vào trí nhớ, bớt họp lại những thứ cũ, bớt chữa cháy, và dành nhiều thời gian hơn cho quyết định chiến lược. Khi quy trình, tài liệu, KPI và owner đã vào nếp, bạn mới thật sự bắt đầu xây được tài sản dài hạn.

**Thực hành 5 phút:** Liệt kê 3 việc bạn đang ôm mà nên giao cho hệ thống/quy trình.`,
  },
]

export const CATEGORIES: ArticleCategory[] = ['Psychology', 'Risk', 'Charts', 'Structure', 'Discipline', 'Journal', 'Operations', 'Systems']

export const CATEGORY_LABELS: Record<ArticleCategory, string> = {
  Psychology: '🧠 Tâm lý',
  Risk: '🛡️ Risk',
  Charts: '📊 Charts',
  Structure: '🏗️ Cấu trúc',
  Discipline: '📏 Kỷ luật',
  Journal: '📓 Nhật ký',
  Operations: '⚙️ Vận hành',
  Systems: '🔧 Hệ thống',
}

export const DIFFICULTY_COLORS: Record<DifficultyLevel, string> = {
  Beginner: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  Intermediate: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  Advanced: 'text-rose-400 bg-rose-400/10 border-rose-400/20',
}

// ── Daily Headline Feature ─────────────────────────────────────────────────────
const DAILY_LESSON_KEY = 'vf_daily_lesson'
const DAILY_LESSON_DATE_KEY = 'vf_daily_lesson_date'

export interface DailyLesson {
  article: Article
  dayNumber: number // 1-50 based on date
}

/**
 * Get today's daily lesson based on the current date.
 * Returns a deterministic lesson (same day = same lesson) from the 50 lessons.
 * Cycles through all 50 lessons based on day of year modulo 50.
 */
export function getTodaysDailyLesson(): DailyLesson {
  const now = new Date()
  const startOfYear = new Date(now.getFullYear(), 0, 1)
  const dayOfYear = Math.floor((now.getTime() - startOfYear.getTime()) / (24 * 60 * 60 * 1000)) + 1
  const lessonIndex = ((dayOfYear - 1) % ARTICLES.length)
  const article = ARTICLES[lessonIndex]!
  
  return {
    article,
    dayNumber: lessonIndex + 1,
  }
}

/**
 * Get a truly random lesson (for "Discover" feature)
 */
export function getRandomLesson(): Article {
  const index = Math.floor(Math.random() * ARTICLES.length)
  return ARTICLES[index]!
}

/**
 * Get lessons by difficulty level
 */
export function getLessonsByDifficulty(level: DifficultyLevel): Article[] {
  return ARTICLES.filter(a => a.difficulty === level)
}

/**
 * Mark a lesson as read (localStorage persistence)
 */
export function markLessonAsRead(slug: string): boolean {
  try {
    const readLessons = JSON.parse(localStorage.getItem('vf_read_lessons') || '[]') as string[]
    if (!readLessons.includes(slug)) {
      // Check daily XP cap (3 reads per day)
      const today = new Date().toISOString().slice(0, 10)
      const dailyReads = readLessons.filter(s => s.startsWith(`${today}:`)).length
      if (dailyReads >= 3) return false // Cap reached, still mark as read but no XP
      
      readLessons.push(slug)
      // Track daily reads for XP cap
      const dailyKey = `vf_daily_reads_${today}`
      const todayCount = parseInt(localStorage.getItem(dailyKey) || '0')
      localStorage.setItem(dailyKey, String(todayCount + 1))
      
      localStorage.setItem('vf_read_lessons', JSON.stringify(readLessons))
      return true // XP awarded
    }
    return false // Already read
  } catch {
    return false
  }
}

/**
 * Check if a lesson has been read
 */
export function isLessonRead(slug: string): boolean {
  try {
    const readLessons = JSON.parse(localStorage.getItem('vf_read_lessons') || '[]') as string[]
    return readLessons.includes(slug)
  } catch {
    return false
  }
}

/**
 * Get progress stats
 */
export function getLearningProgress(): { total: number; read: number; percentage: number } {
  try {
    const readLessons = JSON.parse(localStorage.getItem('vf_read_lessons') || '[]') as string[]
    return {
      total: ARTICLES.length,
      read: readLessons.length,
      percentage: Math.round((readLessons.length / ARTICLES.length) * 100),
    }
  } catch {
    return { total: ARTICLES.length, read: 0, percentage: 0 }
  }
}
