# github.oz-coden.com

GitHub Pages で配信する資料とデモの入口です。プロジェクトごとの Pages は各リポジトリで管理します。CNAME と各公開パスの大文字・小文字を維持してください。

## 掲載内容を更新する

| 更新対象 | 編集する場所 |
| --- | --- |
| トップのガイド・デモ一覧 | [build.mjs](build.mjs) の `projects`。分類、名前、説明、リンク先、色の順に指定します |
| 作者紹介のリンク | 同じファイルの `page('/about.html', …)` |
| 入口と作者紹介のタイトル・概要 | サイト共通の `github-pages.json` |
| 個々のガイド・デモの内容 | 各プロジェクトのリポジトリと Pages の公開設定 |

追加するプロジェクトは、リンク先の公開を先に確認します。`/ProjectName/` のような公開パスは大文字・小文字まで一致させます。一覧内で同じリンク先は重複させません。

## 再生成と確認

隣に oz-coden.com をチェックアウトし、Node.js 22 以降で `node build.mjs` を実行します。共通 UI のディレクトリを引数で指定することもできます。公開する index.html・about.html・assets/ を生成します。生成物も一緒にコミットします。

タイトルと説明は共通 UI の `github-pages.json` を参照します。正規 URL と SNS 共有用のタグは各 HTML に出力し、共有画像は oz-coden.com のビルドで生成します。変更時は画像の配信を先に確認してください。

ローカルで生成結果を確認するときは、このリポジトリのルートで `python3 -m http.server 8000 --bind 127.0.0.1` を実行し、`http://127.0.0.1:8000/` と `/about.html` を開きます。プロジェクト本体の Pages はこのサーバーに含まれないため、公開先で確認します。

生成された HTML と `assets/` の差分、[CNAME](CNAME) の値を確認します。公開後は [入口](https://github.oz-coden.com/) と [作者紹介](https://github.oz-coden.com/about.html) の両方からリンクをたどります。

## Carp 日本語版の旧 URL

[Carp 日本語ドキュメント](https://github.oz-coden.com/carp-docs-ja/) の改名前に公開していた本文 32 ページと API 51 ページの移転案内を配信します。以前のブックマークや拡張機能からも同じ項目を開けるよう、ブラウザではクエリとフラグメントを引き継ぎます。

`node build.mjs` は [移転時のページ一覧](carp-redirects.mjs) から旧パスの HTML を再生成します。移転後の新規ページは追加不要です。公開後は [旧版からの Array.length リンク](https://github.oz-coden.com/carp-language-documents-for-japanese/api/core/Array.html#length) が該当項目に移ることを確認してください。

## Metructure の移転

ゲームの配信先は [Play](https://play.oz-coden.com/metructure/) です。旧パス `/Metructure/` は移転案内で、ゲーム本体は含みません。

## 利用条件

共通 UI を含め、このリポジトリの自作部分には再利用ライセンスを付与していません。第三者の著作物には各権利者の利用条件が適用されます。
