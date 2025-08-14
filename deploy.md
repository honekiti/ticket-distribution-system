# チケット配布システム - デプロイガイド

## Vercelでの公開手順

### 1. Vercelアカウント作成
- [Vercel](https://vercel.com)にアクセス
- GitHubアカウントで「Continue with GitHub」を選択
- アカウント作成を完了

### 2. 手動デプロイ
```bash
# Vercelにログイン
npx vercel login

# プロジェクトをデプロイ
npx vercel

# 本番環境にデプロイ
npx vercel --prod
```

### 3. 環境変数設定
Vercelダッシュボードで以下の環境変数を設定：

- `REACT_APP_SUPABASE_URL`: `https://rvbmfjyuvmgqvshzuzcm.supabase.co`
- `REACT_APP_SUPABASE_ANON_KEY`: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

### 4. 自動デプロイ（推奨）
1. GitHubにリポジトリを作成
2. コードをpush
3. Vercelダッシュボードでリポジトリを連携
4. 自動ビルド・デプロイが設定完了

## 他の選択肢

### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

### Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

## セキュリティ注意事項
- `.env.local`ファイルは絶対にGitHubにpushしないでください
- 環境変数は各デプロイ環境で個別に設定してください
- Supabaseの本番環境用キーを使用してください

## デプロイ後の確認事項
1. アプリケーションが正常に動作することを確認
2. Supabaseデータベースへの接続を確認
3. モバイル表示の確認
4. 全機能のテスト（配布、承認、履歴など）