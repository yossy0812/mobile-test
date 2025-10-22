# AI Start 2025 - Corporate Website

<div align="center">

![AI Start 2025](https://img.shields.io/badge/AI%20Start-2025-00d4ff?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-In%20Development-yellow?style=for-the-badge)
![Design](https://img.shields.io/badge/Design-orphe.io%20Inspired-7b2ff7?style=for-the-badge)

**至高のコーポレートWebサイト - AIビジネスの未来を体現するデザイン**

[📖 要件定義書](./REQUIREMENTS.md) | [🚀 デプロイ手順](./DEPLOY.md) | [🎨 デザインシステム](./DESIGN_SYSTEM.md)

</div>

---

## 🎯 プロジェクト概要

### コンセプト
**「ミニマリズム × 先進性」**

orphe.io風のモダンでミニマルなデザインを採用し、AI Start 2025の4つの事業領域を効果的に訴求する1ページ完結型のコーポレートサイト。

### 目標
- 👁 **First Impression**: 訪問者を3秒で惹きつける
- 💡 **Clear Message**: 事業内容を直感的に理解させる
- 🎨 **Visual Excellence**: 最高峰のビジュアルデザイン
- ⚡ **High Performance**: Lighthouse 90点以上
- 📱 **Mobile First**: 完璧なレスポンシブ対応

---

## 📋 目次

- [デザインコンセプト](#デザインコンセプト)
- [4つの事業領域](#4つの事業領域)
- [サイト構成](#サイト構成)
- [技術スタック](#技術スタック)
- [開発環境セットアップ](#開発環境セットアップ)
- [ディレクトリ構造](#ディレクトリ構造)
- [開発ガイドライン](#開発ガイドライン)
- [デプロイ](#デプロイ)

---

## 🎨 デザインコンセプト

### デザイン参考
**[orphe.io](https://orphe.io)** - テクノロジー企業の洗練されたデザイン

### デザインの3原則

#### 1. **ミニマリズム**
```
余白 > コンテンツ
シンプル > 複雑
本質 > 装飾
```
- 情報を最小限に絞り込み
- 大胆な余白の活用
- 不要な装飾を一切排除

#### 2. **ダークモード美学**
```
背景: 濃紺・黒系
テキスト: 純白・明るいグレー
アクセント: シアン・パープル・マゼンタ
```
- 高級感と先進性を演出
- 高コントラストで視認性確保
- 目に優しい暗めの基調

#### 3. **動的な体験**
```
スクロール → アニメーション
ホバー → インタラクション
視線 → 誘導
```
- スムーズなスクロールアニメーション
- マイクロインタラクション
- 視覚的なフィードバック

### カラーパレット

#### ベースカラー
```css
--color-bg-primary: #0a0a0f;      /* ダークネイビー */
--color-bg-secondary: #1a1a2e;    /* ミッドナイトブルー */
--color-bg-tertiary: #16213e;     /* ネイビーブルー */
```

#### アクセントカラー
```css
--color-accent-cyan: #00d4ff;     /* シアン */
--color-accent-purple: #7b2ff7;   /* パープル */
--color-accent-magenta: #ff006e;  /* マゼンタ */
--color-accent-green: #00ff88;    /* ネオングリーン */
```

#### テキストカラー
```css
--color-text-primary: #ffffff;    /* 白 */
--color-text-secondary: #a0a0b0;  /* ライトグレー */
--color-text-tertiary: #6a6a7a;   /* ミディアムグレー */
```

### タイポグラフィ

#### フォントファミリー
```css
--font-display: 'Inter', 'Noto Sans JP', sans-serif;
--font-body: 'Inter', 'Noto Sans JP', sans-serif;
--font-mono: 'Roboto Mono', monospace;
```

#### フォントサイズスケール
```
Hero Title:     clamp(48px, 8vw, 96px)
Section Title:  clamp(32px, 5vw, 64px)
Subtitle:       clamp(20px, 3vw, 32px)
Body Large:     20px
Body:           16px
Body Small:     14px
Caption:        12px
```

---

## 💼 4つの事業領域

### 1. 🧠 AIコンサルティング
**AI Consulting**

企業のAI導入戦略立案から実装まで、トータルでサポート

**提供価値**
- AI活用戦略の策定
- 業務プロセス分析とAI適用領域の特定
- ROI試算とビジネスケース作成
- PoC（概念実証）支援

**ターゲット**
- AI導入を検討している中堅〜大企業
- DX推進を加速させたい企業

---

### 2. ⚙️ AI開発・実装支援
**AI Development**

最新のAI技術を活用したシステム開発とカスタマイズ

**提供価値**
- カスタムAIモデル開発
- 機械学習パイプライン構築
- LLMファインチューニング
- MLOps環境構築

**技術スタック**
```
Languages:   Python, TypeScript
Frameworks:  TensorFlow, PyTorch, LangChain
APIs:        OpenAI, Claude, Gemini
Infra:       AWS, GCP, Azure
```

---

### 3. 📚 AI教育・研修
**AI Education**

企業のAI人材育成を支援する実践的研修プログラム

**提供価値**
- AI基礎研修（非エンジニア向け）
- 機械学習エンジニア育成プログラム
- プロンプトエンジニアリング講座
- 生成AI活用ワークショップ

**研修形式**
- オンライン / オフライン
- 集合研修 / 個別指導
- ハンズオン実習

---

### 4. 🚀 AI製品・ソリューション
**AI Products**

導入しやすい自社開発AIプロダクトとソリューション

**提供価値**
- AI搭載SaaSプロダクト
- 業界特化型AIソリューション
- ノーコードAIツール
- API提供

**主要プロダクト（想定）**
- AI Insight Dashboard - ビジネスデータのAI分析
- Smart Chat Builder - ノーコードチャットボット
- Doc AI Pro - 文書自動処理システム

---

## 🏗 サイト構成

### ページ構成
**1ページ完結型スクロールサイト**

```
┌─────────────────────────────────────┐
│  Header (固定ナビゲーション)         │
├─────────────────────────────────────┤
│  1. Hero Section                    │
│     - キャッチコピー                 │
│     - CTAボタン                      │
│     - スクロール誘導                 │
├─────────────────────────────────────┤
│  2. About Section                   │
│     - 企業理念                       │
│     - 3つの価値観                    │
│     - 統計データ                     │
├─────────────────────────────────────┤
│  3. Services Section                │
│     - AIコンサルティング             │
│     - AI開発・実装支援               │
│     - AI教育・研修                   │
│     - AI製品・ソリューション         │
├─────────────────────────────────────┤
│  4. Why Us Section                  │
│     - 5つの強み                      │
├─────────────────────────────────────┤
│  5. Case Studies Section            │
│     - 3〜4つの導入事例               │
│     - 業界・課題・成果               │
├─────────────────────────────────────┤
│  6. Team Section (オプション)        │
│     - チームメンバー紹介             │
├─────────────────────────────────────┤
│  7. Contact Section                 │
│     - お問い合わせフォーム           │
│     - 連絡先情報                     │
├─────────────────────────────────────┤
│  8. Footer                          │
│     - 会社情報                       │
│     - ナビゲーション                 │
│     - SNSリンク                      │
└─────────────────────────────────────┘
```

### 各セクションの特徴

#### Hero Section
- **目的**: 3秒で心を掴む
- **要素**: 大きなタイトル、サブコピー、CTAボタン
- **演出**: 動的グラデーション背景、パーティクル効果

#### Services Section
- **目的**: 4事業を一目で理解
- **レイアウト**: 2×2グリッドまたは1列
- **インタラクション**: ホバーで詳細表示、カードの浮き上がり

#### Contact Section
- **目的**: コンバージョン最大化
- **要素**: シンプルなフォーム、明確なCTA
- **機能**: リアルタイムバリデーション、送信フィードバック

---

## 🛠 技術スタック

### フロントエンド

#### コア技術
```
HTML5       - セマンティックマークアップ
CSS3        - モダンスタイリング（Grid, Flexbox, Custom Properties）
JavaScript  - ES6+ Vanilla JS
```

#### アニメーションライブラリ
```
GSAP                  - 高度なアニメーション制御
Intersection Observer - スクロール検知
AOS (オプション)      - シンプルなスクロールアニメーション
```

#### ユーティリティ
```
Font Awesome   - アイコン
Google Fonts   - Webフォント (Inter, Noto Sans JP)
```

### デプロイ環境
```
Host:    Xserver (静的ホスティング)
SSL:     Let's Encrypt (無料SSL証明書)
Domain:  ai-start-2025.com
```

### ビルド・開発ツール（オプション）
```
Vite        - 高速開発サーバー & ビルド
PostCSS     - CSS処理
Autoprefixer - ベンダープレフィックス自動付与
```

---

## 💻 開発環境セットアップ

### 必要要件

#### 必須
- Webブラウザ（Chrome, Firefox, Safari, Edge）
- テキストエディタ（VS Code推奨）

#### 推奨
- Node.js 18+ (開発サーバー用)
- Git (バージョン管理)

### クイックスタート

#### 1. リポジトリのクローン
```bash
git clone https://github.com/yossy0812/mobile-test.git
cd mobile-test
```

#### 2. ブラウザで開く（シンプル）
```bash
# HTMLファイルを直接開く
open index.html  # macOS
start index.html # Windows
xdg-open index.html # Linux
```

#### 3. ローカルサーバーで開く（推奨）

**Python 3を使用**
```bash
python3 -m http.server 8000
# http://localhost:8000 にアクセス
```

**Node.jsを使用**
```bash
npx http-server -p 8000
# http://localhost:8000 にアクセス
```

**VS Code Live Server**
1. VS Codeで `index.html` を開く
2. 右クリック → "Open with Live Server"
3. 自動的にブラウザで開く

---

## 📁 ディレクトリ構造

```
mobile-test/
│
├── index.html                 # メインHTMLファイル
├── README.md                  # このファイル
├── REQUIREMENTS.md            # 要件定義書
├── DEPLOY.md                  # デプロイ手順書
├── DESIGN_SYSTEM.md           # デザインシステム定義
│
├── css/
│   ├── main.css               # メインスタイルシート
│   ├── variables.css          # CSS変数（カラー、スペーシング等）
│   ├── typography.css         # タイポグラフィ
│   ├── components.css         # コンポーネントスタイル
│   ├── animations.css         # アニメーション定義
│   └── responsive.css         # レスポンシブ対応
│
├── js/
│   ├── main.js                # メインJavaScript
│   ├── animations.js          # アニメーション制御
│   ├── scroll.js              # スクロール処理
│   ├── form.js                # フォームバリデーション
│   └── utils.js               # ユーティリティ関数
│
├── assets/
│   ├── images/                # 画像ファイル
│   │   ├── hero/
│   │   ├── services/
│   │   ├── team/
│   │   └── og-image.jpg       # OGP画像
│   ├── icons/                 # アイコン
│   │   ├── favicon.svg
│   │   └── favicon.ico
│   └── fonts/                 # Webフォント（オプション）
│
├── .htaccess                  # Apache設定
├── robots.txt                 # クローラー制御
├── sitemap.xml                # サイトマップ
├── manifest.json              # PWA設定（オプション）
└── .gitignore                 # Git除外設定
```

---

## 📐 開発ガイドライン

### コーディング規約

#### HTML
```html
<!-- セマンティックなタグを使用 -->
<section class="services">
  <article class="service-card">
    <header>
      <h3>Service Title</h3>
    </header>
    <p>Description</p>
  </article>
</section>

<!-- BEM命名規則 -->
<div class="card">
  <div class="card__header">
    <h3 class="card__title">Title</h3>
  </div>
  <div class="card__body">
    <p class="card__text">Text</p>
  </div>
</div>
```

#### CSS
```css
/* CSS変数を活用 */
:root {
  --spacing-md: 16px;
  --color-primary: #00d4ff;
}

/* モバイルファースト */
.element {
  /* モバイルスタイル */
}

@media (min-width: 768px) {
  .element {
    /* タブレット以上 */
  }
}

/* クラス名はケバブケース */
.service-card { }
.service-card--featured { }
.service-card__title { }
```

#### JavaScript
```javascript
// モダンなES6+構文
const init = () => {
  const elements = document.querySelectorAll('.animate');
  elements.forEach(el => animateElement(el));
};

// コメントで意図を明確に
/**
 * スクロール位置に応じて要素をアニメーション
 * @param {HTMLElement} element - アニメーション対象の要素
 */
const animateElement = (element) => {
  // 実装
};
```

### パフォーマンス最適化

#### 画像
```
- WebP形式を優先使用
- 適切なサイズにリサイズ
- Lazy Loading実装
- 適切なalt属性
```

#### CSS
```
- Critical CSSの抽出
- 未使用CSSの削除
- ミニファイ
```

#### JavaScript
```
- 必要最小限のライブラリ
- 非同期読み込み
- defer / async属性の活用
```

---

## 🚀 デプロイ

### Xserverへのデプロイ手順

詳細は [DEPLOY.md](./DEPLOY.md) を参照

#### クイックガイド

1. **FTP接続**
```
ホスト: ftp.your-server.xserver.jp
ユーザー: your-username
パスワード: your-password
ポート: 21
```

2. **ファイルアップロード**
```
ローカル: mobile-test/
リモート: /your-domain/public_html/
```

3. **SSL設定**
- サーバーパネル > SSL設定
- 無料独自SSL追加
- 1時間待機

4. **動作確認**
```
https://ai-start-2025.com/
```

### その他のデプロイ先（オプション）

#### Netlify
```bash
# Netlify CLIでデプロイ
npm install -g netlify-cli
netlify deploy --prod
```

#### Vercel
```bash
# Vercel CLIでデプロイ
npm install -g vercel
vercel --prod
```

#### GitHub Pages
```bash
# gh-pagesブランチにデプロイ
git subtree push --prefix . origin gh-pages
```

---

## 🧪 テスト

### 確認項目

#### 機能テスト
- [ ] 全リンクが正常に動作
- [ ] スムーススクロールが機能
- [ ] フォームバリデーションが正常
- [ ] フォーム送信が完了
- [ ] アニメーションがスムーズ

#### レスポンシブテスト
- [ ] デスクトップ (1920px, 1440px, 1280px)
- [ ] タブレット (768px, 1024px)
- [ ] モバイル (375px, 414px)
- [ ] 横向き表示

#### ブラウザ互換性
- [ ] Chrome (最新)
- [ ] Firefox (最新)
- [ ] Safari (最新)
- [ ] Edge (最新)
- [ ] iOS Safari
- [ ] Chrome for Android

#### パフォーマンス
- [ ] Lighthouse Score 90+
- [ ] FCP < 1.5秒
- [ ] LCP < 2.5秒
- [ ] CLS < 0.1

#### アクセシビリティ
- [ ] キーボード操作可能
- [ ] スクリーンリーダー対応
- [ ] 適切なコントラスト比
- [ ] フォーカス表示

---

## 📊 パフォーマンス目標

### Lighthouse Score
```
Performance:      90+
Accessibility:    95+
Best Practices:   95+
SEO:             100
```

### Core Web Vitals
```
FCP (First Contentful Paint):       < 1.5秒
LCP (Largest Contentful Paint):     < 2.5秒
FID (First Input Delay):            < 100ms
CLS (Cumulative Layout Shift):      < 0.1
TTI (Time to Interactive):          < 3.5秒
```

---

## 🔒 セキュリティ

### 実装済みセキュリティ対策

#### HTTP Headers
```apache
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
```

#### HTTPS
```
SSL証明書: Let's Encrypt
HTTP → HTTPS自動リダイレクト
```

#### フォーム
```
クライアントサイドバリデーション
CSRF対策（バックエンド連携時）
XSS対策（サニタイゼーション）
```

---

## 📝 開発ログ

### バージョン履歴

| バージョン | 日付 | 変更内容 | 担当者 |
|-----------|------|---------|--------|
| 0.1.0 | 2025-10-22 | プロジェクト初期化、要件定義 | Claude |
| 0.2.0 | TBD | デザインシステム構築 | - |
| 0.3.0 | TBD | HTML実装 | - |
| 0.4.0 | TBD | CSS実装 | - |
| 0.5.0 | TBD | JavaScript実装 | - |
| 1.0.0 | TBD | 本番リリース | - |

---

## 🤝 コントリビューション

### 開発フロー

1. ブランチを作成
```bash
git checkout -b feature/your-feature-name
```

2. 変更を実装

3. コミット
```bash
git add .
git commit -m "feat: add new feature"
```

4. プッシュ
```bash
git push origin feature/your-feature-name
```

5. プルリクエスト作成

### コミットメッセージ規約
```
feat:     新機能追加
fix:      バグ修正
docs:     ドキュメント変更
style:    コードスタイル変更（機能に影響なし）
refactor: リファクタリング
perf:     パフォーマンス改善
test:     テスト追加・修正
chore:    ビルドプロセスやツールの変更
```

---

## 📞 サポート・お問い合わせ

### プロジェクト関連
- **GitHub Issues**: [問題を報告](https://github.com/yossy0812/mobile-test/issues)
- **Pull Requests**: [改善提案](https://github.com/yossy0812/mobile-test/pulls)

### AI Start 2025
- **Website**: https://ai-start-2025.com
- **Email**: info@ai-start-2025.com
- **Phone**: 03-XXXX-XXXX

---

## 📄 ライセンス

このプロジェクトは MIT ライセンスの下で公開されています。

---

## 🙏 謝辞

- **デザイン参考**: [orphe.io](https://orphe.io) - モダンなUIデザインのインスピレーション
- **Font Awesome**: アイコンライブラリ
- **Google Fonts**: Webフォント提供
- **GSAP**: アニメーションライブラリ

---

<div align="center">

**Made with 💙 for AI Start 2025**

© 2025 AI Start 2025. All rights reserved.

</div>
