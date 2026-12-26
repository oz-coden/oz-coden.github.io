# github.oz-coden.com

GitHub Pages で配信する資料とデモの入口です。プロジェクトごとの Pages は各リポジトリで管理します。CNAME と各公開パスの大文字・小文字を維持してください。

隣に oz-coden.com をチェックアウトし、Node.js 22 以降で `node build.mjs` を実行します。共通 UI のディレクトリを引数で指定することもできます。公開する index.html・about.html・assets/ を生成します。生成物も一緒にコミットします。

タイトルと説明は共通 UI の `github-pages.json` を参照します。正規 URL と SNS 共有用のタグは各 HTML に出力し、共有画像は oz-coden.com のビルドで生成します。変更時は画像の配信を先に確認してください。

## 利用条件

共通 UI を含め、このリポジトリの自作部分には再利用ライセンスを付与していません。第三者の著作物には各権利者の利用条件が適用されます。
