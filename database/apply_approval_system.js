// 承認システムを適用するスクリプト
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://rvbmfjyuvmgqvshzuzcm.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ2Ym1manl1dm1ncXZzaHp1emNtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUwOTAyODYsImV4cCI6MjA3MDY2NjI4Nn0.w82hTb99_7J5LYnXe_qyLLfuJtV5a_SoBwA8JZKUbnQ';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

console.log('=== 承認システム適用開始 ===');

// 手動でSupabaseのSQL Editorで実行する必要があるSQLを出力
console.log(`
以下のSQLをSupabaseのSQL Editorで実行してください：

-- 1. approval_statusカラムを追加
ALTER TABLE distributions 
ADD COLUMN IF NOT EXISTS approval_status TEXT NOT NULL DEFAULT 'pending' 
CHECK (approval_status IN ('pending', 'approved', 'rejected'));

-- 2. approved_byカラムを追加
ALTER TABLE distributions 
ADD COLUMN IF NOT EXISTS approved_by TEXT;

-- 3. approved_atカラムを追加
ALTER TABLE distributions 
ADD COLUMN IF NOT EXISTS approved_at TIMESTAMP WITH TIME ZONE;

-- 4. インデックスを追加
CREATE INDEX IF NOT EXISTS idx_distributions_approval_status 
ON distributions(approval_status);

-- 5. 既存データを承認済みに設定
UPDATE distributions 
SET approval_status = 'approved' 
WHERE approval_status IS NULL OR approval_status = 'pending';
`);

// テーブル構造を確認
try {
  const { data, error } = await supabase
    .from('distributions')
    .select('*')
    .limit(1);

  if (data && data.length > 0) {
    console.log('現在のテーブル構造（カラム名）:', Object.keys(data[0]));
  }

  if (error) {
    console.error('テーブル確認エラー:', error);
  }
} catch (err) {
  console.error('❌ エラー:', err);
}

console.log('=== 承認システム適用終了 ===');