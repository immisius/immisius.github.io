# Kosuke Endo — Portfolio

日本語・英語対応のポートフォリオサイト。Astro + Tailwind CSS による静的サイトです。

## 開発

Node.js 24 系で、リポジトリルートから次のコマンドを実行します。

```sh
cd portfolio-next
npm ci
npm run dev
```

コンテンツは `src/data/portfolio.ts`、ページ構成は `src/pages/index.astro`、スタイルは `src/styles/global.css` にまとめています。

## GitHub Pages

```sh
cd portfolio-next
npm ci
npm run build:pages
```

ビルド結果の `index.html`, `service-worker.js`, `third-party-notices.txt` をリポジトリルートの `docs/` にコピーします。既存のアセットを削除せず、従来の React 実装・コミット履歴・LICENSE を保持します。サービスワーカーは旧バージョンの登録を終了するための移行用で、新たなキャッシュやトラッキングは行いません。

変更をコミットする前に新サイトを確認してください。公開設定が `master /docs` 以外の場合は、GitHub Pages の公開ソースを確認してから反映してください。

## 勉強会資料の追加

`src/data/portfolio.ts` の `studyMaterials` 配列に、公開を承認した資料の掲載日（`date`）、日英タイトル（`title`）、URL（`url`）、必要に応じて説明（`description`）や形式（`format`）を追加します。配列が空の場合は「公開資料はまだありません。」と表示されます。

- PDFなどをGitHub Pagesで公開する場合：リポジトリルートの `docs/materials/` にファイルを置き、URLを `/materials/<ファイル名>` とします。公開用ファイルの同期処理は既存の資料を削除しません。
- 外部の公開資料の場合：アクセス可能な HTTPS URL を指定します。
- **公開許可・著作権・社内情報／個人情報を確認した資料だけ**を登録してください。社内資料や非公開資料をこの公開リポジトリに入れないでください。
- `npm run build:pages` で公開用HTMLを生成し、資料ファイルと一緒にコミットします。

## 検証

`npm run build` で静的サイトを作成します。ローカルで Python Playwright と Chromium を利用できる場合は、`python tests/smoke.py` で日本語・英語、PC・スマートフォン、ナビゲーション、旧ハッシュ URL、学歴・資格・論文の表示を検証できます。必要に応じて `CHROMIUM_PATH` を環境変数で指定してください。

## ライセンス・素材

- デザインはオリジナル。外部イラスト、写真、企業ロゴ、Webフォントは利用していません。
- Astro・Tailwind CSS のライセンスは `public/third-party-notices.txt` を参照してください。
- 研究業績の公開論文PDFは学会の公式ページへのリンクです。論文の本文・図表・PDFは再配布していません。
- 元リポジトリのMITライセンスと著作権表示は保持しています。
