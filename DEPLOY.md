# AI Start 2025 - Xserverデプロイ手順書

## 🚀 デプロイ手順

### 1. ファイルの準備

すべてのファイルがプロジェクトルートに揃っていることを確認してください：

```
ai-start-2025/
├── index.html
├── robots.txt
├── sitemap.xml
├── .htaccess
├── css/
│   ├── variables.css
│   └── main.css
├── js/
│   └── main.js
└── assets/
    └── icons/
        └── favicon.svg
```

### 2. Xserver FTP接続

**方法1: FileZillaを使用（推奨）**

1. FileZillaを起動
2. 以下の情報で接続：
   ```
   ホスト: ftp.your-server.xserver.jp
   ユーザー名: your-username
   パスワード: your-password
   ポート: 21
   ```

**方法2: Xserverファイルマネージャ**

1. Xserverサーバーパネルにログイン
2. 「ファイル管理」をクリック

### 3. ファイルのアップロード

1. リモート側で `/your-domain/public_html/` に移動
2. すべてのファイルとフォルダをアップロード

**重要**:
- `.htaccess` ファイルを必ずアップロード
- `assets/` フォルダを含めて全ての構造を保持

### 4. SSL証明書の設定

1. Xserverサーバーパネル > SSL設定
2. 対象ドメインを選択
3. 「独自SSL設定追加」タブ
4. 「独自SSLを追加する（確定）」をクリック
5. 反映まで最大1時間待機

### 5. 動作確認

https://ai-start-2025.com/ にアクセスして確認：

- [ ] ページが正常に表示される
- [ ] CSSが適用されている
- [ ] JavaScriptが動作している
- [ ] スクロールアニメーションが機能する
- [ ] フォームが動作する
- [ ] レスポンシブデザインが機能する（モバイルで確認）

### 6. パフォーマンス確認

- Google PageSpeed Insights でスコアを確認
- Lighthouse でチェック
- 目標: 90点以上

## 🔧 トラブルシューティング

### CSSが適用されない

**原因**: ファイルパスが正しくない

**解決策**:
```html
<!-- index.htmlで確認 -->
<link rel="stylesheet" href="css/variables.css">
<link rel="stylesheet" href="css/main.css">
```

### JavaScriptが動作しない

**原因**: GSAPが読み込まれていない

**解決策**: index.htmlでGSAPのCDNリンクを確認

### SSL証明書エラー

**原因**: SSL設定が反映されていない

**解決策**: 最大1時間待つ、それでも解決しない場合はXserverサポートに連絡

## 📝 デプロイ後のチェックリスト

- [ ] HTTPSで正常にアクセスできる
- [ ] すべてのセクションが表示される
- [ ] ナビゲーションが動作する
- [ ] アニメーションがスムーズ
- [ ] フォーム送信ができる
- [ ] モバイルで正常に表示される
- [ ] Lighthouse スコアが90点以上

## 🎯 完了！

デプロイが完了しました。至高のホームページをお楽しみください！
