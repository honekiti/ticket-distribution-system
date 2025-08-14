-- 承認システムのためのカラム追加マイグレーション

-- approval_status カラムを追加
ALTER TABLE distributions 
ADD COLUMN IF NOT EXISTS approval_status TEXT NOT NULL DEFAULT 'pending' 
CHECK (approval_status IN ('pending', 'approved', 'rejected'));

-- approved_by カラムを追加
ALTER TABLE distributions 
ADD COLUMN IF NOT EXISTS approved_by TEXT;

-- approved_at カラムを追加
ALTER TABLE distributions 
ADD COLUMN IF NOT EXISTS approved_at TIMESTAMP WITH TIME ZONE;

-- unit_price のデフォルト値を8500円に更新
ALTER TABLE distributions 
ALTER COLUMN unit_price SET DEFAULT 8500;

-- settings テーブルの unit_price も8500円に更新
UPDATE settings SET unit_price = 8500 WHERE unit_price = 5000;
ALTER TABLE settings 
ALTER COLUMN unit_price SET DEFAULT 8500;

-- 承認ステータス用のインデックスを追加
CREATE INDEX IF NOT EXISTS idx_distributions_approval_status ON distributions(approval_status);

-- 既存のデータを 'approved' ステータスに設定（後方互換性のため）
UPDATE distributions 
SET approval_status = 'approved' 
WHERE approval_status = 'pending';