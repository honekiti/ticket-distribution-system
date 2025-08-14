-- チケット配布管理システム データベーススキーマ

-- 配布者テーブル
CREATE TABLE distributors (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE,
  max_distribution_limit INTEGER DEFAULT 100,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 配布履歴テーブル
CREATE TABLE distributions (
  id BIGSERIAL PRIMARY KEY,
  distributor_id BIGINT NOT NULL REFERENCES distributors(id),
  recipient_name TEXT NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity BETWEEN 1 AND 4),
  category TEXT NOT NULL CHECK (category IN ('招待', 'プレス', 'スタッフ', '協賛企業', 'その他')),
  reason TEXT,
  unit_price INTEGER NOT NULL DEFAULT 8500,
  total_amount INTEGER NOT NULL,
  approval_status TEXT NOT NULL DEFAULT 'pending' CHECK (approval_status IN ('pending', 'approved', 'rejected')),
  approved_by TEXT,
  approved_at TIMESTAMP WITH TIME ZONE,
  distributed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 設定テーブル
CREATE TABLE settings (
  id BIGSERIAL PRIMARY KEY,
  total_tickets INTEGER NOT NULL DEFAULT 500,
  unit_price INTEGER NOT NULL DEFAULT 8500,
  max_per_person INTEGER NOT NULL DEFAULT 4,
  max_per_distributor INTEGER NOT NULL DEFAULT 100,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 初期設定データ
INSERT INTO settings (total_tickets, unit_price, max_per_person, max_per_distributor)
VALUES (500, 8500, 4, 100);

-- インデックス
CREATE INDEX idx_distributions_distributor_id ON distributions(distributor_id);
CREATE INDEX idx_distributions_created_at ON distributions(created_at);
CREATE INDEX idx_distributions_category ON distributions(category);
CREATE INDEX idx_distributions_approval_status ON distributions(approval_status);

-- ビュー：配布統計
CREATE VIEW distribution_stats AS
SELECT 
  d.id,
  d.name,
  d.email,
  COALESCE(SUM(dist.quantity), 0) as total_distributed,
  COALESCE(SUM(dist.total_amount), 0) as total_amount,
  COUNT(dist.id) as distribution_count
FROM distributors d
LEFT JOIN distributions dist ON d.id = dist.distributor_id
GROUP BY d.id, d.name, d.email;

-- ビュー：全体統計
CREATE VIEW overall_stats AS
SELECT 
  s.total_tickets,
  COALESCE(SUM(d.quantity), 0) as distributed_tickets,
  (s.total_tickets - COALESCE(SUM(d.quantity), 0)) as remaining_tickets,
  ROUND((COALESCE(SUM(d.quantity), 0)::DECIMAL / s.total_tickets * 100), 2) as distribution_percentage,
  COALESCE(SUM(d.total_amount), 0) as total_revenue
FROM settings s
CROSS JOIN distributions d
GROUP BY s.total_tickets;

-- RLSポリシー（認証機能実装後に有効化）
-- ALTER TABLE distributors ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE distributions ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE settings ENABLE ROW LEVEL SECURITY;