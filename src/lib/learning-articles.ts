// ── Learning Articles — 50 Microlearning Lessons ─────────────────────────────

export type ArticleCategory = 'Psychology' | 'Risk' | 'Charts' | 'Structure' | 'Discipline'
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
]

export const CATEGORIES: ArticleCategory[] = ['Psychology', 'Risk', 'Charts', 'Structure', 'Discipline']

export const CATEGORY_LABELS: Record<ArticleCategory, string> = {
  Psychology: '🧠 Tâm lý',
  Risk: '🛡️ Risk',
  Charts: '📊 Charts',
  Structure: '🏗️ Cấu trúc',
  Discipline: '📏 Kỷ luật',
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
export function markLessonAsRead(slug: string): void {
  try {
    const readLessons = JSON.parse(localStorage.getItem('vf_read_lessons') || '[]') as string[]
    if (!readLessons.includes(slug)) {
      readLessons.push(slug)
      localStorage.setItem('vf_read_lessons', JSON.stringify(readLessons))
    }
  } catch {}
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
