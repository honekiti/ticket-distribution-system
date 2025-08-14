# チケット配布管理システム

イベント運営において、運営側が個人的に配布するチケットを管理するためのWebアプリケーションです。

## 機能概要

- **配布記録管理**: チケットの配布先、枚数、カテゴリの記録
- **配布状況可視化**: ダッシュボードでリアルタイムの配布状況を表示
- **配布者管理**: 配布権限を持つユーザーの登録・管理
- **履歴検索**: 過去の配布履歴の検索・フィルタリング
- **会計対応**: 配布記録の金額計算と集計
- **スマートフォン対応**: モバイル端末での利用に最適化

## 技術仕様

- **フロントエンド**: React 19 + TypeScript
- **UI**: Tailwind CSS
- **バックエンド**: Supabase
- **データベース**: PostgreSQL
- **認証**: Supabase Auth
- **ルーティング**: React Router v6

## セットアップ手順

### 1. 環境構築

```bash
# 依存関係のインストール
npm install

# 環境変数の設定
cp .env.local.example .env.local
```

### 2. Supabaseプロジェクトの設定

1. [Supabase](https://supabase.com)でプロジェクトを作成
2. `.env.local`ファイルに以下の環境変数を設定：

```bash
REACT_APP_SUPABASE_URL=your-supabase-url
REACT_APP_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 3. データベースの初期化

Supabaseのダッシュボードで`database/schema.sql`の内容を実行してテーブルを作成します。

### 4. アプリケーションの起動

```bash
npm start
```

ブラウザで `http://localhost:3000` にアクセスします。

## データベース設計

### 配布者テーブル (distributors)
| カラム名 | データ型 | 制約 | 説明 |
|---------|---------|------|------|
| id | BIGSERIAL | PRIMARY KEY | 配布者ID |
| name | TEXT | NOT NULL | 配布者名 |
| email | TEXT | UNIQUE | メールアドレス |
| max_distribution_limit | INTEGER | DEFAULT 100 | 最大配布枚数 |

### 配布履歴テーブル (distributions)
| カラム名 | データ型 | 制約 | 説明 |
|---------|---------|------|------|
| id | BIGSERIAL | PRIMARY KEY | 配布記録ID |
| distributor_id | BIGINT | FOREIGN KEY | 配布者ID |
| recipient_name | TEXT | NOT NULL | 配布先氏名 |
| quantity | INTEGER | NOT NULL | 枚数 |
| category | TEXT | NOT NULL | カテゴリ |
| reason | TEXT | - | 配布理由 |
| unit_price | INTEGER | NOT NULL | 単価 |
| total_amount | INTEGER | NOT NULL | 総額 |

## 使用方法

### ログイン
- Supabaseの認証機能を使用
- 事前にユーザー登録が必要

### 配布者管理
1. 「配布者管理」ページで新規配布者を追加
2. 配布者名とメールアドレス（任意）を入力
3. 必要に応じて編集・削除が可能

### チケット配布
1. 「配布入力」ページで配布情報を入力
2. 配布者、配布先、枚数、カテゴリを選択
3. 配布理由（任意）を入力
4. 自動的に金額が計算される

### 統計確認
- ダッシュボードで配布状況をリアルタイム表示
- 進捗率、残り枚数、売上などを可視化
- 配布者別の統計も確認可能

### 履歴検索
- 「履歴」ページで過去の配布記録を検索
- 配布先名、配布者名による検索
- カテゴリ別のフィルタリング

## 制約事項

- 総チケット数: 500枚（固定）
- 単価: 5,000円（固定）
- 1回あたりの最大配布枚数: 4枚
- 配布者あたりの最大配布枚数: 100枚

## セキュリティ

- Supabase認証による安全なログイン
- HTTPS通信による暗号化
- Row Level Security（RLS）による適切なアクセス制御

## 開発コマンド

### `npm start`

開発モードでアプリケーションを起動します。
[http://localhost:3000](http://localhost:3000) でアクセスできます。

### `npm test`

テストランナーを起動します。

### `npm run build`

本番用にアプリケーションをビルドします。

## ライセンス

MIT License
