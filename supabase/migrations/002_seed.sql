-- VFPilot v2 Seed Data
-- Run after 001_schema.sql

-- ============================================
-- SITE SETTINGS DEFAULTS
-- ============================================

INSERT INTO site_settings (key, value) VALUES
('app_name', '"VFPilot"'),
('maintenance_mode', 'false'),
('predictions_deadline_utc', '"08:00"'),
('predictions_resolve_time_utc', '"00:05"'),
('default_xp_journal', '20'),
('default_xp_daily_review', '30'),
('default_xp_habit', '5'),
('default_xp_game_min', '5'),
('default_xp_game_max', '10'),
('default_xp_prediction_1st', '80'),
('default_xp_prediction_2nd', '60'),
('default_xp_prediction_3rd', '40'),
('default_xp_prediction_4th', '20'),
('default_xp_prediction_5th', '10'),
('daily_game_xp_cap', '30'),
('version', '"2.0.0"');

-- ============================================
-- LEARNING ARTICLES (10 articles)
-- ============================================

INSERT INTO learning_articles (title, slug, content, category, difficulty, reading_time, display_order, is_published) VALUES
-- Psychology (3)
('Tâm lý FOMO: Vì sao trader hay mua đỉnh bán đáy?', 'fomo-psychology', 
'# Tâm lý FOMO

FOMO (Fear Of Missing Out) là nỗi sợ bỏ lỡ cơ hội...

## Dấu hiệu nhận biết
- Vào lệnh vội vàng khi thấy giá chạy mạnh
- Không có kế hoạch giao dịch rõ ràng
- Đặt lệnh lớn hơn bình thường

## Cách khắc phục
1. Tuân thủ quy tắc 24h - đợi 24 giờ trước khi vào lệnh FOMO
2. Viết journal trước khi giao dịch
3. Đặt giới hạn số lệnh mỗi ngày', 
'psychology', 'beginner', 5, 1, 1),

('Quản lý cảm xúc khi thua lỗ liên tiếp', 'emotions-after-loss', 
'# Xử lý Drawdown

Chuỗi thua lỗ là điều bình thường trong trading...

## Quy tắc 3R
- Reduce: Giảm size khi thua 2 lệnh liên tiếp
- Rest: Nghỉ 1 ngày sau 3 lệnh thua
- Review: Xem lại journal trước khi trade tiếp', 
'psychology', 'intermediate', 7, 2, 1),

('Tự tin vs Tự mãn: Ranh giới mong manh', 'confidence-trap', 
'# Hiệu ứng Overconfidence

Khi thắng liên tiếp, trader dễ rơi vào bẫy tự mãn...

## Dấu hiệu cảnh báo
- Tăng position size đột ngột
- Bỏ qua stop loss
- Không viết journal vì "cảm thấy" không cần', 
'psychology', 'advanced', 6, 3, 1),

-- Risk Management (3)
('Position Sizing cơ bản: Không bao giờ risk quá 2%', 'position-sizing-basics', 
'# Quy tắc 2%

Risk 2% mỗi lệnh là nguyên tắc vàng...

## Công thức
Position Size = (Account Balance × Risk%) / (Entry - SL)

## Ví dụ
- Balance: $10,000
- Risk: 2% = $200
- Entry: 1.0850, SL: 1.0800 (50 pips)
- Position = $200 / 0.0050 = 0.04 lot', 
'risk', 'beginner', 4, 4, 1),

('Risk/Reward Ratio: Tìm lợi thế toán học', 'risk-reward-ratio', 
'# R:R Analysis

Lợi thế trong trading đến từ expected value dương...

## Công thức Expected Value
EV = (Win% × Avg Win) - (Loss% × Avg Loss)

## Tối thiểu cần có
- R:R tối thiểu 1:1.5
- Win rate tối thiểu 40% với R:R 1:2', 
'risk', 'intermediate', 8, 5, 1),

('Correlation Risk: Khi tất cả cùng di chuyển', 'correlation-risk', 
'# Hiểu về Correlation

Mở nhiều lệnh EURUSD và GBPUSD = 1 lệnh to...

## Correlation cao (>0.8)
- EURUSD - GBPUSD
- XAUUSD - XAGUSD
- SPX500 - NAS100

## Quy tắc
Tổng risk khi tương quan cao không được vượt quá 4%', 
'risk', 'advanced', 10, 6, 1),

-- Charts (2)
('Support & Resistance: Vùng giá quan trọng', 'support-resistance', 
'# S/R Basics

Support và resistance là nền tảng của phân tích kỹ thuật...

## Xác định S/R mạnh
- Nhiều lần test
- Khung thời gian cao (4H, Daily)
- Kết hợp với volume cao

## False Breakout
Đợi retest sau breakout để xác nhận.', 
'charts', 'beginner', 6, 7, 1),

('Cấu trúc thị trường: Trend, Range, Breakout', 'market-structure', 
'# 3 Trạng thái thị trường

Thị trường chỉ có 3 trạng thái: trend lên, trend xuống, sideway...

## Cách trade mỗi trạng thái
- Trend: Theo trend, buy pullbacks
- Range: Buy support, sell resistance
- Breakout: Đợi retest hoặc momentum', 
'charts', 'intermediate', 8, 8, 1),

