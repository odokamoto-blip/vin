# 🍷 VIN — 家族で使うワイン学習帖

家族・親戚専用のワイン学習Webアプリです。
合言葉を知っている人だけがアクセスできます。

---

## ✨ 機能

- **QUIZ** — ブドウ品種・産地・テイスティング用語・ペアリングの4択クイズ
- **DUEL** — 2〜4人でリアルタイム対戦
- **LEÇON** — テイスティング手順、表現練習、グラスマナー、レストラン作法
- **図鑑** — 産地マップ（仏・伊・世界）、ブドウ12品種、用語、ペアリング
- **REC** — 写真からワインラベルを自動読み取り（Claude AI使用）

---

## 🚀 デプロイ手順（30〜45分）

### Step 1: Anthropic APIキーを取得

1. https://console.anthropic.com/ にアクセス
2. Googleアカウントで新規登録（または既存アカウントでログイン）
3. 上部メニューの「Settings」→「API Keys」へ
4. 「Create Key」ボタン→ 名前を「VIN-Family」などにして作成
5. **`sk-ant-api03-xxxxx...` のキーが表示されるのでコピー**（このページを閉じると二度と見られないので注意）
6. 「Plans & Billing」で **$5〜10のクレジット** をチャージしておく
   - 写真1枚読み取りで約 $0.005 程度。$5で約1000枚読める計算
   - 自動チャージは無効にしておくと安心

### Step 2: GitHubにリポジトリを作成

1. https://github.com/new で新しいリポジトリを作成（名前：`vin`、Private推奨）
2. ローカルにこのプロジェクトを置く（zipを解凍 or `git clone`）
3. ターミナルで：

```bash
cd vin
git init
git add .
git commit -m "Initial VIN app"
git branch -M main
git remote add origin https://github.com/あなたのユーザー名/vin.git
git push -u origin main
```

### Step 3: Vercelにデプロイ

1. https://vercel.com/new にアクセス
2. GitHubリポジトリ`vin`を選択 → 「Import」
3. 「Configure Project」画面で **Environment Variables** を2つ設定：

| Name | Value |
|---|---|
| `ANTHROPIC_API_KEY` | `sk-ant-api03-xxxx...`（Step 1で取得） |
| `VIN_PASSWORD` | `omoto-yamanashi`（家族の合言葉、好きに変更可） |

4. 「Deploy」ボタンを押す → 1〜2分待つ
5. `vin-xxxxx.vercel.app` の形でURLが発行される
6. 家族にURLと合言葉を共有！

### Step 4（オプション）: 独自ドメイン

- Vercelの Settings → Domains で、独自ドメインを追加可能
- 例：`vin.okamoto-family.com`、`okamoto-cave.com`

---

## 🔒 セキュリティについて

- 合言葉は環境変数（VIN_PASSWORD）で管理。コードには書かれていません
- APIキーもサーバー側だけにあり、ブラウザには絶対に送られません
- 各家族のデータ（テイスティング記録・クイズ成績）は、その人のブラウザ内（localStorage）に保存されます。サーバーには送信されません
- 合言葉を変えたい時は、Vercelの Settings → Environment Variables から更新→再デプロイ

---

## 🛠️ ローカルで動かす（開発用）

```bash
npm install
cp .env.local.example .env.local
# .env.local を編集してAPIキーと合言葉を入れる
npm run dev
# http://localhost:3000 でアクセス
```

---

## 📂 ファイル構成

```
vin/
├── pages/
│   ├── _app.js              # Next.js App component
│   ├── index.js             # 合言葉入力ゲート
│   └── api/
│       ├── auth.js          # 認証API
│       └── analyze-wine.js  # 写真解析API (Claude中継)
├── public/
│   └── app.html             # アプリ本体（HTML/CSS/JS）
├── package.json
├── next.config.js
├── .env.local.example       # 環境変数テンプレート
└── README.md
```

---

## 🍷 アプリの楽しみ方

1. **まずQUIZで腕試し** — 5問サクッと、解説付き
2. **DUELで対戦** — 家族3〜4人集まったら盛り上がる
3. **外でワイン飲んだらREC** — ラベル写真撮るだけで銘柄・産地・豆知識が自動入力
4. **LEÇONでマナー磨き** — レストランで恥をかかないように
5. **図鑑でじっくり** — 産地マップで地理感覚を養う

---

家族みんなで楽しいワインライフを 🍷
