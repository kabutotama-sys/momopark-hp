# momopark-hp
ももパーク公式ホームページ（momopark.jp）

## 構成
- `index.html` … トップページ（本番用。Tailwind CSS は CDN 版）
- `preview-top.html` … 確認用ページ（検索に出ない noindex 付き。index.html と同じ内容）
- `css/style.css` … 共通の独自スタイル
- `css/top-preview.css` … ヘッダー・ヒーロー・4つの特徴
- `css/preview-lower.css` … 5つの特長・活動紹介
- `css/preview-bottom.css` … 支援内容・お知らせ・アクセス・見学ご相談・フッター
- `js/main.js` … スマホメニュー・スクロール演出・固定ボタン・年表示
- `js/preview-lower.js` … 活動紹介の横送り（スワイプ・矢印・ページ点）
- `images/top`, `images/lower`, `images/bottom` … 各部分の画像（WebP で軽量化済み）
- `favicon.ico`, `images/favicon-32.png`, `images/icon-192.png`, `images/apple-touch-icon.png` … タブ・ホーム画面のアイコン
- `images/og-image.jpg` … LINE・SNS で URL を送ったときの共有画像（1200×630）
- `CNAME` … GitHub Pages で momopark.jp を使うための設定
- `robots.txt`, `sitemap.xml` … 検索エンジン向けの案内とページ一覧
- `.nojekyll` … GitHub Pages でファイルをそのまま配信するための設定
- `googlee6ee4fd92389200f.html` … Google Search Console の所有権確認用（**削除しないこと**。消すと確認が外れます）

## 写真の差し替え方
- トップの丸い写真：`figure.mp-photo-main` / `figure.mp-photo-sub` の中身を `<img src="images/xxx.webp" alt="説明">` に置き換え
- 活動紹介：`.lw-photo`（「加工済み写真を配置予定」）の枠を `<img>` に置き換え
- 写真は横幅 1200px 程度・WebP に軽量化してから入れるのがおすすめです

## 連絡先
- 電話：06-6753-9999（見学・ご相談のボタン、アクセス表、フッター）
- LINE：https://line.me/R/ti/p/@777lswua

## 確認方法
`index.html` をブラウザで開くだけで表示できます。