-- Structure (1)
('Xây dựng quy trình giao dịch cá nhân', 'trading-routine', 
'# Trading Routine

Một trader chuyên nghiệp có routine rõ ràng...

## Pre-market (30 phút trước phiên)
1. Xem economic calendar
2. Phân tích S/R chính
3. Xác định setup ưu tiên

## During market
1. Chờ setup, không ép lệnh
2. Journal trước khi vào
3. Tuân thủ SL/TP

## Post-market
1. Review tất cả lệnh
2. Cập nhật journal
3. Chuẩn bị cho ngày mai', 
'structure', 'intermediate', 7, 9, 1),

-- Discipline (1)
('Kỷ luật: Yếu tố quyết định thành công', 'discipline-trading', 
'# Trading Discipline

Kỷ luật là yếu tố #1 phân biệt winner và loser...

## 5 Quy tắc vàng
1. Không trade khi mệt/cáu
2. Tuân thủ 100% kế hoạch
3. Dừng sau 2 lệnh thua
4. Không xem lệnh đã đóng
5. Viết journal mỗi ngày', 
'discipline', 'beginner', 5, 10, 1);

-- ============================================
-- IB PROGRAMS (Sample)
-- ============================================

INSERT INTO ib_programs (id, broker_name, slug, description, base_referral_url, commission_type, is_active, display_order) VALUES
('broker-001', 'Exness', 'exness', 'Spread thấp, execution nhanh', 'https://exness.com/?ref=vf', 'revenue_share', 1, 1),
('broker-002', 'IC Markets', 'ic-markets', 'Raw spread từ 0.0 pip', 'https://icmarkets.com/?ref=vf', 'cpa', 1, 2),
('broker-003', 'MTrading', 'MTrading', 'Đòn bẩy cao, nạp rút nhanh', 'https://mtrading.com/?ref=vf', 'hybrid', 1, 3);

-- ============================================
-- IB TIERS (Level-gated)
-- ============================================

INSERT INTO ib_tiers (id, program_id, tier_name, min_level, commission_rate, referral_url, benefits, display_order) VALUES
('tier-001', 'broker-001', 'Bronze', 1, '20% rev share', 'https://exness.com/?ref=vf&tier=bronze', '["Hỗ trợ cơ bản", "EA giới thiệu"]', 1),
('tier-002', 'broker-001', 'Silver', 3, '25% rev share', 'https://exness.com/?ref=vf&tier=silver', '["Hỗ trợ ưu tiên", "Webinar hàng tháng", "Tín hiệu miễn phí"]', 2),
('tier-003', 'broker-001', 'Gold', 5, '30% rev share', 'https://exness.com/?ref=vf&tier=gold', '["Quản lý account riêng", "Bonus nạp đầu", "EA Pro miễn phí"]', 3),
('tier-004', 'broker-002', 'Starter', 1, '$4 CPA', 'https://icmarkets.com/?ref=vf&tier=starter', '["Spread từ 0.0 pip"]', 1),
('tier-005', 'broker-002', 'Pro', 4, '$6 CPA', 'https://icmarkets.com/?ref=vf&tier=pro', '["Spread từ 0.0 pip", "Hỗ trợ 24/7"]', 2);

-- ============================================
-- REWARDS (Sample)
-- ============================================

INSERT INTO rewards (id, name, description, reward_type, value, source, unlock_condition, is_active) VALUES
('reward-001', 'EA Alpha License', 'Expert Advisor giao dịch tự động phiên Âu', 'ea_license', '{"ea_id": "alpha-v2", "duration_days": 30}', 'journal', '{"type": "level", "min_level": 3}', 1),
('reward-002', '50K VND Bonus', 'Tiền thưởng nạp đầu tại MTrading', 'broker_bonus', '{"amount": 50000, "currency": "VND", "min_deposit": 100}', 'journal', '{"type": "level", "min_level": 2}', 1),
('reward-003', 'VFPilot Pro 1 tháng', 'Truy cập tính năng nâng cao', 'vfpilot_pro', '{"duration_days": 30}', 'both', '{"type": "level", "min_level": 5}', 1),
('reward-004', 'Top Predictor Badge', 'Danh hiệu nhà tiên tri thị trường', 'badge', '{"badge_id": "top_predictor"}', 'arcade', '{"type": "leaderboard", "position": 1, "board": "predictions"}', 1),
('reward-005', 'Game Master Badge', 'Thống trị arcade', 'badge', '{"badge_id": "game_master"}', 'arcade', '{"type": "leaderboard", "position": 1, "board": "games"}', 1);

-- ============================================
-- REWARD SCHEDULES
-- ============================================

INSERT INTO reward_schedules (id, reward_id, frequency, target, board, is_active) VALUES
('sched-001', 'reward-004', 'daily', 'top_1', 'predictions', 1),
('sched-002', 'reward-005', 'weekly', 'top_3', 'games', 1),
('sched-003', 'reward-002', 'monthly', 'top_10', 'overall', 1);
